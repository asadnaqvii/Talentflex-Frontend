"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import TopBar from "@/components/layout/TopBar";
import { useMockAuth } from "@/contexts/MockAuthContext";
import type { ApplicationWithAnalysis } from "@/types";

interface GuestApplicationViewProps {
  application: ApplicationWithAnalysis;
  token: string;
}

export default function GuestApplicationView({
  application,
  token,
}: GuestApplicationViewProps) {
  const router = useRouter();
  const { signIn, claimApplication } = useMockAuth();
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);

  const handleClaim = () => {
    setIsClaimModalOpen(true);
  };

  const handleSignIn = (asCandidate: boolean) => {
    // Sign in as candidate or just view as employer
    if (asCandidate) {
      signIn("candidate");
      claimApplication(token);
    } else {
      signIn("employer");
    }
    setIsClaimModalOpen(false);
    router.refresh();
  };

  return (
    <>
      <TopBar title="Job Application" showBack={false} />

      <div className="p-6 sm:p-8 max-w-4xl mx-auto">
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

        {/* Info Card */}
        <div className="bg-[#F6F6F6] rounded-xl p-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#3D80F8]/10 rounded-full flex items-center justify-center flex-shrink-0">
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
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-[#1A1A1A] mb-1">
                Welcome to Your Application Portal
              </h3>
              <p className="text-sm text-[#676767]">
                This is your unique application link. Sign up or sign in to claim
                this application and start your submission process.
              </p>
            </div>
          </div>
        </div>

        {/* Job Description */}
        {application.jobDescription && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-[#1A1A1A] mb-3">
              Job Description
            </h2>
            <p className="text-sm text-[#676767] leading-relaxed whitespace-pre-wrap">
              {application.jobDescription}
            </p>
          </div>
        )}

        {/* Requirements */}
        {application.requirements && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-[#1A1A1A] mb-3">
              Requirements
            </h2>
            <p className="text-sm text-[#676767] leading-relaxed whitespace-pre-wrap">
              {application.requirements}
            </p>
          </div>
        )}

        {/* Application Requirements */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-[#1A1A1A] mb-3">
            What You'll Need to Submit
          </h2>
          <div className="space-y-3">
            {application.requiresResume && (
              <div className="flex items-center gap-3 p-4 bg-[#F6F6F6] rounded-lg">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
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
                <div>
                  <p className="text-sm font-semibold text-[#1A1A1A]">Resume/CV</p>
                  <p className="text-xs text-[#676767]">PDF or DOCX format</p>
                </div>
              </div>
            )}

            {application.requiresVideo && (
              <div className="flex items-center gap-3 p-4 bg-[#F6F6F6] rounded-lg">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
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
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1A1A1A]">
                    Video Introduction
                  </p>
                  <p className="text-xs text-[#676767]">
                    2-3 minute video (MP4, MOV, or WebM)
                  </p>
                </div>
              </div>
            )}

            {application.requiresCaseStudy && (
              <div className="flex items-center gap-3 p-4 bg-[#F6F6F6] rounded-lg">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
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
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1A1A1A]">
                    Case Study
                  </p>
                  <p className="text-xs text-[#676767]">PDF format</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleClaim}
          className="w-full bg-[#3D80F8] text-white font-bold text-base py-4 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Get Started
        </button>
      </div>

      {/* Claim Modal */}
      {isClaimModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-[#1A1A1A] mb-4">
              Claim Your Application
            </h3>
            <p className="text-sm text-[#676767] mb-6">
              Choose how you want to proceed with this application. This is a mock
              demo - in production, you would sign in with your real account.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => handleSignIn(true)}
                className="w-full bg-[#3D80F8] text-white font-semibold text-sm py-4 rounded-lg hover:bg-blue-600 transition-colors text-left px-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold">Continue as Candidate</p>
                    <p className="text-xs opacity-90">
                      Upload files and submit your application
                    </p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => handleSignIn(false)}
                className="w-full border-2 border-[#EDEDED] text-[#1A1A1A] font-semibold text-sm py-4 rounded-lg hover:bg-[#F6F6F6] transition-colors text-left px-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#F6F6F6] rounded-lg flex items-center justify-center">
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
                        d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold">View as Employer</p>
                    <p className="text-xs text-[#676767]">
                      Review submitted applications
                    </p>
                  </div>
                </div>
              </button>
            </div>

            <button
              onClick={() => setIsClaimModalOpen(false)}
              className="w-full mt-4 text-[#676767] text-sm py-2 hover:text-[#1A1A1A] transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}
