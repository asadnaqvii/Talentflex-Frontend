"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { type AITool } from "@/types";

const aiTools: AITool[] = [
  {
    id: '1',
    name: 'Canva AI (Magic Design)',
    description: 'Instantly generate design templates with AI',
    pricing: 'Free - $30',
    period: '/month',
    rating: 4.9,
    logo: '/images/ai-marketplace/canva-logo.svg',
    backgroundColor: '#EFF5FF'
  },
  {
    id: '2',
    name: 'Remove.bg',
    description: 'Instantly remove image backgrounds with AI precision',
    pricing: 'Free - $9.99',
    period: '/month',
    rating: 4.5,
    logo: '/images/ai-marketplace/removebg-logo-b.svg',
    backgroundColor: '#F6F6F6'
  },
  {
    id: '3',
    name: 'Adobe Sensei',
    description: 'AI-powered design enhancements and automation',
    pricing: 'Included with Adobe CC',
    period: '',
    rating: 4.7,
    logo: '/images/ai-marketplace/adobe-logo.svg',
    backgroundColor: '#FEF6F5'
  }
];

function AIToolCard({ tool }: { tool: AITool }) {
  const router = useRouter();
  
  return (
    <div className="bg-white border border-[#EDEDED] rounded-2xl p-4 space-y-4 cursor-pointer hover:shadow-md transition-all hover:border-[#3D80F8]"
         onClick={() => router.push('/ai-marketplace')}>
      {/* Header */}
      <div 
        className="h-[164px] rounded-xl relative flex items-center justify-center"
        style={{ backgroundColor: tool.backgroundColor }}
      >
        {/* Rating Badge */}
        <div className="absolute top-3 left-3 bg-white/80 flex items-center gap-1 px-2 py-1 rounded">
          <Image 
            src="/images/ai-marketplace/star-icon.svg" 
            alt="Star" 
            width={12} 
            height={12} 
          />
          <span className="text-xs text-black font-normal">{tool.rating}</span>
        </div>
        
        {/* Logo */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          {tool.id === '2' ? (
            // Custom Remove.bg logo with two parts
            <div className="relative w-20 h-16">
              <Image
                src="/images/ai-marketplace/removebg-logo-b.svg"
                alt="Remove.bg logo part B"
                width={80}
                height={40}
                className="absolute top-0"
              />
              <Image
                src="/images/ai-marketplace/removebg-logo-c.svg"
                alt="Remove.bg logo part C"
                width={80}
                height={29}
                className="absolute bottom-0"
              />
            </div>
          ) : (
            <Image
              src={tool.logo}
              alt={`${tool.name} logo`}
              width={tool.id === '1' ? 120 : 80}
              height={tool.id === '1' ? 50 : 70}
              className="object-contain"
            />
          )}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4">
        <div className="space-y-3">
          <div className="space-y-1">
            <h3 className="font-bold text-sm text-black">{tool.name}</h3>
            <p className="text-xs text-[#676767] leading-relaxed">{tool.description}</p>
          </div>

          <div className="flex items-baseline gap-1">
            <span className="font-bold text-base text-[#1A1A1A]">{tool.pricing}</span>
            {tool.period && (
              <span className="text-[10px] text-[#676767]">{tool.period}</span>
            )}
          </div>
        </div>

        <button className="w-full border border-[#D3D3D3] text-[#1A1A1A] font-bold text-xs px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
          Add
        </button>
      </div>
    </div>
  );
}

export default function AIMarketplace() {
  const router = useRouter();
  
  return (
    <div className="bg-white border border-[#EDEDED] rounded-3xl p-4 lg:p-6 space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg lg:text-xl font-bold text-[#1A1A1A]">AI Marketplace</h2>
        <button 
          onClick={() => router.push('/ai-marketplace')}
          className="text-sm text-[#676767] hover:text-[#1A1A1A] transition-colors"
        >
          View All
        </button>
      </div>

      {/* AI Tools Grid - Responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {aiTools.map((tool) => (
          <AIToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  );
}
