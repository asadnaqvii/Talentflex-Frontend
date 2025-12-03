"use client";

import { useState } from "react";
import TopBar from "@/components/layout/TopBar";
import FileUploadSection from "./FileUploadSection";
import type { ApplicationWithAnalysis, ApplicationFile } from "@/types";

interface CandidateApplicationViewProps {
  application: ApplicationWithAnalysis;
  onUpdate: (application: ApplicationWithAnalysis) => void;
}

export default function CandidateApplicationView({
  application,
  onUpdate,
}: CandidateApplicationViewProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileUpload = (file: ApplicationFile) => {
    const updatedApplication = {
      ...application,
      files: [...application.files, file],
    };
    onUpdate(updatedApplication);
  };

  const handleFileRemove = (fileId: string) => {
    const updatedApplication = {
      ...application,
      files: application.files.filter((f) => f.id !== fileId),
    };
    onUpdate(updatedApplication);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API call and AI analysis
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Generate mock AI analysis
      const mockAnalysis = {
        overallScore: Math.floor(Math.random() * 20) + 75, // 75-95
        cvOverallScore: Math.floor(Math.random() * 20) + 75,
        cvRelevanceScore: Math.floor(Math.random() * 20) + 70,
        cvExperienceMatchScore: Math.floor(Math.random() * 20) + 75,
        cvSkillsMatchScore: Math.floor(Math.random() * 20) + 80,
        videoOverallScore: Math.floor(Math.random() * 20) + 70,
        videoCommunicationScore: Math.floor(Math.random() * 20) + 75,
        videoClarityScore: Math.floor(Math.random() * 20) + 70,
        videoConfidenceScore: Math.floor(Math.random() * 20) + 80,
        caseStudyOverallScore: Math.floor(Math.random() * 20) + 75,
        caseStudyProblemSolvingScore: Math.floor(Math.random() * 20) + 80,
        caseStudyAnalyticalDepthScore: Math.floor(Math.random() * 20) + 75,
        caseStudyPresentationScore: Math.floor(Math.random() * 20) + 70,
        aiSummary:
          "This candidate demonstrates strong technical skills and relevant experience for the position. Their communication style is clear and professional, and they show good problem-solving abilities in their case study submission.",
        keyStrengths: [
          "Strong technical background with 5+ years of React experience",
          "Excellent communication skills demonstrated in video interview",
          "Comprehensive case study showing analytical thinking",
          "Well-structured resume highlighting relevant achievements",
        ],
        areasOfConcern: [
          "Limited experience with specific frameworks mentioned in job description",
          "Could provide more specific metrics in resume accomplishments",
        ],
        analysisCount: 1,
      };

      const updatedApplication = {
        ...application,
        status: "submitted" as const,
        analysisStatus: "completed" as const,
        submittedAt: new Date().toISOString(),
        analysis: mockAnalysis,
      };
      onUpdate(updatedApplication);
    } catch (error) {
      console.error("Error submitting application:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const canSubmit = () => {
    const hasResume =
      !application.requiresResume ||
      application.files.some((f) => f.fileType === "resume");
    const hasVideo =
      !application.requiresVideo ||
      application.files.some((f) => f.fileType === "video");
    const hasCaseStudy =
      !application.requiresCaseStudy ||
      application.files.some((f) => f.fileType === "case_study");

    return hasResume && hasVideo && hasCaseStudy;
  };

  const isSubmitted = application.status === "submitted";

  return (
    <>
      <TopBar title="My Application" showBack={true} />

      <div className="p-6 sm:p-8 max-w-4xl mx-auto">
        {/* Status Banner */}
        {isSubmitted && (
          <div className="bg-[#F6F6F6] border-l-4 border-[#3D80F8] rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-[#3D80F8] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#1A1A1A] mb-1">
                  Application Submitted
                </h3>
                <p className="text-sm text-[#676767]">
                  Your application is being analyzed by our AI system. You'll be
                  notified once the analysis is complete.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Job Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1A1A1A] mb-2">
            {application.jobTitle}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-[#676767] text-sm">
            <span className="font-semibold text-[#1A1A1A]">
              {application.companyName}
            </span>
            {application.location && (
              <>
                <span>•</span>
                <span>{application.location}</span>
              </>
            )}
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="bg-[#F6F6F6] rounded-xl p-6 mb-8">
          <h2 className="text-base font-bold text-[#1A1A1A] mb-4">
            Application Progress
          </h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  application.files.some((f) => f.fileType === "resume")
                    ? "bg-[#3D80F8]"
                    : "bg-white border-2 border-[#EDEDED]"
                }`}
              >
                {application.files.some((f) => f.fileType === "resume") && (
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
              <span className="text-sm text-[#676767]">Resume uploaded</span>
            </div>

            {application.requiresVideo && (
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    application.files.some((f) => f.fileType === "video")
                      ? "bg-[#3D80F8]"
                      : "bg-white border-2 border-[#EDEDED]"
                  }`}
                >
                  {application.files.some((f) => f.fileType === "video") && (
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-[#676767]">Video uploaded</span>
              </div>
            )}

            {application.requiresCaseStudy && (
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    application.files.some((f) => f.fileType === "case_study")
                      ? "bg-[#3D80F8]"
                      : "bg-white border-2 border-[#EDEDED]"
                  }`}
                >
                  {application.files.some(
                    (f) => f.fileType === "case_study"
                  ) && (
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-[#676767]">
                  Case study uploaded
                </span>
              </div>
            )}
          </div>
        </div>

        {/* File Upload Sections */}
        {!isSubmitted && (
          <>
            {application.requiresResume && (
              <FileUploadSection
                title="Resume/CV"
                description="Upload your resume or CV (PDF or DOCX format)"
                fileType="resume"
                accept=".pdf,.doc,.docx"
                files={application.files.filter((f) => f.fileType === "resume")}
                onUpload={handleFileUpload}
                onRemove={handleFileRemove}
              />
            )}

            {application.requiresVideo && (
              <FileUploadSection
                title="Video Introduction"
                description="Record or upload a 2-3 minute video introducing yourself (MP4, MOV, or WebM)"
                fileType="video"
                accept="video/*"
                files={application.files.filter((f) => f.fileType === "video")}
                onUpload={handleFileUpload}
                onRemove={handleFileRemove}
              />
            )}

            {application.requiresCaseStudy && (
              <>
                {/* Case Study Instructions */}
                {application.caseStudyInstructions && (
                  <div className="mb-6">
                    <h2 className="text-lg font-bold text-[#1A1A1A] mb-3">
                      Case Study Instructions
                    </h2>
                    <div className="bg-[#F6F6F6] rounded-xl p-4">
                      <p className="text-sm text-[#676767] leading-relaxed whitespace-pre-wrap">
                        {application.caseStudyInstructions}
                      </p>
                    </div>
                  </div>
                )}

                <FileUploadSection
                  title="Case Study"
                  description="Upload your completed case study (PDF format)"
                  fileType="case_study"
                  accept=".pdf"
                  files={application.files.filter(
                    (f) => f.fileType === "case_study"
                  )}
                  onUpload={handleFileUpload}
                  onRemove={handleFileRemove}
                />
              </>
            )}

            {/* Submit Button */}
            <div className="mt-8">
              <button
                onClick={handleSubmit}
                disabled={!canSubmit() || isSubmitting}
                className={`w-full font-bold text-base py-4 rounded-lg transition-colors ${
                  canSubmit() && !isSubmitting
                    ? "bg-[#3D80F8] text-white hover:bg-blue-600"
                    : "bg-[#EDEDED] text-[#676767] cursor-not-allowed"
                }`}
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </button>
              {!canSubmit() && (
                <p className="text-xs text-[#676767] text-center mt-2">
                  Please upload all required files to submit your application
                </p>
              )}
            </div>
          </>
        )}

        {/* Submitted View - Show Analysis Status */}
        {isSubmitted && (
          <div className="space-y-6">
            <div className="bg-[#F6F6F6] rounded-xl p-6">
              <h2 className="text-base font-bold text-[#1A1A1A] mb-4">
                Submitted Files
              </h2>
              <div className="space-y-3">
                {application.files.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center gap-3 p-3 bg-white rounded-lg"
                  >
                    <div className="w-10 h-10 bg-[#3D80F8]/10 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-[#3D80F8]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#1A1A1A]">
                        {file.originalFilename}
                      </p>
                      <p className="text-xs text-[#676767]">
                        {file.fileType.replace("_", " ").toUpperCase()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {application.analysisStatus === "completed" &&
              application.analysis && (
                <div className="bg-[#F6F6F6] rounded-xl p-6">
                  <h2 className="text-base font-bold text-[#1A1A1A] mb-4">
                    AI Analysis Results
                  </h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#676767]">
                        Overall Score
                      </span>
                      <span className="text-2xl font-bold text-[#3D80F8]">
                        {application.analysis.overallScore}%
                      </span>
                    </div>
                    <div className="w-full bg-white rounded-full h-3">
                      <div
                        className="bg-[#3D80F8] h-3 rounded-full transition-all duration-500"
                        style={{
                          width: `${application.analysis.overallScore}%`,
                        }}
                      />
                    </div>
                    <p className="text-sm text-[#676767] leading-relaxed">
                      {application.analysis.aiSummary}
                    </p>
                  </div>
                </div>
              )}
          </div>
        )}
      </div>
    </>
  );
}
