# TalentFlex Phase 2.1 - Backend Integration Quick Start

## 🚀 Getting Started

The frontend is 100% complete. This guide helps you integrate the backend quickly and efficiently.

## 📋 Prerequisites

- Node.js 18+ installed
- Supabase account (or PostgreSQL database)
- Deepgram API key (for video transcription)
- OpenAI API key (for AI analysis)
- Calendly account (for interview scheduling)
- Resend or AWS SES (for emails)

---

## 🗄️ Database Setup

### 1. Create Supabase Project

```bash
# Install Supabase CLI
npm install -g supabase

# Initialize Supabase
supabase init

# Link to your project
supabase link --project-ref your-project-ref
```

### 2. Import Schema

Use the schema file: `talentflex_phase21_database_schema.sql`

```bash
supabase db push
```

Or manually via Supabase Dashboard → SQL Editor

### 3. Configure Storage Buckets

Create three storage buckets:
- `application-videos`
- `application-resumes`
- `application-case-studies`

Set up policies:
```sql
-- Allow authenticated users to upload to their own application folder
CREATE POLICY "Users can upload files"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id IN ('application-videos', 'application-resumes', 'application-case-studies'));

-- Allow public read access to submitted applications
CREATE POLICY "Public can read submitted files"
ON storage.objects FOR SELECT
TO public
USING (bucket_id IN ('application-videos', 'application-resumes', 'application-case-studies'));
```

### 4. Configure Auth Providers

In Supabase Dashboard → Authentication → Providers:
- ✅ Enable Email
- ✅ Enable Google OAuth (add credentials)
- ✅ Enable LinkedIn OAuth (add credentials)

---

## 🔌 API Endpoints to Implement

### Priority 1: Core Application Flow

#### 1. Get Application by Token (Public)
```typescript
// GET /api/applications/by-token/:token
// Returns: ApplicationWithAnalysis
// Access: Public (no auth required)

export async function GET(request: Request, { params }: { params: { token: string } }) {
  const { token } = params;

  // Query application by token
  const { data, error } = await supabase
    .from('job_applications')
    .select('*, files:application_files(*), analysis:application_analysis(*), candidate:candidate_profiles(*)')
    .eq('token', token)
    .single();

  if (error) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json(data);
}
```

#### 2. Upload File
```typescript
// POST /api/applications/:id/files
// Body: { fileType: 'video' | 'resume' | 'case_study' | 'cover_letter', file: File }
// Returns: { url: string, fileId: string }

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  const formData = await request.formData();
  const file = formData.get('file') as File;
  const fileType = formData.get('fileType') as string;

  // 1. Generate unique filename
  const filename = `${id}/${fileType}_${Date.now()}_${file.name}`;

  // 2. Upload to Supabase Storage
  const bucket = fileType === 'video' ? 'application-videos' :
                 fileType === 'case_study' ? 'application-case-studies' :
                 'application-resumes';

  const { data: uploadData, error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(filename, file);

  if (uploadError) return NextResponse.json({ error: uploadError.message }, { status: 500 });

  // 3. Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from(bucket)
    .getPublicUrl(filename);

  // 4. Save to database
  const { data: fileRecord, error: dbError } = await supabase
    .from('application_files')
    .insert({
      application_id: id,
      file_type: fileType,
      file_url: publicUrl,
      original_filename: file.name,
      mime_type: file.type,
      size_bytes: file.size,
    })
    .select()
    .single();

  // 5. Update application status to 'draft'
  await supabase
    .from('job_applications')
    .update({ status: 'draft', updated_at: new Date().toISOString() })
    .eq('id', id);

  return NextResponse.json(fileRecord);
}
```

