"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search, SlidersHorizontal, Users, ChevronDown, MessageSquare } from "lucide-react";

interface CaseStudy {
  id: number;
  title: string;
  description: string;
  status: "On Progress" | "To Do" | "Completed";
  participants: number;
  image?: string;
}

export default function CaseStudyPage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("Graphic Designer");
  const [searchQuery, setSearchQuery] = useState("");

  const caseStudies: CaseStudy[] = [
    {
      id: 1,
      title: 'Brand Identity for "Lunara Café"',
      description: "Lunara Café approached me with a vision to refresh their brand and connect with a younger, trend-savvy audience. I crafted a clean, modern visual identity that reflects their cozy, creative atmosphere—from logo design and color choices to packaging and digital assets. The new look not only elevated their brand presence but also helped boost engagement, especially on social media. It's a blend of simplicity and warmth—just like their coffee.",
      status: "On Progress",
      participants: 287
    },
    {
      id: 2,
      title: 'Brand Identity for "Lunara Café"',
      description: "Lunara Café approached me with a vision to refresh their brand and connect with a younger, trend-savvy audience. I crafted a clean, modern visual identity that reflects their cozy, creative atmosphere—from logo design and color choices to packaging and digital assets. The new look not only elevated their brand presence but also helped boost engagement, especially on social media. It's a blend of simplicity and warmth—just like their coffee.",
      status: "To Do",
      participants: 287
    },
    {
      id: 3,
      title: 'Brand Identity for "Lunara Café"',
      description: "Lunara Café approached me with a vision to refresh their brand and connect with a younger, trend-savvy audience. I crafted a clean, modern visual identity that reflects their cozy, creative atmosphere—from logo design and color choices to packaging and digital assets. The new look not only elevated their brand presence but also helped boost engagement, especially on social media. It's a blend of simplicity and warmth—just like their coffee.",
      status: "Completed",
      participants: 287
    },
    {
      id: 4,
      title: 'Brand Identity for "Lunara Café"',
      description: "Lunara Café approached me with a vision to refresh their brand and connect with a younger, trend-savvy audience. I crafted a clean, modern visual identity that reflects their cozy, creative atmosphere—from logo design and color choices to packaging and digital assets. The new look not only elevated their brand presence but also helped boost engagement, especially on social media. It's a blend of simplicity and warmth—just like their coffee.",
      status: "On Progress",
      participants: 287
    }
  ];

  const getStatusColor = (status: CaseStudy["status"]) => {
    switch (status) {
      case "On Progress":
        return { bg: "#EFF5FF", text: "#3D80F8" };
      case "To Do":
        return { bg: "#FDEFF7", text: "#9C4F7E" };
      case "Completed":
        return { bg: "#E8FBEB", text: "#229A1B" };
    }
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

          {/* Category Dropdown - Hidden on mobile */}
          <div className="hidden lg:flex w-[200px] border border-[#B5B5B5] rounded-lg px-4 py-2 items-center justify-between cursor-pointer hover:bg-gray-50">
            <span className="text-base text-[#1A1A1A]">{selectedCategory}</span>
            <ChevronDown className="w-4 h-4 text-[#1A1A1A]" />
          </div>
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
        <div className="max-w-[800px] mx-auto space-y-4 sm:space-y-6">
          {/* Search and Filter - Responsive */}
          <div className="flex gap-2 justify-center">
            <div className="flex-1 max-w-[600px] border-2 border-[#EDEDED] rounded-[10px] px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 sm:gap-4">
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#676767]" />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 outline-none text-sm sm:text-base text-[#1A1A1A] placeholder-[#ACACAF]"
              />
            </div>
            <button className="p-2 sm:p-3 border border-[#EDEDED] rounded-[10px] hover:bg-gray-50 transition-colors">
              <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5 text-[#676767]" />
            </button>
          </div>

          {/* Case Studies Grid - Responsive */}
          <div className="space-y-3 sm:space-y-4">
            {caseStudies.map((study) => {
              const statusColors = getStatusColor(study.status);
              return (
                <div
                  key={study.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 p-3 sm:p-4 border border-[#EDEDED] rounded-2xl hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => router.push(`/interview/case-study/${study.id}`)}
                >
                  {/* Thumbnail - Responsive */}
                  <div className="w-full sm:w-40 h-32 sm:h-40 bg-[#EDEDED] rounded-xl flex-shrink-0" />

                  {/* Content - Responsive */}
                  <div className="flex-1 space-y-3 sm:space-y-4 w-full">
                    {/* Header */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="px-2 py-1 rounded-lg text-xs sm:text-sm font-normal"
                          style={{
                            backgroundColor: statusColors.bg,
                            color: statusColors.text
                          }}
                        >
                          {study.status}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-black">
                        {study.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#676767] line-clamp-2">
                        {study.description}
                      </p>
                    </div>

                    {/* Footer - Responsive */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#B5B5B5]" />
                        <span className="text-xs text-[#676767]">
                          {study.participants} Participants
                        </span>
                      </div>
                      <button className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#3D80F8] text-white font-bold text-xs rounded-lg hover:bg-blue-600 transition-colors w-full sm:w-auto">
                        Upload
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}