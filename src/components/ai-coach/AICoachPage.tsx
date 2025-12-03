"use client";

import Image from 'next/image';
import TopBar from '../layout/TopBar';

export default function AICoachPage() {
  return (
    <div className="w-full bg-white rounded-tl-[24px] overflow-hidden flex flex-col" style={{ minHeight: '800px' }}>
      {/* Top Bar */}
      <TopBar title="AI Career Coach" />
      
      {/* Main Container - Responsive */}
      <div className="flex-1 flex justify-center items-center px-4 sm:px-6 pt-8 sm:pt-12 pb-12 sm:pb-20">
        <div className="w-full max-w-4xl">
          {/* Header Section - Responsive */}
          <div className="flex flex-col items-center gap-6 sm:gap-8 mb-8 sm:mb-12">
            {/* AI Chat Icon - Responsive */}
            <div className="flex items-center gap-4 sm:gap-8 p-4 sm:p-8 border border-[#D3D3D3] rounded-full">
              <div className="w-12 h-12 sm:w-16 sm:h-16">
                <Image 
                  src="/icons/ai-chat.svg" 
                  alt="AI Chat" 
                  width={64} 
                  height={64} 
                  className="w-full h-full"
                />
              </div>
            </div>
            
            {/* Greeting - Responsive */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center bg-gradient-to-r from-[#D96570] to-[#4B83F0] bg-clip-text text-transparent leading-[1.25] tracking-[-0.02em]">
              Hello, John
            </h1>
          </div>

          {/* Main Input Section - Responsive */}
          <div className="flex flex-col items-center gap-4">
            {/* Input Container - Responsive */}
            <div className="w-full border-2 border-[#EDEDED] rounded-xl p-3 sm:p-4">
              <textarea 
                placeholder="Ask anything in here" 
                className="w-full text-sm sm:text-base text-[#676767] font-normal font-sans leading-5 sm:leading-6 tracking-[-0.02em] resize-none border-none outline-none"
                rows={1}
              />
              
              {/* Action Buttons - Responsive */}
              <div className="flex items-center justify-between mt-3 sm:mt-4">
                <div className="flex items-center gap-1 sm:gap-2">
                  {/* Add Button */}
                  <button className="flex items-center p-1.5 sm:p-2 border border-[#D3D3D3] rounded-lg hover:bg-gray-50">
                    <Image src="/icons/plus.svg" alt="Add" width={24} height={24} className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                  
                  {/* Research Button - Hide text on mobile */}
                  <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 border border-[#D3D3D3] rounded-lg hover:bg-gray-50">
                    <Image src="/icons/light-bulb.svg" alt="Research" width={24} height={24} className="w-5 h-5 sm:w-6 sm:h-6" />
                    <span className="hidden sm:inline text-sm text-[#676767] font-normal font-sans leading-[1.428] tracking-[-0.02em]">Research</span>
                  </button>
                </div>
                
                {/* Microphone Button */}
                <button className="flex items-center p-1.5 sm:p-2 border border-[#D3D3D3] rounded-lg hover:bg-gray-50">
                  <Image src="/icons/microphone.svg" alt="Voice" width={24} height={24} className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
            </div>
            
            {/* Suggestion Pills - Responsive */}
            <div className="flex gap-2 flex-wrap justify-center">
              <button className="px-3 sm:px-4 py-1.5 sm:py-2 border border-[#D3D3D3] rounded-lg hover:bg-gray-50 transition-colors">
                <span className="text-xs sm:text-sm text-[#676767] font-normal font-sans leading-[1.428] tracking-[-0.02em]">Career Path Suggestions</span>
              </button>
              
              <button className="px-3 sm:px-4 py-1.5 sm:py-2 border border-[#D3D3D3] rounded-lg hover:bg-gray-50 transition-colors">
                <span className="text-xs sm:text-sm text-[#676767] font-normal font-sans leading-[1.428] tracking-[-0.02em]">Skill Improvement Tips</span>
              </button>
              
              <button className="px-3 sm:px-4 py-1.5 sm:py-2 border border-[#D3D3D3] rounded-lg hover:bg-gray-50 transition-colors">
                <span className="text-xs sm:text-sm text-[#676767] font-normal font-sans leading-[1.428] tracking-[-0.02em]">Resume & Interview Guidance</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
