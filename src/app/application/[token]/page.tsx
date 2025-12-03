"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import TopBar from "@/components/layout/TopBar";
import GuestApplicationView from "@/components/application/GuestApplicationView";
import CandidateApplicationView from "@/components/application/CandidateApplicationView";
import EmployerApplicationView from "@/components/application/EmployerApplicationView";
import { useMockAuth } from "@/contexts/MockAuthContext";
import type { ApplicationWithAnalysis } from "@/types";

export default function ApplicationPage() {
  const params = useParams();
  const token = params.token as string;
  const { userId, userRole, isAuthenticated } = useMockAuth();

  const [application, setApplication] = useState<ApplicationWithAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        // Check localStorage for this application's data
        const savedApps = JSON.parse(localStorage.getItem("mockApplications") || "{}");
        let appData = savedApps[token];

        // If no saved data, create default mock data
        if (!appData) {
          appData = {
            id: token,
            token: token,
            jobTitle: "Senior Frontend Developer",
            companyName: "TechCorp Inc.",
            location: "San Francisco, CA",
            jobDescription: "We are looking for an experienced frontend developer to join our team and help build the next generation of our product. You'll work with React, TypeScript, and Next.js to create beautiful, performant user interfaces.\n\nThis is a full-time position with competitive salary and benefits. We offer flexible working hours and the opportunity to work remotely.",
            requirements: "• 5+ years of professional frontend development experience\n• Expert knowledge of React and TypeScript\n• Experience with Next.js and server-side rendering\n• Strong understanding of web performance optimization\n• Excellent communication and collaboration skills\n• Experience with modern CSS frameworks (Tailwind preferred)",
            caseStudyInstructions: "Design and implement a responsive dashboard interface that displays real-time analytics data. The dashboard should include:\n\n1. Multiple chart types (line, bar, pie)\n2. Filterable data tables\n3. Responsive layout for mobile and desktop\n4. Dark/light mode toggle\n\nProvide your solution as a PDF with screenshots, code snippets, and explanations of your design decisions.",
            requiresVideo: true,
            requiresResume: true,
            requiresCaseStudy: true,
            candidateId: undefined,
            status: "unclaimed",
            analysisStatus: "pending",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            submittedAt: undefined,
            files: [],
          };

          // Save default data
          savedApps[token] = appData;
          localStorage.setItem("mockApplications", JSON.stringify(savedApps));
        }

        // Check if this application is claimed by current user
        const claimed = JSON.parse(localStorage.getItem("claimedApplications") || "{}");
        if (isAuthenticated && userRole === "candidate" && claimed[token] === userId) {
          appData.candidateId = userId;
          appData.status = appData.submittedAt ? "submitted" : "draft";
        }

        setApplication(appData);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching application:", error);
        setIsLoading(false);
      }
    };

    fetchApplication();
  }, [token, userId, userRole, isAuthenticated]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white rounded-tl-3xl flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#3D80F8] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#676767] text-sm">Loading application...</p>
        </div>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="min-h-screen bg-white rounded-tl-3xl">
        <TopBar title="Application Not Found" showBack={false} />
        <div className="p-6 sm:p-8">
          <div className="text-center py-12">
            <p className="text-[#676767] text-base">
              This application link is invalid or has expired.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Determine which view to show based on user role and application status
  const renderView = () => {
    // Employer/Admin view - can always review
    if (userRole === "employer" || userRole === "internal") {
      return <EmployerApplicationView application={application} />;
    }

    // Candidate view - if authenticated and claimed this application
    if (isAuthenticated && userRole === "candidate" && application.candidateId === userId) {
      return (
        <CandidateApplicationView
          application={application}
          onUpdate={(updated) => {
            setApplication(updated);
            // Save to localStorage
            const savedApps = JSON.parse(localStorage.getItem("mockApplications") || "{}");
            savedApps[token] = updated;
            localStorage.setItem("mockApplications", JSON.stringify(savedApps));
          }}
        />
      );
    }

    // Guest view - for unclaimed applications or not logged in
    return <GuestApplicationView application={application} token={token} />;
  };

  return (
    <div className="min-h-screen bg-white rounded-tl-3xl">
      {renderView()}
    </div>
  );
}
