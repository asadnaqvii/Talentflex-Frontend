# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

TalentFlex is an AI-powered talent marketplace platform currently in Phase 2.1 development. The system enables candidates to submit video applications, resumes, and case studies which are analyzed by AI, and allows employers to review and connect with candidates.

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Supabase (PostgreSQL + Auth + Storage + Realtime)
- **AI Services**:
  - Deepgram for video transcription
  - OpenAI GPT-4o for document analysis and scoring
- **Other Services**: Calendly (scheduling), Resend/SES (email)

## Commands

### Development
```bash
npm run dev          # Start development server (uses Turbopack)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## Project Structure

```
talentflex/
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── dashboard/            # Candidate dashboard
│   │   ├── jobs/                 # Job listings and details
│   │   ├── roadmap/              # Learning roadmap
│   │   ├── ai-marketplace/       # AI tools marketplace
│   │   ├── skills/               # Skills hub
│   │   ├── challenges/           # Challenge hub
│   │   ├── profile/              # User profile
│   │   ├── ai-coach/             # AI coaching
│   │   ├── signin/ & signup/     # Auth pages
│   │   ├── onboarding/           # Onboarding flow
│   │   ├── interview/            # Interview pages
│   │   ├── course/               # Course pages
│   │   ├── team/                 # Team management
│   │   └── notifications/        # Notifications
│   ├── components/
│   │   ├── layout/               # DashboardLayout, Sidebar, TopBar, etc.
│   │   ├── dashboard/            # Dashboard widgets
│   │   ├── jobs/                 # Job-related components
│   │   ├── roadmap/              # Roadmap components
│   │   ├── ai-marketplace/       # AI marketplace components
│   │   ├── skills/               # Skills components
│   │   ├── challenges/           # Challenge components
│   │   ├── profile/              # Profile components
│   │   ├── auth/                 # Auth components
│   │   ├── interview/            # Interview components
│   │   ├── course/               # Course components
│   │   ├── onboarding/           # Onboarding components
│   │   ├── ui/                   # Reusable UI components
│   │   └── providers/            # Context providers
│   ├── contexts/                 # React contexts
│   ├── lib/                      # Utility functions
│   └── types/                    # TypeScript type definitions
└── documentation files in root/  # Architecture, playbook, schema
```

## Architecture

### Application Flow (Phase 2.1 - AI-Powered Applications)

**Application Status Lifecycle**:
```
unclaimed → draft → analyzed → submitted
```

1. **unclaimed**: Admin creates application link, no candidate assigned yet
2. **draft**: Candidate claims link and uploads files (video, CV, case study)
3. **analyzed**: Candidate runs AI analysis and reviews their scores (can replace files and re-analyze)
4. **submitted**: Candidate approves scores and submits to employers (locked state)

### Key Design Decisions

- **AI Analysis Timing**: Triggered by candidate clicking "Analyze" button BEFORE final submit
- **Candidate Review**: Candidates see AI scores first and can replace files and re-analyze before submitting
- **Score Visibility**: Both candidates and employers see full AI scores
- **Video Recording**: Upload only (no in-browser recording)
- **Employer Notifications**: Manual forwarding by internal team (not automated)

### AI Analysis Pipeline

When a candidate clicks "Analyze My Application":

1. **Validation** (client-side): Check all required files uploaded
2. **Video Transcription** (~30-60s): Deepgram API transcribes video
3. **Document Extraction** (~10-20s): OpenAI GPT-4o extracts content from CV and case study PDFs
4. **Scoring & Analysis** (~15-30s): OpenAI GPT-4o analyzes all components against job description and generates:
   - Video scores (communication, clarity, confidence: 1-10)
   - CV scores (relevance, experience match, skills match: 1-10)
   - Case study scores (problem solving, analytical depth, presentation: 1-10)
   - Overall score (0-100)
   - AI summary (3-4 lines)
   - Key strengths and areas of concern
5. **Save & Display**: Results saved to `application_analysis` table, shown to candidate
6. **Candidate Decision**:
   - Option A: Happy with scores → Submit to employers
   - Option B: Replace file(s) → Re-analyze → Repeat until satisfied

## Database Schema

Located in `talentflex_phase21_database_schema.sql`. Key tables:

- **users**: Candidates, employers, and internal staff
- **auth_identities**: Social auth (Google, LinkedIn) connections
- **candidate_profiles** / **company_profiles**: Profile data by role
- **job_applications**: Core application records with token-based access
- **application_files**: Uploaded files (video, CV, case study, cover letter)
- **application_analysis**: AI-generated scores and analysis
- **employer_decisions**: Interest/reject decisions from employers
- **interview_schedules**: Scheduled interviews via Calendly
- **notifications**: In-app notifications for candidates

## Code Style Guidelines

- Use TypeScript for all components and utilities
- Follow React functional component patterns with hooks
- Use Tailwind CSS for styling (no custom CSS files except globals.css)
- Use the `@/` import alias (maps to `src/`)
- Server Components by default, Client Components (`"use client"`) when needed
- Organize components by feature area in `src/components/`
- Define TypeScript interfaces in `src/types/index.ts` or co-located with components

## Component Patterns

### Layout Components
- **DashboardLayout**: Main layout wrapper with sidebar and mobile header
- **Sidebar**: Desktop/mobile navigation menu
- **TopBar** / **MobileHeader**: Top navigation bars

### Page Components
- Pages are in `src/app/` using App Router conventions
- Most pages import and render a corresponding component from `src/components/`
- Example: `src/app/dashboard/page.tsx` renders `<Dashboard />` from `src/components/dashboard/Dashboard.tsx`

### Client Components
Mark components with `"use client"` when they use:
- React hooks (useState, useEffect, etc.)
- Event handlers (onClick, onChange, etc.)
- Browser APIs (window, localStorage, etc.)

## API Routes (Planned for Phase 2.1)

To be implemented in `src/app/api/`:

### Auth
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/google` - Google OAuth
- `GET /api/auth/linkedin` - LinkedIn OAuth
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Applications
- `GET /api/applications/by-token/:token` - Get application by token (public)
- `POST /api/applications/:id/claim` - Claim application (candidate)
- `POST /api/applications/:id/files` - Get presigned upload URL
- `POST /api/applications/:id/files/:type/replace` - Replace file (resets to 'draft')
- `PUT /api/applications/:id/draft` - Save draft
- `POST /api/applications/:id/analyze` - Run AI analysis (status → 'analyzed')
- `POST /api/applications/:id/submit` - Final submit (status → 'submitted')
- `GET /api/applications/:id/analysis` - Get analysis results

