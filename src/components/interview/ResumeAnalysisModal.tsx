"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface ResumeAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeFile?: File;
}

export default function ResumeAnalysisModal({ isOpen, onClose, resumeFile }: ResumeAnalysisModalProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  const handleUpdateWithAI = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 2000);
  };

  const handleUpload = () => {
    onClose();
  };

  if (!mounted || !isOpen) return null;

  const modalContent = (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8 max-w-[95vw] max-h-[90vh] overflow-y-auto">
        {/* Left Section - Resume Preview - Responsive */}
        <div className="flex flex-col gap-4 sm:gap-6">
          <div className="w-full lg:w-[400px] h-[300px] sm:h-[400px] lg:h-[568px] rounded-xl sm:rounded-2xl overflow-hidden bg-[#F6F6F6] flex items-center justify-center">
            {resumeFile ? (
              <div className="text-center px-4">
                <p className="text-sm sm:text-base text-[#676767] mb-2">Resume Preview</p>
                <p className="text-xs sm:text-sm text-[#1A1A1A] font-semibold break-all">{resumeFile.name}</p>
              </div>
            ) : (
              <p className="text-sm sm:text-base text-[#969699]">No resume uploaded</p>
            )}
          </div>
          
          {/* Update with AI Button - Responsive */}
          <button
            onClick={handleUpdateWithAI}
            disabled={isAnalyzing || !resumeFile}
            className="w-full py-3 sm:py-4 px-4 sm:px-8 border border-[#D3D3D3] rounded-lg font-bold text-sm sm:text-base text-[#1A1A1A] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? "Analyzing..." : "Update with AI"}
          </button>
        </div>

        {/* Divider - Hidden on mobile */}
        <div className="hidden lg:block w-px bg-[#EDEDED]" />
        <div className="lg:hidden h-px bg-[#EDEDED] w-full" />

        {/* Right Section - Analysis Results - Responsive */}
        <div className="flex flex-col gap-4 sm:gap-6 lg:gap-8">
          {/* Close Button - Responsive */}
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5 text-[#676767]" />
            </button>
          </div>

          {/* Analysis Metrics - Responsive */}
          <div className="flex flex-col gap-4 sm:gap-6">
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-4 sm:gap-6">
              {/* Relevance Score - Responsive */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="40%"
                      stroke="#E2E2E2"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="50%"
                      cy="50%"
                      r="40%"
                      stroke="url(#gradient1)"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${analysisComplete ? 201 : 0} 301`}
                      className="transition-all duration-1000"
                    />
                    <defs>
                      <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#D96570" />
                        <stop offset="100%" stopColor="#4A83F0" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1A1A1A]">
                      {analysisComplete ? "64%" : "--"}
                    </span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm lg:text-base font-bold text-[#1A1A1A]">Relevance</p>
              </div>

              {/* Readability Score - Responsive */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="40%"
                      stroke="#D9D9D9"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="50%"
                      cy="50%"
                      r="40%"
                      stroke="url(#gradient2)"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${analysisComplete ? 156 : 0} 301`}
                      className="transition-all duration-1000"
                    />
                    <defs>
                      <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#D96570" />
                        <stop offset="100%" stopColor="#4A83F0" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1A1A1A]">
                      {analysisComplete ? "52%" : "--"}
                    </span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm lg:text-base font-bold text-[#1A1A1A]">Readability</p>
              </div>

              {/* ATS Compatibility Score - Responsive */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="40%"
                      stroke="#D9D9D9"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="50%"
                      cy="50%"
                      r="40%"
                      stroke="url(#gradient3)"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${analysisComplete ? 231 : 0} 301`}
                      className="transition-all duration-1000"
                    />
                    <defs>
                      <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#D96570" />
                        <stop offset="100%" stopColor="#4A83F0" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1A1A1A]">
                      {analysisComplete ? "77%" : "--"}
                    </span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm lg:text-base font-bold text-[#1A1A1A] text-center">ATS Compatibility</p>
              </div>
            </div>

            {/* Upload Button - Responsive */}
            <button
              onClick={handleUpload}
              disabled={!analysisComplete}
              className="px-4 sm:px-6 lg:px-8 py-3 sm:py-4 bg-[#3D80F8] text-white font-bold text-sm sm:text-base rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-full lg:w-auto"
            >
              Upload
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}