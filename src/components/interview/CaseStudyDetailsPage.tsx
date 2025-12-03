"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Users, MessageSquare, Wand2 } from "lucide-react";

export default function CaseStudyDetailsPage() {
  const router = useRouter();
  const [showAIFeedback, setShowAIFeedback] = useState(false);
  const [isUploaded, setIsUploaded] = useState(false);

  const handleUploadCaseStudy = () => {
    setShowAIFeedback(true);
    setIsUploaded(true);
  };

  const handleAddToApplication = () => {
    // Handle adding to application
    router.push('/interview/confirmation');
  };

  return (
    <div className="flex-1 bg-white rounded-tl-3xl min-h-screen flex flex-col">
      {/* Top Bar - Responsive */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center px-4 sm:px-6 lg:px-8 py-4 sm:py-6 border-b border-[#EDEDED] gap-4">
        <div className="flex items-center gap-3 sm:gap-6 w-full sm:w-auto">
          {/* Back Button */}
          <button 
            onClick={() => router.back()}
            className="w-10 h-10 sm:w-12 sm:h-12 border border-[#EDEDED] rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#1A1A1A]" />
          </button>
          
          {/* Title */}
          <h1 className="text-xl sm:text-2xl lg:text-[32px] font-bold text-[#1A1A1A] tracking-[-0.02em]">
            Case Study
          </h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 lg:gap-6">
          {/* AI Career Coach Button - Hidden on mobile */}
          <button className="hidden sm:block px-3 sm:px-4 lg:px-6 py-2 sm:py-3 bg-gradient-to-r from-[#D96570] to-[#4A83F0] text-white font-bold text-xs sm:text-sm rounded-lg hover:opacity-90 transition-opacity">
            AI Career Coach
          </button>

          {/* User Actions - Responsive */}
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#F6F6F6] flex items-center justify-center hover:bg-gray-200 transition-colors">
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-[#676767]" />
            </button>
            <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#F6F6F6] flex items-center justify-center hover:bg-gray-200 transition-colors">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#676767]" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content - Responsive */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        <div className="max-w-[800px] mx-auto space-y-4 sm:space-y-6 lg:space-y-8">
          {/* Case Study Header - Responsive */}
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-8 lg:gap-16 items-start lg:items-center">
            {/* Left Side - Content - Responsive */}
            <div className="flex-1 space-y-4 sm:space-y-6 lg:space-y-8 w-full">
              {/* Status and Title - Responsive */}
              <div className="space-y-3 sm:space-y-4">
                <div className="space-y-2">
                  <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-[#EFF5FF] text-[#3D80F8] text-xs sm:text-sm rounded-lg">
                    On Progress
                  </span>
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-black">
                    Brand Identity for "Lunara Café
                  </h2>
                  <p className="text-sm sm:text-base text-[#676767]">
                    Lunara Café approached me with a vision to refresh their brand and connect with a younger, trend-savvy audience. I crafted a clean, modern visual identity that reflects their cozy, creative atmosphere—from logo design and color choices to packaging and digital assets.
                  </p>
                </div>
              </div>

              {/* Footer - Responsive */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 text-[#B5B5B5]" />
                  <span className="text-xs sm:text-sm text-[#676767]">287 Participants</span>
                </div>
                {!isUploaded ? (
                  <button 
                    onClick={handleUploadCaseStudy}
                    className="px-4 sm:px-6 py-2 sm:py-3 bg-[#3D80F8] text-white font-bold text-xs sm:text-sm rounded-lg hover:bg-blue-600 transition-colors w-full sm:w-auto"
                  >
                    Upload Case Study
                  </button>
                ) : (
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-6 w-full sm:w-auto">
                    <button 
                      onClick={handleAddToApplication}
                      className="px-4 sm:px-6 py-2 sm:py-3 bg-[#3D80F8] text-white font-bold text-xs sm:text-sm rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      Add to Application
                    </button>
                    <button className="text-sm sm:text-base font-bold text-[#1A1A1A] hover:underline text-center">
                      Change
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side - Image - Responsive */}
            <div className="w-full lg:w-60 h-48 sm:h-56 lg:h-full">
              <div className="w-full h-full lg:min-h-[240px] bg-[#EDEDED] rounded-xl"></div>
            </div>
          </div>

          {/* Divider */}
          <hr className="border-[#EDEDED]" />

          {/* Goal Section - Responsive */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-black">Goal</h3>
            <p className="text-sm sm:text-base text-[#676767]">
              Create a fresh, minimalist brand identity to attract young professionals and students.
            </p>
          </div>

          {/* Divider */}
          <hr className="border-[#EDEDED]" />

          {/* Solution Section - Responsive */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-black">Solution:</h3>
            <div className="space-y-2">
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#676767] rounded-full mt-1.5 sm:mt-2 flex-shrink-0"></div>
                <p className="text-sm sm:text-base text-[#676767]">
                  Designed logo, color palette, and typography system
                </p>
              </div>
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#676767] rounded-full mt-1.5 sm:mt-2 flex-shrink-0"></div>
                <p className="text-sm sm:text-base text-[#676767]">
                  Developed packaging & social media templates
                </p>
              </div>
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#676767] rounded-full mt-1.5 sm:mt-2 flex-shrink-0"></div>
                <p className="text-sm sm:text-base text-[#676767]">
                  Ensured cohesive visual style across all touchpoints
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <hr className="border-[#EDEDED]" />

          {/* Result Section - Responsive */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-black">Result:</h3>
            <div className="space-y-2">
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#676767] rounded-full mt-1.5 sm:mt-2 flex-shrink-0"></div>
                <p className="text-sm sm:text-base text-[#676767]">
                  Increased brand recognition by 40% on Instagram
                </p>
              </div>
              <div className="flex gap-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#676767] rounded-full mt-1.5 sm:mt-2 flex-shrink-0"></div>
                <p className="text-sm sm:text-base text-[#676767]">
                  Positive customer feedback on packaging design
                </p>
              </div>
            </div>
          </div>

          {/* AI Feedback Section - Shows when Upload Case Study is clicked */}
          {showAIFeedback && (
            <>
              {/* Divider */}
              <hr className="border-[#EDEDED]" />

              {/* AI Feedback - Responsive */}
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-center gap-2">
                  <Wand2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#1A1A1A]" />
                  <h3 className="text-lg sm:text-xl font-bold text-black">AI Feedback</h3>
                </div>
                
                <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-[#676767]">
                  <p>
                    Your redesign does a great job of bringing a fresh perspective while maintaining the essence of the original brand. The choice of colors is well thought out, creating a strong visual appeal. The typography complements the brand's identity, but experimenting with slight variations in weight or spacing could enhance readability and make it even more dynamic.
                  </p>
                  
                  <p>
                    In terms of structure, the proportions and spacing are generally well-balanced, but refining alignment and negative space could improve the overall harmony. The concept is creative and shows a strong design direction, but ask yourself: does the new logo still communicate the brand's core message effectively? Ensuring that the redesign aligns with the brand's personality and values will make it feel more authentic and purposeful.
                  </p>
                  
                  <p>
                    Another key consideration is scalability. While the design looks great at larger sizes, simplifying intricate details could help maintain clarity when the logo is resized for smaller applications like mobile screens, packaging, or social media icons.
                  </p>
                  
                  <p>
                    Overall, this is a solid and promising redesign! With a few refinements, it has the potential to be even more impactful. Keep pushing your creativity, and don't hesitate to experiment further to make the design even stronger!
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}