### Employer Decisions
- `POST /api/decisions` - Create decision (interest/reject)
- `GET /api/decisions/saved` - List saved candidates
- `POST /api/interviews` - Record scheduled interview

### Profiles
- `GET /api/profiles/candidate` - Get candidate profile
- `PUT /api/profiles/candidate` - Update candidate profile
- `GET /api/profiles/company` - Get company profile
- `PUT /api/profiles/company` - Update company profile

### Admin
- `POST /api/admin/applications` - Create application link
- `GET /api/admin/pipeline` - Get all applications
- `GET /api/admin/applications/:id` - Get application details

## Implementation Notes

### PDF Handling
Use `pdf-parse` library to extract text from PDFs before sending to OpenAI GPT-4o:
```typescript
import pdfParse from 'pdf-parse';
const dataBuffer = await fetch(pdfUrl).then(r => r.arrayBuffer());
const { text } = await pdfParse(Buffer.from(dataBuffer));
```
Falls back to image conversion if text extraction fails.

### File Upload
- Use Supabase Storage for file hosting
- Generate presigned URLs for secure uploads
- Validate file sizes and types:
  - Video: Max 500MB, 10 minutes
  - CV: Max 5MB PDF
  - Case Study: Max 10MB PDF

### Error Handling
- Set `analysis_status = 'failed'` on errors
- Show user-friendly error messages
- Log full errors for debugging
- Allow retry from beginning

### Row Level Security (RLS)
- Enabled on all Supabase tables
- Candidates can only see their own applications
- Employers access via token at API level (not direct DB)
- Internal users see all applications

## Current State

The frontend UI is largely built with mock data. The following still need backend implementation:

- [ ] Supabase integration (auth, database, storage)
- [ ] API routes for all endpoints
- [ ] Deepgram video transcription integration
- [ ] OpenAI GPT-4o analysis integration
- [ ] File upload with presigned URLs
- [ ] Calendly scheduling integration
- [ ] Email notifications (Resend/SES)
- [ ] OAuth flows (Google, LinkedIn)

## Development Workflow

### Adding New Features
1. Check database schema - add tables/columns if needed
2. Create API endpoint in `src/app/api/`
3. Create/update TypeScript types in `src/types/`
4. Build UI component in `src/components/`
5. Create page in `src/app/` using App Router
6. Test full flow end-to-end

### Working with Claude Code
When implementing features, start with the data layer (database → API → UI) and ensure proper TypeScript types throughout. Reference the comprehensive architecture documentation in the root directory for detailed implementation guidance.