#### 3. Trigger AI Analysis
```typescript
// POST /api/applications/:id/analyze
// Returns: { analysisId: string }

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const { id } = params;

  // 1. Get application and files
  const { data: application } = await supabase
    .from('job_applications')
    .select('*, files:application_files(*)')
    .eq('id', id)
    .single();

  // 2. Update status to processing
  await supabase
    .from('job_applications')
    .update({ analysis_status: 'processing' })
    .eq('id', id);

  // 3. Start background job (use queue/worker)
  // Or run inline for MVP:

  // Step 1: Transcribe video (~30-60s)
  const videoFile = application.files.find(f => f.file_type === 'video');
  const transcription = await transcribeVideo(videoFile.file_url); // Deepgram API

  await supabase
    .from('application_files')
    .update({ transcription_text: transcription })
    .eq('id', videoFile.id);

  // Step 2: Extract PDF content (~10-20s)
  const resumeFile = application.files.find(f => f.file_type === 'resume');
  const caseStudyFile = application.files.find(f => f.file_type === 'case_study');

  const resumeText = await extractPDFText(resumeFile.file_url);
  const caseStudyText = await extractPDFText(caseStudyFile?.file_url);

  // Step 3: Analyze with OpenAI GPT-4o (~15-30s)
  const analysis = await analyzeApplication({
    transcription,
    resumeText,
    caseStudyText,
    jobDescription: application.job_description,
    requirements: application.requirements,
  });

  // 4. Save analysis results
  const { data: analysisRecord } = await supabase
    .from('application_analysis')
    .insert({
      application_id: id,
      ...analysis, // scores and insights
      analysis_count: 1, // increment if re-analyzing
    })
    .select()
    .single();

  // 5. Update application status
  await supabase
    .from('job_applications')
    .update({
      status: 'analyzed',
      analysis_status: 'completed',
    })
    .eq('id', id);

  return NextResponse.json({ analysisId: analysisRecord.id });
}

// Helper functions
async function transcribeVideo(url: string): Promise<string> {
  // Use Deepgram API
  const response = await fetch('https://api.deepgram.com/v1/listen', {
    method: 'POST',
    headers: {
      'Authorization': `Token ${process.env.DEEPGRAM_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url }),
  });

  const data = await response.json();
  return data.results.channels[0].alternatives[0].transcript;
}

async function extractPDFText(url: string): Promise<string> {
  // Download PDF and extract text using pdf-parse
  const pdfBuffer = await fetch(url).then(r => r.arrayBuffer());
  const pdfData = await pdfParse(Buffer.from(pdfBuffer));
  return pdfData.text;
}

async function analyzeApplication(data: any): Promise<any> {
  // Use OpenAI GPT-4o API
  const prompt = `Analyze this job application...`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
  });

  return JSON.parse(response.choices[0].message.content);
}
```

#### 4. Submit Application
```typescript
// POST /api/applications/:id/submit
// Returns: { success: boolean }

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const { id } = params;

  // Update status to submitted
  const { error } = await supabase
    .from('job_applications')
    .update({
      status: 'submitted',
      submitted_at: new Date().toISOString(),
    })
    .eq('id', id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // TODO: Send notification to internal team
  // await sendEmail({
  //   to: 'team@talentflex.com',
  //   subject: 'New Application Submitted',
  //   body: `Application ${id} has been submitted.`,
  // });

  return NextResponse.json({ success: true });
}
```

### Priority 2: Authentication

#### Sign Up
```typescript
// POST /api/auth/signup
// Body: { email, password, name, role }

export async function POST(request: Request) {
  const { email, password, name, role } = await request.json();

  // 1. Create auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) return NextResponse.json({ error: authError.message }, { status: 400 });

  // 2. Create user record
  const { error: userError } = await supabase
    .from('users')
    .insert({
      id: authData.user!.id,
      email,
      name,
      role,
    });

  // 3. Create profile
  if (role === 'candidate') {
    await supabase.from('candidate_profiles').insert({ user_id: authData.user!.id });
  } else if (role === 'employer') {
    await supabase.from('company_profiles').insert({ employer_user_id: authData.user!.id });
  }

  return NextResponse.json({ user: authData.user });
}
```

#### Sign In
```typescript
// POST /api/auth/login
// Body: { email, password }

