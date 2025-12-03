"use client";

import TopBar from "../layout/TopBar";
import UserProfile from "./UserProfile";
import TodoList from "./TodoList";
import Schedule from "./Schedule";
import JobForYou from "./JobForYou";
import SkillsHub from "./SkillsHub";
import ChallengeHub from "./ChallengeHub";
import AIMarketplace from "./AIMarketplace";
import CalendarWidget from "./CalendarWidget";

export default function Dashboard() {
  return (
    <div className="flex-1 w-full bg-white rounded-tl-[24px] overflow-hidden min-h-screen">
        {/* Top Bar */}
        <TopBar title="Dashboard" />

        {/* Content Grid - Responsive layout */}
        <div className="w-full px-4 lg:px-6 py-4 lg:py-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Column - Main Content */}
            <div className="flex-1 space-y-6">
              {/* Schedule - Full width at top */}
              <Schedule />

              {/* Job For You - Full width */}
              <JobForYou />

              {/* Middle Row - Skills Hub and Challenge Hub - Stack on mobile */}
              <div className="flex flex-col md:flex-row gap-6">
                {/* Skills Hub - Full width on mobile, fixed width on desktop */}
                <div className="w-full md:w-[300px] md:flex-shrink-0">
                  <SkillsHub />
                </div>

                {/* Challenge Hub - Full width on mobile, flexible on desktop */}
                <div className="w-full md:flex-1">
                  <ChallengeHub />
                </div>
              </div>

              {/* AI Marketplace - Full width at bottom */}
              <AIMarketplace />
            </div>

            {/* Right Column - User Profile Sidebar - Hidden on mobile, shown on desktop */}
            <div className="hidden xl:block w-[360px] flex-shrink-0">
              <div className="bg-white border border-[#EDEDED] rounded-[24px] p-6 space-y-6">
                {/* User Profile */}
                <UserProfile />
                
                {/* Calendar Widget */}
                <CalendarWidget />
                
                {/* Todo List */}
                <TodoList />
              </div>
            </div>

            {/* Mobile Profile Section - Shown only on mobile */}
            <div className="xl:hidden space-y-6">
              <div className="bg-white border border-[#EDEDED] rounded-[24px] p-4 lg:p-6">
                <UserProfile />
              </div>
              <div className="bg-white border border-[#EDEDED] rounded-[24px] p-4 lg:p-6">
                <CalendarWidget />
              </div>
              <div className="bg-white border border-[#EDEDED] rounded-[24px] p-4 lg:p-6">
                <TodoList />
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}