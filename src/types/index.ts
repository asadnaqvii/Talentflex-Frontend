export interface User {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export interface TodoItem {
  id: string;
  title: string;
  category: 'Course' | 'Challenge' | 'Job';
  time: string;
  iconType: 'book-open' | 'color-swatch' | 'briefcase';
  iconBg: string;
}

export interface JobCard {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  salary: string;
  period: string;
  tags: string[];
  isHighMatch?: boolean;
  safetyVerified?: boolean;
  backgroundImage?: string;
}

export interface SkillCourse {
  id: string;
  title: string;
  description: string;
  instructor: string;
  instructorAvatar: string;
  duration: string;
  progress: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  backgroundImage?: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  status: 'On Progress' | 'To Do' | 'Completed';
  statusColor: string;
  backgroundImage?: string;
}

export interface AITool {
  id: string;
  name: string;
  description: string;
  pricing: string;
  period?: string;
  rating: number;
  logo: string;
  backgroundColor: string;
}

// ============================================
// PHASE 2.1: APPLICATION SYSTEM TYPES
// ============================================

export type UserRole = 'candidate' | 'employer' | 'internal';
export type ApplicationStatus = 'unclaimed' | 'draft' | 'analyzed' | 'submitted';
export type AnalysisStatus = 'pending' | 'processing' | 'completed' | 'failed';
export type FileType = 'resume' | 'cover_letter' | 'case_study' | 'video';

export interface JobApplication {
  id: string;
  token: string;
  jobTitle: string;
  companyName: string;
  location?: string;
  jobDescription?: string;
  requirements?: string;
  caseStudyInstructions?: string;
  requiresVideo: boolean;
  requiresResume: boolean;
  requiresCaseStudy: boolean;
  candidateId?: string;
  status: ApplicationStatus;
  analysisStatus: AnalysisStatus;
  submittedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationFile {
  id: string;
  applicationId: string;
  fileType: FileType;
  fileUrl: string;
  originalFilename: string;
  mimeType: string;
  sizeBytes: number;
  durationSeconds?: number;
  transcriptionText?: string;
  uploadedAt: string;
}

export interface ApplicationAnalysis {
  id: string;
  applicationId: string;
  videoOverallScore?: number;
  videoCommunicationScore?: number;
  videoClarityScore?: number;
  videoConfidenceScore?: number;
  cvOverallScore?: number;
  cvRelevanceScore?: number;
  cvExperienceMatchScore?: number;
  cvSkillsMatchScore?: number;
  caseStudyOverallScore?: number;
  caseStudyProblemSolvingScore?: number;
  caseStudyAnalyticalDepthScore?: number;
  caseStudyPresentationScore?: number;
  overallScore: number;
  aiSummary: string;
  keyStrengths?: string[];
  areasOfConcern?: string[];
  analysisCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationWithAnalysis extends JobApplication {
  files: ApplicationFile[];
  analysis?: ApplicationAnalysis;
}
