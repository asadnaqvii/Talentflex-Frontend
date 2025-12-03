"use client";

import TopBar from "@/components/layout/TopBar";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface CoursePageProps {
  courseId: string;
}

export default function CoursePage({ courseId }: CoursePageProps) {
  const [selectedWeek, setSelectedWeek] = useState(2);
  const router = useRouter();

  const handleBackClick = () => {
    router.push('/skills');
  };

  return (
    <div className="flex-1 bg-white rounded-tl-3xl overflow-hidden">
      {/* Top Bar */}
      <TopBar title="Course" showBack={true} onBackClick={handleBackClick} />
      
      {/* Main Content - Responsive */}
      <div className="p-4 lg:p-8 space-y-6 lg:space-y-10">
        {/* Course Header - Responsive */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Course Info */}
            <div className="flex-1 space-y-2">
              <h1 className="text-xl lg:text-2xl font-bold text-[#1A1A1A] tracking-[-2%]">Graphic Design</h1>
              <p className="text-sm lg:text-base text-[#676767] tracking-[-2%]">
                Learn the fundamentals of visual design, from color theory and typography to layout and branding
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 lg:gap-4">
              {/* Progress Section */}
              <div className="flex items-center gap-3 flex-1 sm:min-w-[200px]">
                <div className="flex-1 bg-[#EDEDED] rounded-full h-3 lg:h-4 relative">
                  <div 
                    className="bg-gradient-to-r from-[#D96570] to-[#4A83F0] h-3 lg:h-4 rounded-full"
                    style={{ width: '25%' }}
                  />
                </div>
                <span className="text-xs lg:text-sm font-normal text-[#1A1A1A] tracking-[-2%] whitespace-nowrap">25%</span>
              </div>
              
              {/* Dropdown */}
              <div className="flex items-center justify-between border border-[#D3D3D3] rounded-lg px-3 lg:px-4 py-2 min-w-[100px]">
                <span className="text-sm lg:text-base text-[#1A1A1A] tracking-[-2%]">90 days</span>
                <Image
                  src="/icons/chevron-down.svg"
                  alt="Expand"
                  width={16}
                  height={16}
                  className="text-[#1A1A1A]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Course Content - Responsive */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
          {/* Main Course Content */}
          <div className="flex-1 border border-[#EDEDED] rounded-2xl lg:rounded-3xl p-4 lg:p-6">
            <div className="space-y-4">
              <h2 className="text-lg lg:text-xl font-bold text-[#1A1A1A] tracking-[-2%]">Week 2</h2>
              
              {/* Course Card */}
              <div 
                className="border border-[#EDEDED] rounded-2xl p-4 space-y-4 cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => router.push(`/course/${courseId}/lesson/1`)}
              >
                {/* Course Image - Responsive */}
                <div 
                  className="w-full h-[200px] sm:h-[300px] lg:h-[400px] rounded-xl relative"
                  style={{
                    backgroundImage: 'url(/images/course-bg.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  {/* Certificate Badge */}
                  <div className="absolute top-2 left-2 lg:top-3 lg:left-3">
                    <div className="bg-white/80 backdrop-blur-sm rounded-lg px-2 lg:px-3 py-1 lg:py-1.5">
                      <span className="text-xs lg:text-sm font-normal text-black tracking-[-2%]">Get Certificate</span>
                    </div>
                  </div>
                </div>
                
                {/* Course Details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="bg-[#EDEDED] rounded-lg px-2 py-1">
                      <span className="text-xs text-black tracking-[-2%]">Beginner</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <h3 className="text-base lg:text-xl font-bold text-black tracking-[-2%]">Graphic Design Fundamentals</h3>
                      <p className="text-xs lg:text-sm text-[#676767] tracking-[-2%] lg:h-10">
                        Learn the core principles of design, color theory, and composition to create visually appealing projects
                      </p>
                    </div>
                    
                    {/* Instructor and Duration */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-4 rounded-full bg-[#D3D3D3] relative">
                          <Image
                            src="/images/instructor-avatar.jpg"
                            alt="Instructor"
                            fill
                            className="rounded-full object-cover"
                          />
                        </div>
                        <span className="text-xs text-[#676767] tracking-[-2%]">John Smith</span>
                      </div>
                      
                      <div className="w-1 h-1 bg-[#B5B5B5] rounded-full" />
                      
                      <div className="flex items-center gap-1">
                        <Image
                          src="/icons/clock-outline.svg"
                          alt="Duration"
                          width={16}
                          height={16}
                          className="text-[#B5B5B5]"
                        />
                        <span className="text-xs text-[#676767] tracking-[-2%]">48 min</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="flex items-center gap-2 lg:gap-3">
                  <div className="flex-1 bg-[#EDEDED] rounded-full h-2 lg:h-3 relative">
                    <div 
                      className="bg-gradient-to-r from-[#D96570] to-[#4A83F0] h-2 lg:h-3 rounded-full"
                      style={{ width: '40%' }}
                    />
                  </div>
                  <span className="text-xs text-[#1A1A1A] tracking-[-2%]">40%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Week Navigation Sidebar - Responsive */}
          <div className="w-full lg:w-80 space-y-3">
            {/* Week 1 - Completed */}
            <div className="border border-[#EDEDED] rounded-2xl lg:rounded-3xl p-4 lg:p-6 flex items-center gap-4">
              <div className="flex-1">
                <h3 className="text-base lg:text-xl font-bold text-[#1A1A1A] tracking-[-2%]">Week 1</h3>
              </div>
              <div className="bg-[#E2ECFF] rounded-full p-1.5 lg:p-2">
                <Image
                  src="/icons/check.svg"
                  alt="Completed"
                  width={24}
                  height={24}
                  className="text-[#3D80F8] w-5 h-5 lg:w-6 lg:h-6"
                />
              </div>
            </div>

            {/* Week 2 - Current */}
            <div className="border border-[#3D80F8] rounded-2xl lg:rounded-3xl p-4 lg:p-6">
              <h3 className="text-base lg:text-xl font-bold text-[#3D80F8] tracking-[-2%]">Week 2</h3>
            </div>

            {/* Week 3 - Upcoming */}
            <div className="border border-[#EDEDED] rounded-2xl lg:rounded-3xl p-4 lg:p-6">
              <h3 className="text-base lg:text-xl font-bold text-[#1A1A1A] tracking-[-2%]">Week 3</h3>
            </div>

            {/* Week 4 - Upcoming */}
            <div className="border border-[#EDEDED] rounded-2xl lg:rounded-3xl p-4 lg:p-6">
              <h3 className="text-base lg:text-xl font-bold text-[#1A1A1A] tracking-[-2%]">Week 4</h3>
            </div>

            {/* Week 5 - Upcoming */}
            <div className="border border-[#EDEDED] rounded-2xl lg:rounded-3xl p-4 lg:p-6">
              <h3 className="text-base lg:text-xl font-bold text-[#1A1A1A] tracking-[-2%]">Week 5</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}