export async function POST(request: Request) {
  const { email, password } = await request.json();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) return NextResponse.json({ error: error.message }, { status: 401 });

  return NextResponse.json({ user: data.user, session: data.session });
}
```

### Priority 3: Admin Features

#### Create Application Link
```typescript
// POST /api/admin/applications
// Body: { jobTitle, companyName, location, jobDescription, requirements, etc. }
// Returns: { token: string, url: string }

export async function POST(request: Request) {
  const body = await request.json();

  // Generate unique token
  const token = crypto.randomBytes(16).toString('hex');

  // Create application
  const { data, error } = await supabase
    .from('job_applications')
    .insert({
      token,
      ...body,
      status: 'unclaimed',
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const url = `${process.env.NEXT_PUBLIC_BASE_URL}/application/${token}`;

  return NextResponse.json({ token, url, application: data });
}
```

---

## 🧪 Testing the Integration

### 1. Start Development Server
```bash
cd talentflex
npm run dev
```

### 2. Test Each Flow

#### Guest View
1. Navigate to `/application/test-token` (create a test application first)
2. Verify job details display
3. Click "Sign Up to Apply"
4. Verify redirect works

#### Candidate Flow
1. Sign up as candidate
2. Access application link
3. Upload files (test drag-drop)
4. Click "Analyze My Application"
5. Wait for analysis (verify loading states)
6. Review scores
7. Click "Submit to Employers"

#### Employer Flow
1. Sign up as employer
2. Access submitted application
3. Verify you see candidate details and analysis
4. Test "Express Interest" button

#### Admin Flow
1. Sign in as internal user
2. Go to `/admin/create-application`
3. Fill form and create link
4. Copy link and verify it works
5. Go to `/admin/pipeline`
6. Verify application appears in table

---

## ⚙️ Environment Variables

Create `.env.local`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# AI Services
DEEPGRAM_API_KEY=your-deepgram-key
OPENAI_API_KEY=your-openai-key

# Other
NEXT_PUBLIC_BASE_URL=http://localhost:3000
CALENDLY_API_KEY=your-calendly-key
RESEND_API_KEY=your-resend-key
```

---

## 📚 Additional Resources

- **Database Schema**: `talentflex_phase21_database_schema.sql`
- **Architecture**: `talentflex_phase21_architecture.md`
- **Playbook**: `TalentFlex_Phase21_Final_Playbook.md`
- **Frontend Summary**: `FRONTEND_COMPLETE_SUMMARY.md`
- **CLAUDE.md**: Development guidance

---

## 🆘 Common Issues

### CORS Errors
Add to `next.config.ts`:
```typescript
async headers() {
  return [
    {
      source: '/api/:path*',
      headers: [
        { key: 'Access-Control-Allow-Origin', value: '*' },
        { key: 'Access-Control-Allow-Methods', value: 'GET,POST,PUT,DELETE' },
      ],
    },
  ];
},
```

### File Upload Fails
- Check Supabase storage bucket policies
- Verify file size limits match frontend
- Ensure mime types are allowed

### Analysis Takes Too Long
- Implement queue system (Bull, Inngest)
- Use webhooks for Deepgram/OpenAI
- Add timeout handling

---

## ✅ Integration Checklist

- [ ] Database schema imported
- [ ] Storage buckets created
- [ ] Auth providers configured
- [ ] Environment variables set
- [ ] GET /api/applications/by-token/:token works
- [ ] POST /api/applications/:id/files works
- [ ] POST /api/applications/:id/analyze works (can stub AI for now)
- [ ] POST /api/applications/:id/submit works
- [ ] POST /api/auth/signup works
- [ ] POST /api/auth/login works
- [ ] POST /api/admin/applications works
- [ ] Frontend connects to backend successfully
- [ ] End-to-end application flow works

---

**Ready to integrate? Start with Priority 1 endpoints and work your way through!**

The frontend will automatically connect to your API routes when you implement them.
