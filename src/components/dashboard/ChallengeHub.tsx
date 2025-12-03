"use client";

import { useRouter } from "next/navigation";
import { type Challenge } from "@/types";

const challenges: Challenge[] = [
  {
    id: '1',
    title: 'Logo Redesign Challenge',
    description: 'Redesign a well-known brand\'s logo with a fresh perspective',
    status: 'On Progress',
    statusColor: '#3D80F8'
  },
  {
    id: '2',
    title: 'Logo Redesign Challenge',
    description: 'Redesign a well-known brand\'s logo with a fresh perspective',
    status: 'To Do',
    statusColor: '#9C4F7E'
  },
  {
    id: '3',
    title: 'Logo Redesign Challenge',
    description: 'Redesign a well-known brand\'s logo with a fresh perspective',
    status: 'Completed',
    statusColor: '#229A1B'
  }
];

function ChallengeCard({ challenge }: { challenge: Challenge }) {
  const router = useRouter();
  
  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'On Progress':
        return '#EFF5FF';
      case 'To Do':
        return '#FDEFF7';
      case 'Completed':
        return '#E8FBEB';
      default:
        return '#EDEDED';
    }
  };

  const getButtonText = (status: string) => {
    switch (status) {
      case 'On Progress':
        return 'AI Career Coach';
      case 'To Do':
        return 'Join';
      case 'Completed':
        return 'Result';
      default:
        return 'View';
    }
  };

  return (
    <div className="bg-white border border-[#EDEDED] rounded-xl p-3 flex gap-3 items-center cursor-pointer hover:shadow-md transition-all hover:border-[#3D80F8]"
         onClick={() => router.push('/challenges')}>
      {/* Header Image */}
      <div className="w-[60px] h-[60px] rounded-xl bg-[#EDEDED] flex-shrink-0 relative overflow-hidden">
        {/* Placeholder for background image with icon */}
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-lg">🎨</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div 
          className="inline-block px-2 py-1 rounded text-[10px] font-medium mb-1"
          style={{ 
            backgroundColor: getStatusBgColor(challenge.status),
            color: challenge.statusColor
          }}
        >
          {challenge.status}
        </div>
        
        <h3 className="font-bold text-sm text-black mb-1 truncate">{challenge.title}</h3>
        <p className="text-xs text-[#676767] leading-4 line-clamp-2">{challenge.description}</p>
      </div>
      
      {/* Action Button */}
      <div className="flex-shrink-0">
        <button 
          className="border border-[#D3D3D3] text-[#1A1A1A] font-bold text-xs px-3 py-2 rounded hover:bg-gray-50 transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            if (challenge.status === 'On Progress') {
              router.push('/ai-coach');
            } else {
              router.push('/challenges');
            }
          }}
        >
          {getButtonText(challenge.status)}
        </button>
      </div>
    </div>
  );
}

export default function ChallengeHub() {
  const router = useRouter();
  
  return (
    <div className="bg-white border border-[#EDEDED] rounded-3xl p-4 lg:p-6 space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-[#1A1A1A]">Challenge Hub</h2>
        <button 
          onClick={() => router.push('/challenges')}
          className="text-sm text-[#676767] hover:text-[#1A1A1A] transition-colors"
        >
          View All
        </button>
      </div>

      {/* Challenge Cards - Only show first 3 */}
      <div className="space-y-2">
        {challenges.slice(0, 3).map((challenge) => (
          <ChallengeCard key={challenge.id} challenge={challenge} />
        ))}
      </div>
    </div>
  );
}
