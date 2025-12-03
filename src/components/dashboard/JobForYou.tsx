"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { type JobCard as JobCardType } from "@/types";

const featuredJob: JobCardType = {
  id: '1',
  title: 'Graphic Designer',
  company: 'Creative Vision',
  companyLogo: '/images/avatar-2.png',
  salary: '$4,000',
  period: '/mo',
  tags: ['Full Time', 'Remote'],
  isHighMatch: true,
  backgroundImage: '/images/avatar-4.png'
};

const jobList: JobCardType[] = [
  {
    id: '2',
    title: 'Graphic Designer',
    company: 'Moonlight Creatives',
    companyLogo: '/images/avatar-3.png',
    salary: '$4,000',
    period: '/mo',
    tags: ['LinkedIn', 'Full Time', 'Remote'],
    safetyVerified: true,
    backgroundImage: '/images/avatar-4.png'
  },
  {
    id: '3',
    title: 'Graphic Designer',
    company: 'Creative Vision',
    companyLogo: '/images/avatar-2.png',
    salary: '$3,600',
    period: '/mo',
    tags: ['LinkedIn', 'Full Time', 'Remote'],
    safetyVerified: true,
    backgroundImage: '/images/avatar-4.png'
  },
  {
    id: '4',
    title: 'Graphic Designer',
    company: 'NexaTech',
    companyLogo: '/images/avatar-5.png',
    salary: '$2,400',
    period: '/mo',
    tags: ['LinkedIn', 'Full Time', 'Remote'],
    safetyVerified: true
  }
];

function FeaturedJobCard({ job }: { job: JobCardType }) {
  const router = useRouter();
  
  return (
    <div className="relative bg-[#2A2A2A] rounded-2xl p-6 h-full overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
         onClick={() => router.push('/jobs')}>
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-transparent to-transparent z-10" />
      
      {/* Content overlay */}
      <div className="relative z-20 h-full flex flex-col justify-between">
        {/* Top section with tags and match indicator */}
        <div>
          <div className="flex justify-between items-start mb-4">
            <div className="flex gap-2">
              <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">
                Full Time
              </span>
              <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">
                Remote
              </span>
            </div>
            {job.isHighMatch && (
              <div className="bg-white/90 flex items-center gap-1 px-3 py-1 rounded-full">
                <div className="w-3 h-3 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-[8px]">✓</span>
                </div>
                <span className="text-xs text-[#1A1A1A] font-medium">High Match</span>
              </div>
            )}
          </div>
        </div>

        {/* Middle section with main content */}
        <div className="text-center space-y-4">
          <div className="space-y-2">
            <h3 className="text-white font-bold text-lg">Apply Your Job Quickly</h3>
            <p className="text-white/80 text-sm">
              Auto-apply with an AI-tailored resume<br />for this role
            </p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                <span className="text-black text-xs">✓</span>
              </div>
              <span className="text-xs text-white/80">Swipe Right (Apply with AI Resume)</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                <span className="text-black text-xs">✕</span>
              </div>
              <span className="text-xs text-white/80">Swipe Left (Skip)</span>
            </div>
          </div>
          
          <button className="bg-[#3D80F8] text-white font-bold text-sm px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors">
            Start Now
          </button>
        </div>

        {/* Bottom section with job details */}
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-white font-bold text-lg">{job.title}</h4>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-6 h-6 rounded-full overflow-hidden bg-white/20">
                <Image
                  src={job.companyLogo}
                  alt={job.company}
                  width={24}
                  height={24}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm text-white/90">{job.company}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-white">{job.salary}</span>
            <span className="text-sm text-white/70">{job.period}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function JobCard({ job }: { job: JobCardType }) {
  const router = useRouter();
  
  return (
    <div className="bg-white border border-[#EDEDED] rounded-xl p-3 flex gap-3 items-center cursor-pointer hover:shadow-md transition-all hover:border-[#3D80F8] w-full"
         onClick={() => router.push(`/jobs/${job.id}`)}>
      {/* Header Image */}
      <div className="w-[60px] h-[60px] rounded-xl flex-shrink-0 relative overflow-hidden">
        {job.backgroundImage && (
          <Image
            src={job.backgroundImage}
            alt=""
            fill
            className="object-cover"
          />
        )}
        {job.safetyVerified && (
          <div className="absolute top-1 left-1 bg-white/90 flex items-center gap-1 px-1.5 py-0.5 rounded text-[8px]">
            <div className="w-2 h-2 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-[6px]">✓</span>
            </div>
            <span className="text-[#1A1A1A]">Safety</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex gap-1 mb-1">
          {job.tags.slice(0, 3).map((tag: string, index: number) => (
            <span key={index} className="bg-[#F6F6F6] text-[#1A1A1A] text-[10px] px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
        
        <h4 className="font-bold text-sm text-[#1A1A1A] truncate">{job.title}</h4>
        <div className="flex items-center gap-1 mt-0.5">
          <div className="w-4 h-4 rounded-full overflow-hidden flex-shrink-0">
            <Image
              src={job.companyLogo}
              alt={job.company}
              width={16}
              height={16}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xs text-[#676767] truncate">{job.company}</span>
        </div>
      </div>

      {/* Salary */}
      <div className="text-right flex-shrink-0">
        <div className="flex items-baseline gap-0.5">
          <span className="font-bold text-lg text-[#1A1A1A]">{job.salary}</span>
          <span className="text-[10px] text-[#676767]">{job.period}</span>
        </div>
      </div>
    </div>
  );
}

export default function JobForYou() {
  const router = useRouter();
  
  return (
    <div className="bg-white border border-[#EDEDED] rounded-3xl p-4 lg:p-6 space-y-4 overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-[#1A1A1A]">Job For You</h2>
        <button 
          onClick={() => router.push('/jobs/list')}
          className="text-sm text-[#676767] hover:text-[#1A1A1A] transition-colors"
        >
          View Detail
        </button>
      </div>

      {/* Content - Responsive layout */}
      <div className="flex flex-col lg:flex-row gap-4 overflow-x-auto">
        {/* Featured Job - Full width on mobile, fixed width on desktop */}
        <div className="w-full lg:w-[380px] lg:flex-shrink-0">
          <FeaturedJobCard job={featuredJob} />
        </div>

        {/* Job List - Full width on mobile, flexible on desktop */}
        <div className="w-full lg:flex-1 space-y-2 min-w-0">
          {jobList.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </div>
  );
}
