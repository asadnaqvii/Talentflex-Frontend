"use client";

import { useState } from "react";
import TopBar from "@/components/layout/TopBar";
import AnalysisScoreCard from "./AnalysisScoreCard";
import type { ApplicationWithAnalysis } from "@/types";

interface EmployerApplicationViewProps {
  application: ApplicationWithAnalysis;
}

export default function EmployerApplicationView({
  application,
}: EmployerApplicationViewProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "files" | "analysis">(
    "overview"
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <>
      <TopBar title="Application Review" showBack={true} />

      <div className="p-6 sm:p-8 max-w-6xl mx-auto">
        {/* Application Header */}
        <div className="bg-[#F6F6F6] rounded-xl p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
            <div>
              <h1 className="text-2xl font-bold text-[#1A1A1A] mb-2">
                {application.jobTitle}
              </h1>
              <p className="text-sm text-[#676767]">
                Submitted {formatDate(application.submittedAt || application.createdAt)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  application.status === "submitted"
                    ? "bg-[#3D80F8] text-white"
                    : application.status === "analyzed"
                    ? "bg-green-500 text-white"
                    : "bg-[#EDEDED] text-[#676767]"
                }`}
              >
                {application.status.toUpperCase()}
              </span>
              {application.analysisStatus === "completed" && (
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold">
                  ANALYZED
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-[#EDEDED]">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-3 text-sm font-semibold transition-colors relative ${
              activeTab === "overview"
                ? "text-[#3D80F8]"
                : "text-[#676767] hover:text-[#1A1A1A]"
            }`}
          >
            Overview
            {activeTab === "overview" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#3D80F8]" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("files")}
            className={`px-4 py-3 text-sm font-semibold transition-colors relative ${
              activeTab === "files"
                ? "text-[#3D80F8]"
                : "text-[#676767] hover:text-[#1A1A1A]"
            }`}
          >
            Files
            {activeTab === "files" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#3D80F8]" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("analysis")}
            className={`px-4 py-3 text-sm font-semibold transition-colors relative ${
              activeTab === "analysis"
                ? "text-[#3D80F8]"
                : "text-[#676767] hover:text-[#1A1A1A]"
            }`}
          >
            AI Analysis
            {activeTab === "analysis" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#3D80F8]" />
            )}
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Overall Score */}
            {application.analysis && (
              <div className="bg-[#F6F6F6] rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-[#1A1A1A]">
                    Overall Score
                  </h2>
                  <span className="text-3xl font-bold text-[#3D80F8]">
                    {application.analysis.overallScore}%
                  </span>
                </div>
                <div className="w-full bg-white rounded-full h-4 mb-4">
                  <div
                    className="bg-[#3D80F8] h-4 rounded-full transition-all duration-500"
                    style={{
                      width: `${application.analysis.overallScore}%`,
                    }}
                  />
                </div>
                <p className="text-sm text-[#676767] leading-relaxed">
                  {application.analysis.aiSummary}
                </p>
              </div>
            )}

            {/* Key Strengths */}
            {application.analysis?.keyStrengths &&
              application.analysis.keyStrengths.length > 0 && (
                <div className="bg-[#F6F6F6] rounded-xl p-6">
                  <h2 className="text-lg font-bold text-[#1A1A1A] mb-4">
                    Key Strengths
                  </h2>
                  <ul className="space-y-2">
                    {application.analysis.keyStrengths.map((strength, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg
                            className="w-3 h-3 text-white"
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
                        <span className="text-sm text-[#676767]">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            {/* Areas of Concern */}
            {application.analysis?.areasOfConcern &&
              application.analysis.areasOfConcern.length > 0 && (
                <div className="bg-[#F6F6F6] rounded-xl p-6">
                  <h2 className="text-lg font-bold text-[#1A1A1A] mb-4">
                    Areas of Concern
                  </h2>
                  <ul className="space-y-2">
                    {application.analysis.areasOfConcern.map((concern, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg
                            className="w-3 h-3 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                            />
                          </svg>
                        </div>
                        <span className="text-sm text-[#676767]">{concern}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            {/* Application Info */}
            <div className="bg-[#F6F6F6] rounded-xl p-6">
              <h2 className="text-lg font-bold text-[#1A1A1A] mb-4">
                Application Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[#676767] mb-1">Company</p>
                  <p className="text-sm font-semibold text-[#1A1A1A]">
                    {application.companyName}
                  </p>
                </div>
                {application.location && (
                  <div>
                    <p className="text-xs text-[#676767] mb-1">Location</p>
                    <p className="text-sm font-semibold text-[#1A1A1A]">
                      {application.location}
                    </p>
                  </div>
                )}
                <div>
                  <p className="text-xs text-[#676767] mb-1">Files Submitted</p>
                  <p className="text-sm font-semibold text-[#1A1A1A]">
                    {application.files.length} file(s)
                  </p>
                </div>
                {application.analysis && (
                  <div>
                    <p className="text-xs text-[#676767] mb-1">Analysis Count</p>
                    <p className="text-sm font-semibold text-[#1A1A1A]">
                      {application.analysis.analysisCount} time(s)
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Files Tab */}
        {activeTab === "files" && (
          <div className="space-y-4">
            {application.files.length === 0 ? (
              <div className="bg-[#F6F6F6] rounded-xl p-12 text-center">
                <p className="text-[#676767]">No files uploaded yet</p>
              </div>
            ) : (
              application.files.map((file) => (
                <div
                  key={file.id}
                  className="bg-[#F6F6F6] rounded-xl p-6 hover:bg-[#EDEDED] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6 text-[#3D80F8]"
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
                        {file.fileType.replace("_", " ").toUpperCase()} •{" "}
                        {formatDate(file.uploadedAt)}
                      </p>
                    </div>
                    <a
                      href={file.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-[#3D80F8] text-white text-sm font-semibold rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      View
                    </a>
                  </div>

                  {file.transcriptionText && (
                    <div className="mt-4 pt-4 border-t border-[#EDEDED]">
                      <p className="text-xs text-[#676767] mb-2">
                        Video Transcription
                      </p>
                      <p className="text-sm text-[#1A1A1A] leading-relaxed">
                        {file.transcriptionText}
                      </p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Analysis Tab */}
        {activeTab === "analysis" && (
          <div className="space-y-6">
            {!application.analysis ? (
              <div className="bg-[#F6F6F6] rounded-xl p-12 text-center">
                <p className="text-[#676767]">
                  {application.analysisStatus === "pending"
                    ? "Analysis pending - waiting for submission"
                    : application.analysisStatus === "processing"
                    ? "Analysis in progress..."
                    : "No analysis available"}
                </p>
              </div>
            ) : (
              <>
                {/* Video Analysis */}
                {application.analysis.videoOverallScore !== undefined && (
                  <AnalysisScoreCard
                    title="Video Analysis"
                    overallScore={application.analysis.videoOverallScore}
                    scores={[
                      {
                        label: "Communication",
                        value: application.analysis.videoCommunicationScore || 0,
                      },
                      {
                        label: "Clarity",
                        value: application.analysis.videoClarityScore || 0,
                      },
                      {
                        label: "Confidence",
                        value: application.analysis.videoConfidenceScore || 0,
                      },
                    ]}
                  />
                )}

                {/* CV Analysis */}
                {application.analysis.cvOverallScore !== undefined && (
                  <AnalysisScoreCard
                    title="Resume/CV Analysis"
                    overallScore={application.analysis.cvOverallScore}
                    scores={[
                      {
                        label: "Relevance",
                        value: application.analysis.cvRelevanceScore || 0,
                      },
                      {
                        label: "Experience Match",
                        value: application.analysis.cvExperienceMatchScore || 0,
                      },
                      {
                        label: "Skills Match",
                        value: application.analysis.cvSkillsMatchScore || 0,
                      },
                    ]}
                  />
                )}

                {/* Case Study Analysis */}
                {application.analysis.caseStudyOverallScore !== undefined && (
                  <AnalysisScoreCard
                    title="Case Study Analysis"
                    overallScore={application.analysis.caseStudyOverallScore}
                    scores={[
                      {
                        label: "Problem Solving",
                        value:
                          application.analysis.caseStudyProblemSolvingScore || 0,
                      },
                      {
                        label: "Analytical Depth",
                        value:
                          application.analysis.caseStudyAnalyticalDepthScore || 0,
                      },
                      {
                        label: "Presentation",
                        value:
                          application.analysis.caseStudyPresentationScore || 0,
                      },
                    ]}
                  />
                )}
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}
