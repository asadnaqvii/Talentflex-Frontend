"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import TopBar from "@/components/layout/TopBar";
import { useMockAuth } from "@/contexts/MockAuthContext";

export default function TestApplicationPage() {
  const router = useRouter();
  const { userRole, isAuthenticated, signIn, signOut } = useMockAuth();
  const [token, setToken] = useState("test-token-123");

  const handleNavigate = () => {
    router.push(`/application/${token}`);
  };

  const generateRandomToken = () => {
    const randomToken = Math.random().toString(36).substring(2, 15);
    setToken(randomToken);
  };

  return (
    <div className="min-h-screen bg-white">
      <TopBar title="Test Application System" showBack={false} />

      <div className="max-w-2xl mx-auto p-8">
        {/* Auth Status Card */}
        <div className="bg-[#F6F6F6] rounded-xl p-6 mb-6">
          <h3 className="text-base font-bold text-[#1A1A1A] mb-3">
            Current Session
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#676767]">
                {isAuthenticated ? (
                  <>
                    Signed in as:{" "}
                    <span className="font-semibold text-[#1A1A1A]">
                      {userRole?.toUpperCase()}
                    </span>
                  </>
                ) : (
                  "Not signed in (Guest Mode)"
                )}
              </p>
            </div>
            {isAuthenticated && (
              <button
                onClick={signOut}
                className="px-4 py-2 text-sm font-semibold text-red-600 border-2 border-red-600 rounded-lg hover:bg-red-50 transition-colors"
              >
                Sign Out
              </button>
            )}
          </div>

          {!isAuthenticated && (
            <div className="mt-4 pt-4 border-t border-[#EDEDED] space-y-2">
              <p className="text-xs text-[#676767] mb-2">Quick Sign In:</p>
              <div className="flex gap-2">
                <button
                  onClick={() => signIn("candidate")}
                  className="flex-1 px-3 py-2 text-sm font-semibold text-[#3D80F8] border-2 border-[#3D80F8] rounded-lg hover:bg-[#3D80F8] hover:text-white transition-colors"
                >
                  As Candidate
                </button>
                <button
                  onClick={() => signIn("employer")}
                  className="flex-1 px-3 py-2 text-sm font-semibold text-[#3D80F8] border-2 border-[#3D80F8] rounded-lg hover:bg-[#3D80F8] hover:text-white transition-colors"
                >
                  As Employer
                </button>
                <button
                  onClick={() => signIn("internal")}
                  className="flex-1 px-3 py-2 text-sm font-semibold text-[#3D80F8] border-2 border-[#3D80F8] rounded-lg hover:bg-[#3D80F8] hover:text-white transition-colors"
                >
                  As Admin
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Token Input Card */}
        <div className="bg-[#F6F6F6] rounded-xl p-8">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">
            Application System Demo
          </h2>
          <p className="text-sm text-[#676767] mb-6">
            This is a test page to view the new Phase 2.1 application system.
            Enter a token below to see the application portal.
          </p>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-bold text-[#676767] mb-2 block">
                Application Token
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  className="flex-1 px-4 py-3 border-2 border-[#EDEDED] rounded-lg text-base outline-none focus:border-[#3D80F8]"
                  placeholder="Enter token"
                />
                <button
                  onClick={generateRandomToken}
                  className="px-4 py-3 border-2 border-[#EDEDED] rounded-lg text-sm font-semibold text-[#676767] hover:bg-white transition-colors"
                >
                  Generate Random
                </button>
              </div>
            </div>

            <button
              onClick={handleNavigate}
              className="w-full bg-[#3D80F8] text-white font-bold text-base py-4 rounded-lg hover:bg-blue-600 transition-colors"
            >
              View Application Portal
            </button>
          </div>

          <div className="mt-8 p-4 bg-white rounded-lg">
            <h3 className="text-sm font-bold text-[#1A1A1A] mb-3">
              What you'll see:
            </h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-[#F6F6F6] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 text-[#3D80F8]"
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
                  <p className="text-sm font-semibold text-[#1A1A1A]">
                    Guest View
                  </p>
                  <p className="text-xs text-[#676767]">
                    Job details, requirements, and "Get Started" button to claim the application
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 bg-[#F6F6F6] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 text-[#3D80F8]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1A1A1A]">
                    Candidate View
                  </p>
                  <p className="text-xs text-[#676767]">
                    Upload resume, video, and case study. Submit for AI analysis
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 bg-[#F6F6F6] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 text-[#3D80F8]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1A1A1A]">
                    Employer View
                  </p>
                  <p className="text-xs text-[#676767]">
                    Review submissions, view files, and see AI analysis results
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 border-l-4 border-[#3D80F8] rounded">
            <p className="text-sm text-[#676767]">
              <strong className="text-[#1A1A1A]">Note:</strong> Currently showing
              mock data. All views use the original white theme design. Files are
              simulated and analysis is generated randomly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
