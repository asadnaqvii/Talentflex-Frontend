"use client";

import TopBar from '@/components/layout/TopBar';

export default function TeamPage() {

  return (
    <div className="flex-1 bg-white rounded-tl-3xl overflow-hidden" style={{ minHeight: '800px' }}>
      <TopBar title="My Team" />
      <div className="flex-1 flex items-center justify-center p-8" style={{ minHeight: '600px' }}>
        <div className="text-center space-y-6">
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-[#3D80F8]/20 to-[#3D80F8]/10 rounded-full flex items-center justify-center">
            <svg className="w-16 h-16 text-[#3D80F8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Team Features Coming Soon</h2>
            <p className="text-lg text-gray-600 max-w-md mx-auto">
              We're working hard to bring you amazing team collaboration features. Stay tuned for updates!
            </p>
          </div>
          <div className="pt-4">
            <div className="inline-flex items-center gap-2 bg-[#3D80F8]/10 text-[#3D80F8] px-6 py-3 rounded-lg">
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="font-medium">In Development</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}