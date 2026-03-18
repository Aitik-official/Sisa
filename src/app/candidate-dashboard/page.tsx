"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef, useCallback } from "react";

import Footer from "../../components/common/Footer";
import ProfileCompletionDrawer from "@/components/profile/ProfileCompletionDrawer";
import PageContainer from "@/components/layout/PageContainer";
import { PageHeader, Card, SectionHeader, StatCard, PrimaryButton, SecondaryButton, OutlineButton, IconButton, Badge } from "@/components/ui";
import {
  API_BASE_URL,
  fetchProfileCompleteness,
  ProfileCompletenessResponse,
} from "@/lib/profile-completion";
import {
  dummyDashboardData,
  dummyDashboardJobs,
  dummyRecommendedCourses,
  dummyProfileCompleteness,
  dummyCvAnalysis,
} from "@/lib/dummy-data";

interface DashboardData {
  profile: {
    fullName: string;
    email: string;
    profilePhotoUrl: string | null;
    profileCompleteness: number;
  };
  stats: {
    totalApplications: number;
    activeApplications: number;
    interviews: number;
    savedJobs: number;
    profileCompleteness: number;
    cvScore: number;
    marketFit: number;
  };
  applicationStatus: Array<{
    label: string;
    value: number;
    color: string;
  }>;
  notifications: Array<{
    id: string;
    text: string;
    time: string;
    type: string;
  }>;
  recentApplications: Array<{
    id: string;
    jobTitle: string;
    company: string;
    status: string;
    appliedAt: string;
    matchScore: number | null;
  }>;
  topSkills: Array<{
    name: string;
    proficiency: string;
  }>;
  savedJobs: Array<{
    id: string;
    title: string;
    company: string;
    location: string | null;
    savedAt: string;
  }>;
}

export default function CandidateDashboardPage() {
  const router = useRouter();
  const [candidateId, setCandidateId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);
  const [isRotating, setIsRotating] = useState(false);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [notifications, setNotifications] = useState<Array<{
    id: string;
    text: string;
    time: string;
    type: string;
  }>>([]);
  const [jobs, setJobs] = useState<Array<{
    id: string;
    title: string;
    company: string;
    location: string | null;
    salaryMin?: number | null;
    salaryMax?: number | null;
    salaryCurrency?: string | null;
    employmentType?: string;
    workMode?: string;
    postedAt: string;
    matchScore?: number | null;
  }>>([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [recommendedCourses, setRecommendedCourses] = useState<Array<{
    id: string;
    title: string;
    provider: string;
    duration: string;
    level: string;
    rating?: number;
    imageUrl?: string;
  }>>([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  
  // Dynamic Hiring Signals State
  const [hiringSignals, setHiringSignals] = useState({
    roles: ["Frontend Developer", "React Engineer", "UI Engineer"],
    locations: ["Remote", "Bangalore", "Berlin"],
    skills: ["React Hooks", "System Design", "AWS Basics"],
    marketFit: 78,
    bgColor: "#333333",
  });
  const [showHiringSignals, setShowHiringSignals] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [cvAnalysis, setCvAnalysis] = useState<{
    cv_score: number;
    skills_level: string;
    experience_level: string;
    education_level: string;
  } | null>(null);
  const [profileCompleteness, setProfileCompleteness] = useState<{
    percentage: number;
    completedSections: string[];
    missingSections: string[];
  }>({
    percentage: 0,
    completedSections: [],
    missingSections: [],
  });
  const [profileCompletionDetails, setProfileCompletionDetails] =
    useState<ProfileCompletenessResponse | null>(null);
  const [isProfileDrawerOpen, setIsProfileDrawerOpen] = useState(false);

  // Fetch CV Analysis
  useEffect(() => {
    setCandidateId(sessionStorage.getItem("candidateId"));
  }, []);

  useEffect(() => {
    const fetchCvAnalysis = async () => {
      if (!candidateId) return;

      try {
        const response = await fetch(`${API_BASE_URL}/cv-analysis/${candidateId}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (response.ok) {
          const result = await response.json();
          if (result.success && result.data) {
            setCvAnalysis(result.data);
            setDashboardData(prev => {
              if (prev) {
                return { ...prev, stats: { ...prev.stats, cvScore: result.data.cv_score } };
              }
              return prev;
            });
          } else {
            setCvAnalysis(dummyCvAnalysis);
          }
        } else {
          setCvAnalysis(dummyCvAnalysis);
        }
      } catch (error) {
        console.error("Error fetching CV analysis:", error);
        setCvAnalysis(dummyCvAnalysis);
      }
    };

    fetchCvAnalysis();
  }, [candidateId]);

  const refreshProfileCompleteness = useCallback(
    async (id?: string) => {
      const resolvedCandidateId = id || candidateId || sessionStorage.getItem("candidateId");
      if (!resolvedCandidateId) return null;

      try {
        const details = await fetchProfileCompleteness(resolvedCandidateId);
        setProfileCompletionDetails(details);
        setProfileCompleteness({
          percentage: details.percentage,
          completedSections: details.completedSections,
          missingSections: details.missingSections,
        });
        return details;
      } catch (error) {
        console.error("Error fetching profile completeness:", error);
        setProfileCompletionDetails(dummyProfileCompleteness);
        setProfileCompleteness({
          percentage: dummyProfileCompleteness.percentage,
          completedSections: dummyProfileCompleteness.completedSections,
          missingSections: dummyProfileCompleteness.missingSections,
        });
        return dummyProfileCompleteness;
      }
    },
    [candidateId]
  );

  useEffect(() => {
    if (!candidateId) return;
    void refreshProfileCompleteness(candidateId);
  }, [candidateId, refreshProfileCompleteness]);

  useEffect(() => {
    if (!candidateId || !profileCompletionDetails) return;

    if (profileCompletionDetails.percentage >= 100) {
      setIsProfileDrawerOpen(false);
      return;
    }

    const dismissKey = `profileDrawerDismissed_${candidateId}`;
    const currentSignature = profileCompletionDetails.sections
      .filter((section) => !section.isComplete)
      .map((section) => `${section.key}:${section.missingFields.join(",")}`)
      .join("|");

    const dismissedSignature = localStorage.getItem(dismissKey);
    if (dismissedSignature !== currentSignature) {
      setIsProfileDrawerOpen(true);
    }
  }, [candidateId, profileCompletionDetails]);

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      const candidateId = sessionStorage.getItem("candidateId");
      if (!candidateId) {
        setDashboardData(dummyDashboardData);
        setNotifications(dummyDashboardData.notifications);
        setProfileCompleteness({
          percentage: dummyProfileCompleteness.percentage,
          completedSections: dummyProfileCompleteness.completedSections,
          missingSections: dummyProfileCompleteness.missingSections,
        });
        setProfileCompletionDetails(dummyProfileCompleteness);
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_BASE_URL}/cv/dashboard/${candidateId}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (response.ok) {
          const result = await response.json();
          if (result.success && result.data) {
            setDashboardData(result.data);
            if (result.data.notifications && result.data.notifications.length > 0) {
              setNotifications(result.data.notifications);
            }
          } else {
            setDashboardData(dummyDashboardData);
            setNotifications(dummyDashboardData.notifications);
          }
        } else {
          setDashboardData(dummyDashboardData);
          setNotifications(dummyDashboardData.notifications);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setDashboardData(dummyDashboardData);
        setNotifications(dummyDashboardData.notifications);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
    fetchApplicationStatus();
  }, []);

  // Fetch application status counts
  const fetchApplicationStatus = async () => {
    const candidateId = sessionStorage.getItem("candidateId");
    if (!candidateId) return;

    try {
      const response = await fetch(`${API_BASE_URL}/applications/${candidateId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success && result.data) {
          const applications = result.data;
          
          // Count applications by status
          const statusCounts: { [key: string]: number } = {
            'Submitted': 0,
            'Under Review': 0,
            'Shortlisted': 0,
            'Assessment': 0,
            'Interview': 0,
            'Final Decision': 0,
            'Selected': 0,
            'Rejected': 0,
          };

          applications.forEach((app: any) => {
            const status = app.status;
            if (statusCounts.hasOwnProperty(status)) {
              statusCounts[status]++;
            }
          });

          // Map statuses to our display labels
          // "Submitted" maps to "Applied"
          const appliedCount = statusCounts['Submitted'] || 0;

          setApplicationStatus([
            { label: "Applied", value: appliedCount, color: "#FACC15" },
            { label: "Under Review", value: statusCounts['Under Review'] || 0, color: "#3B82F6" },
            { label: "Shortlisted", value: statusCounts['Shortlisted'] || 0, color: "#EC4899" },
            { label: "Assessment", value: statusCounts['Assessment'] || 0, color: "#8B5CF6" },
            { label: "Interview", value: statusCounts['Interview'] || 0, color: "#10B981" },
            { label: "Final Decision", value: statusCounts['Final Decision'] || 0, color: "#F59E0B" },
            { label: "Selected", value: statusCounts['Selected'] || 0, color: "#059669" },
            { label: "Rejected", value: statusCounts['Rejected'] || 0, color: "#EF4444" },
          ]);
        } else {
          setApplicationStatus(dummyDashboardData.applicationStatus.map((s) => ({ ...s })));
        }
      } else {
        setApplicationStatus(dummyDashboardData.applicationStatus.map((s) => ({ ...s })));
      }
    } catch (error) {
      console.error('Error fetching application status:', error);
      setApplicationStatus(dummyDashboardData.applicationStatus.map((s) => ({ ...s })));
    }
  };

  // Handle profile photo upload
  const handlePhotoUpload = async (file: File) => {
    const candidateId = sessionStorage.getItem("candidateId");
    if (!candidateId) {
      console.error("No candidate ID found");
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (2MB max)
    if (file.size > 2 * 1024 * 1024) {
      alert('File size must be less than 2MB');
      return;
    }

    setIsUploadingPhoto(true);

    try {
      const formData = new FormData();
      formData.append('photo', file);

      const response = await fetch(`${API_BASE_URL}/profile/photo/${candidateId}`, {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success && result.data?.profilePhotoUrl) {
          // Refresh dashboard data to show new photo
          const dashboardResponse = await fetch(`${API_BASE_URL}/cv/dashboard/${candidateId}`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          });

          if (dashboardResponse.ok) {
            const dashboardResult = await dashboardResponse.json();
            if (dashboardResult.success && dashboardResult.data) {
              setDashboardData(dashboardResult.data);
            }
          }
        }
      } else {
        const errorData = await response.json().catch(() => ({}));
        alert(errorData.message || 'Failed to upload profile photo');
      }
    } catch (error) {
      console.error("Error uploading profile photo:", error);
      alert('Failed to upload profile photo. Please try again.');
    } finally {
      setIsUploadingPhoto(false);
    }
  };

  // Fetch jobs and seed if needed (graceful fallback when backend is unreachable)
  useEffect(() => {
    const fetchJobs = async () => {
      setJobsLoading(true);
      let response: Response | null = null;
      try {
        response = await fetch(`${API_BASE_URL}/jobs?limit=5`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
      } catch {
        console.warn('Network error fetching jobs (using sample data). Ensure backend is running on', API_BASE_URL, 'if you need live data.');
        setJobs(dummyDashboardJobs);
        setJobsLoading(false);
        return;
      }

      if (!response) {
        setJobs(dummyDashboardJobs);
        setJobsLoading(false);
        return;
      }

      try {
        if (response.ok) {
          const result = await response.json();
          console.log("Jobs API response data:", result);
          
          if (result.success && result.data) {
            // Handle both response formats: { data: { jobs: [...] } } or { data: { jobs: [...], count: ... } }
            const jobsArray = result.data.jobs || [];
            
            if (jobsArray.length > 0) {
              // Format jobs to match expected structure
              const formattedJobs = jobsArray.map((job: any) => ({
                id: job.id,
                title: job.title,
                company: job.company?.name || job.company || 'Unknown Company',
                location: job.location,
                salaryMin: job.salaryMin,
                salaryMax: job.salaryMax,
                salaryCurrency: job.salaryCurrency,
                employmentType: job.employmentType,
                workMode: job.workMode,
                postedAt: job.postedAt,
                matchScore: job.matchScore || null,
              }));
              
              console.log("Setting jobs:", formattedJobs);
              setJobs(formattedJobs);
              } else {
                // No jobs in response: try seed, then fallback to dummy data
                try {
                  const seedResponse = await fetch(`${API_BASE_URL}/jobs/seed`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                  });
                  if (seedResponse.ok) {
                    const retryResponse = await fetch(`${API_BASE_URL}/jobs?limit=5`);
                    if (retryResponse.ok) {
                      const retryResult = await retryResponse.json();
                      if (retryResult.success && retryResult.data?.jobs?.length) {
                        const formattedJobs = retryResult.data.jobs.map((job: any) => ({
                          id: job.id,
                          title: job.title,
                          company: job.company?.name || job.company || 'Unknown Company',
                          location: job.location,
                          salaryMin: job.salaryMin,
                          salaryMax: job.salaryMax,
                          salaryCurrency: job.salaryCurrency,
                          employmentType: job.employmentType,
                          workMode: job.workMode,
                          postedAt: job.postedAt,
                          matchScore: job.matchScore || null,
                        }));
                        setJobs(formattedJobs);
                        return;
                      }
                    }
                  }
                } catch (_) {}
                setJobs(dummyDashboardJobs);
              }
          } else {
            console.warn("No jobs in response:", result);
            setJobs([]);
          }
        } else {
          setJobs(dummyDashboardJobs);
        }
      } catch (parseError) {
        console.warn("Error processing jobs response (using sample data):", parseError);
        setJobs(dummyDashboardJobs);
      } finally {
        setJobsLoading(false);
      }
    };

    fetchJobs().catch(() => {
      setJobs(dummyDashboardJobs);
      setJobsLoading(false);
    });
  }, []);

  // Fetch recommended courses
  useEffect(() => {
    const fetchRecommendedCourses = async () => {
      setCoursesLoading(true);
      try {
        // For now, use mock data. Later, replace with actual API call
        // const response = await fetch(`${API_BASE_URL}/courses/recommended?candidateId=${candidateId}`);
        
        // Use dummy data (replace with API when available)
        setTimeout(() => {
          setRecommendedCourses(dummyRecommendedCourses);
          setCoursesLoading(false);
        }, 300);
      } catch (error) {
        console.error("Error fetching recommended courses:", error);
        setCoursesLoading(false);
      }
    };

    fetchRecommendedCourses();
  }, []);

  // Dynamic Hiring Signals and Courses - Alternate every 5 seconds with slide animation
  useEffect(() => {
    // Data sets for rotation
    const rolesSets = [
      ["Frontend Developer", "React Engineer", "UI Engineer"],
      ["Full Stack Developer", "Node.js Developer", "Vue.js Engineer"],
      ["Backend Engineer", "Python Developer", "DevOps Engineer"],
      ["Mobile Developer", "iOS Developer", "Android Developer"],
      ["Data Scientist", "ML Engineer", "AI Specialist"],
      ["Product Manager", "Technical Lead", "Architecture Engineer"],
    ];

    const locationsSets = [
      ["Remote", "Bangalore", "Berlin"],
      ["San Francisco", "New York", "London"],
      ["Toronto", "Sydney", "Singapore"],
      ["Dubai", "Mumbai", "Tokyo"],
      ["Amsterdam", "Paris", "Stockholm"],
      ["Austin", "Seattle", "Boston"],
    ];

    const skillsSets = [
      ["React Hooks", "System Design", "AWS Basics"],
      ["TypeScript", "GraphQL", "Docker"],
      ["Kubernetes", "Microservices", "CI/CD"],
      ["Machine Learning", "Data Analytics", "Python"],
      ["Agile", "Scrum", "Product Management"],
      ["Cloud Architecture", "Security", "Performance"],
    ];

    const marketFitValues = [78, 82, 85, 79, 88, 75, 83, 87, 80, 86];

    const bgColors = [
      "#333333", // Dark gray
      "#1E3A5F", // Dark blue
      "#2D1B3D", // Dark purple
      "#1A2E1A", // Dark green
      "#3D1F1F", // Dark red
      "#2D2D1A", // Dark yellow-green
      "#1F3D3D", // Dark teal
      "#3D2D1F", // Dark brown
      "#2D1F3D", // Dark indigo
      "#1F2D3D", // Dark navy
    ];

    let toggleInterval: NodeJS.Timeout;
    let dataUpdateInterval: NodeJS.Timeout;

    // Toggle between Hiring Signals and Courses every 5 seconds
    toggleInterval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setShowHiringSignals((prev) => !prev);
        setIsAnimating(false);
      }, 300); // Half of animation duration
    }, 5000); // Switch every 5 seconds

    // Update data and background color every second
    dataUpdateInterval = setInterval(() => {
      const rolesIndex = Math.floor(Math.random() * rolesSets.length);
      const locationsIndex = Math.floor(Math.random() * locationsSets.length);
      const skillsIndex = Math.floor(Math.random() * skillsSets.length);
      const marketFitIndex = Math.floor(Math.random() * marketFitValues.length);
      const bgColorIndex = Math.floor(Math.random() * bgColors.length);

      setHiringSignals({
        roles: rolesSets[rolesIndex],
        locations: locationsSets[locationsIndex],
        skills: skillsSets[skillsIndex],
        marketFit: marketFitValues[marketFitIndex],
        bgColor: bgColors[bgColorIndex],
      });
    }, 1000); // Change data every second

    return () => {
      clearInterval(toggleInterval);
      clearInterval(dataUpdateInterval);
    };
  }, [showHiringSignals]);

  // Rotate notifications only if there are notifications
  useEffect(() => {
    if (notifications.length === 0) return;

    const interval = setInterval(() => {
      setIsRotating(true);
      setTimeout(() => {
        setNotifications((prev) => {
          if (prev.length === 0) return prev;
          const next = [...prev];
          const first = next.shift();
          if (first) next.push(first);
          return next;
        });
        setIsRotating(false);
      }, 500);
    }, 5000);
    return () => clearInterval(interval);
  }, [notifications.length]);

  // Application status state
  const [applicationStatus, setApplicationStatus] = useState([
    { label: "Applied", value: 0, color: "#FACC15" },
    { label: "Under Review", value: 0, color: "#3B82F6" },
    { label: "Shortlisted", value: 0, color: "#EC4899" },
    { label: "Assessment", value: 0, color: "#8B5CF6" },
    { label: "Interview", value: 0, color: "#10B981" },
    { label: "Final Decision", value: 0, color: "#F59E0B" },
    { label: "Selected", value: 0, color: "#059669" },
    { label: "Rejected", value: 0, color: "#EF4444" },
  ]);

  const totalApplications = applicationStatus.reduce((sum, item) => sum + item.value, 0);

  const applicationSegments = (() => {
    const segments: {
      label: string;
      value: number;
      color: string;
      dashArray: string;
      offset: number;
    }[] = [];
    
    // If no applications, return empty segments array to avoid division by zero
    if (totalApplications === 0) {
      return segments;
    }
    
    const gapSize = 0.8; // White gap size between segments - increased for better visibility
    const totalGaps = applicationStatus.length * gapSize; // Include gap after last segment (wrap-around)
    const availablePercentage = 100 - totalGaps;
    let accum = 0;

    applicationStatus.forEach((item, index) => {
      const basePercentage = (item.value / totalApplications) * 100;
      const adjustedPercentage = (basePercentage / 100) * availablePercentage;

      segments.push({
        ...item,
        dashArray: `${adjustedPercentage} ${100 - adjustedPercentage}`,
        offset: -accum,
      });

      accum += adjustedPercentage + gapSize; // Always add gap after each segment
    });

    return segments;
  })();

  // Create white gap segments for separation (including wrap-around gap between last and first)
  const whiteGaps = (() => {
    const gaps: { dashArray: string; offset: number }[] = [];
    
    // If no applications, return empty gaps array to avoid division by zero
    if (totalApplications === 0) {
      return gaps;
    }
    
    const gapSize = 0.8; // Match the gap size used in segments - increased for better visibility
    const totalGaps = applicationStatus.length * gapSize; // Include wrap-around gap
    const availablePercentage = 100 - totalGaps;
    let accum = 0;

    // Calculate all segment end positions first (matching applicationSegments calculation)
    const segmentEnds: number[] = [];
    applicationStatus.forEach((item) => {
      const basePercentage = (item.value / totalApplications) * 100;
      const adjustedPercentage = (basePercentage / 100) * availablePercentage;
      accum += adjustedPercentage;
      segmentEnds.push(accum);
      accum += gapSize; // Add gap after segment
    });

    // Create gaps after each segment
    segmentEnds.forEach((segmentEnd, index) => {
      if (index < segmentEnds.length - 1) {
        // Regular gaps between segments - positioned right after each segment ends
        gaps.push({
          dashArray: `${gapSize} ${100 - gapSize}`,
          offset: -segmentEnd,
        });
      } else {
        // Last gap (wrap-around between yellow and green) - must be visible at 12 o'clock
        // Yellow (last segment) ends at segmentEnd
        // Green (first segment) starts at offset 0 (12 o'clock after -90° rotation)
        // Gap should be positioned to end exactly at 0, so it appears between yellow's end and green's start
        // Using offset = -(100 - gapSize) positions the gap to end at 0
        const wrapAroundOffset = -(100 - gapSize);

        gaps.push({
          dashArray: `${gapSize} ${100 - gapSize}`,
          offset: wrapAroundOffset,
        });
      }
    });

    return gaps;
  })();

  const openProfileDrawer = () => {
    setIsProfileDrawerOpen(true);
  };

  const dismissProfileDrawer = () => {
    if (candidateId && profileCompletionDetails) {
      const dismissKey = `profileDrawerDismissed_${candidateId}`;
      const signature = profileCompletionDetails.sections
        .filter((section) => !section.isComplete)
        .map((section) => `${section.key}:${section.missingFields.join(",")}`)
        .join("|");
      localStorage.setItem(dismissKey, signature);
    }

    setIsProfileDrawerOpen(false);
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "linear-gradient(135deg, #e0f2fe 0%, #ecf7fd 12%, #fafbfb 30%, #fdf6f0 55%, #fef5ed 85%, #fef5ed 100%)" }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "16px", color: "#6B7280" }}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #e0f2fe 0%, #ecf7fd 12%, #fafbfb 30%, #fdf6f0 55%, #fef5ed 85%, #fef5ed 100%)" }}>
      <style dangerouslySetInnerHTML={{
        __html: `
          .scrollbar-hide::-webkit-scrollbar { display: none; }
          .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        `
      }} />
      {/* Header */}


      {/* Overlay - closes sidebar when clicked outside */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-transparent transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
          style={{
            zIndex: 9998,
          }}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full w-64 backdrop-blur-xl bg-white/90 shadow-2xl transition-transform duration-300 ease-in-out ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        onClick={(e) => e.stopPropagation()}
        style={{
          fontFamily: "Inter, sans-serif",
          zIndex: 9999,
          borderRight: "1px solid rgba(255, 255, 255, 0.2)",
        }}
      >
        <div className="flex flex-col h-full pt-8">
          {/* Navigation Items */}
          <div className="flex flex-col px-4 space-y-2">
            {/* Dashboard - Active */}
            <div
              className="flex items-center gap-3 px-3 py-2.5 cursor-pointer relative"
              style={{
                backgroundColor: "#F0F9FF",
              }}
            >
              <div
                className="absolute left-0 top-0 bottom-0 w-1"
                style={{
                  backgroundColor: "#0EA5E9",
                }}
              ></div>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "#0EA5E9" }}
              >
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
              </svg>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "#0EA5E9",
                }}
              >
                Dashboard
              </span>
            </div>

            {/* Jobs */}
            <div
              className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-gray-50"
              onClick={() => router.push("/explore-jobs")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "#6B7280" }}
              >
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
              </svg>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#6B7280",
                }}
              >
                Jobs
              </span>
            </div>

            {/* Applications */}
            <div
              className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-gray-50"
              onClick={() => router.push("/applications")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "#6B7280" }}
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#6B7280",
                }}
              >
                Applications
              </span>
            </div>

            {/* Edit CV */}
            <div
              className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-gray-50"
              onClick={() => router.push("/uploadcv")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "#6B7280" }}
              >
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#6B7280",
                }}
              >
                Edit CV
              </span>
            </div>

            {/* Recommended Courses */}
            <div
              className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-gray-50"
              onClick={() => router.push("/courses")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "#6B7280" }}
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
              </svg>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#6B7280",
                }}
              >
                Recommended Courses
              </span>
            </div>

            {/* Profile */}
            <div
              className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-gray-50"
              onClick={() => router.push("/personal-details")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "#6B7280" }}
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#6B7280",
                }}
              >
                Profile
              </span>
            </div>

            {/* Settings */}
            <div
              className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-gray-50"
              onClick={() => router.push("/settings")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "#6B7280" }}
              >
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M12 1v6m0 6v6m9-9h-6m-6 0H3m15.364 6.364l-4.243-4.243m-4.242 0l-4.243 4.243m8.485 0l-4.243-4.243m-4.242 0l-4.243 4.243"></path>
              </svg>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#6B7280",
                }}
              >
                Settings
              </span>
            </div>
          </div>

          {/* Bottom Section - Help & Support and Logout */}
          <div className="mt-auto mb-8 flex flex-col px-4 space-y-2" style={{ paddingTop: "32px" }}>
            {/* Help & Support */}
            <div
              className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-gray-50"
              onClick={() => router.push("/help")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "#6B7280" }}
              >
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="4"></circle>
                <line x1="12" y1="2" x2="12" y2="6"></line>
                <line x1="12" y1="18" x2="12" y2="22"></line>
                <line x1="2" y1="12" x2="6" y2="12"></line>
                <line x1="18" y1="12" x2="22" y2="12"></line>
              </svg>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#6B7280",
                }}
              >
                Help & Support
              </span>
            </div>

            {/* Logout */}
            <div
              className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-gray-50"
              onClick={() => router.push("/logout")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "#6B7280" }}
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#6B7280",
                }}
              >
                Logout
              </span>
            </div>
          </div>
        </div>
      </div>


      {/* Main Content - Design system: PageContainer + PageHeader */}
      <PageContainer>
        <PageHeader
          title={`Welcome ${dashboardData?.profile?.fullName?.split(' ')[0] || 'User'} 👋`}
          subtitle="Here's your career dashboard"
          actions={
            <>
              {[
                { title: "Explore Jobs", route: "/explore-jobs", icon: "jobs" },
                { title: "AI CV Editor", route: "/uploadcv", icon: "cv" },
                { title: "Application Management", route: "/applications", icon: "apps" },
                { title: "Skill Enhancement", route: "/skills", icon: "skills" },
              ].map((item) => (
                <IconButton
                  key={item.title}
                  title={item.title}
                  onClick={() => router.push(item.route)}
                >
                  {item.icon === "jobs" && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                  )}
                  {item.icon === "cv" && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                  )}
                  {item.icon === "apps" && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                  )}
                  {item.icon === "skills" && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/></svg>
                  )}
                </IconButton>
              ))}
            </>
          }
        />

        {profileCompleteness.percentage < 100 && (
          <div className="mb-6 flex items-center justify-between rounded-2xl border border-[#BAE6FD] bg-white/90 px-5 py-4 shadow-sm" style={{ boxShadow: 'var(--shadow-card)' }}>
            <div>
              <p className="text-sm font-semibold text-gray-900">Your profile is {profileCompleteness.percentage}% complete</p>
              <p className="mt-1 text-sm text-gray-500">Finish the remaining sections with the AI assistant.</p>
            </div>
            <PrimaryButton onClick={openProfileDrawer}>Complete Profile</PrimaryButton>
          </div>
        )}

        {/* Dashboard Grid - 12 columns */}
        <div className="grid grid-cols-12 gap-5">
          {/* Widget 1: Profile Card - col-span-4 */}
          <Card className="col-span-4 flex flex-col gap-4 min-h-[180px]">
            <div className="flex items-center gap-4">
              <div
                className="relative h-14 w-14 shrink-0 rounded-full bg-gray-100 overflow-hidden cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={(e) => { const f = e.target.files?.[0]; if (f) handlePhotoUpload(f); }} className="hidden" />
                {dashboardData?.profile?.profilePhotoUrl ? (() => {
                  const photoUrl = dashboardData.profile.profilePhotoUrl;
                  if (!photoUrl?.trim()) return null;
                  const imageSrc = photoUrl.startsWith('data:') || photoUrl.startsWith('http') ? photoUrl : `${API_BASE_URL.replace('/api', '')}${photoUrl.startsWith('/') ? photoUrl : '/' + photoUrl}`;
                  return <Image src={imageSrc} alt="Profile" fill className="object-cover" unoptimized onError={(e) => { e.currentTarget.style.display = 'none'; }} />;
                })() : (
                  <div className="h-full w-full flex items-center justify-center"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>
                )}
                {isUploadingPhoto && <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-full"><div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div></div>}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-gray-900 truncate" style={{ fontFamily: "Inter, sans-serif" }}>{dashboardData?.profile?.fullName || 'User'}</h3>
                <p className="text-xs text-gray-500 truncate" style={{ fontFamily: "Inter, sans-serif" }}>Job Seeker</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Profile strength</span>
              <span className="font-medium text-gray-900">{profileCompleteness.percentage}%</span>
            </div>
            <OutlineButton className="w-full" onClick={() => router.push("/profile")}>Update Profile</OutlineButton>
          </Card>

          {/* Widget 3: Job Listings - col-span-8 row-span-2 */}
          <Card className="col-span-8 row-span-2 flex flex-col">
            <SectionHeader title="Top job matches" />
            <div className="flex flex-col gap-3 overflow-y-auto flex-1 min-h-0">
              {jobsLoading ? (
                <div className="flex items-center justify-center py-12 text-sm text-gray-500">Loading jobs...</div>
              ) : (jobs || []).slice(0, 4).map((job) => {
                const formatSalary = () => {
                  if ((!job.salaryMin || job.salaryMin === 0) && (!job.salaryMax || job.salaryMax === 0)) return null;
                  const cur = job.salaryCurrency || 'USD';
                  const min = job.salaryMin && job.salaryMin > 0 ? Math.round(job.salaryMin / 1000) + 'k' : '';
                  const max = job.salaryMax && job.salaryMax > 0 ? Math.round(job.salaryMax / 1000) + 'k' : '';
                  return min && max ? `${cur} ${min}-${max}` : `${cur} ${min || max}`;
                };
                const matchScore = job.matchScore ?? Math.floor(Math.random() * 21) + 75;
                return (
                  <div key={job.id} className="flex items-center gap-4 rounded-xl border border-gray-100 p-4 hover:shadow-md transition-all cursor-pointer" onClick={() => router.push("/explore-jobs")}>
                    <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900 truncate">{job.title}</h3>
                      <p className="text-sm text-gray-500 truncate">{job.company}</p>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        {job.location && <span className="text-xs text-gray-500">{job.location}</span>}
                        {formatSalary() && <span className="text-xs text-emerald-600 font-medium">{formatSalary()}/yr</span>}
                      </div>
                    </div>
                    <div className="shrink-0 flex items-center gap-2">
                      <Badge variant="primary">{matchScore}%</Badge>
                      <PrimaryButton size="sm" onClick={(e) => { e.stopPropagation(); router.push("/explore-jobs"); }}>Apply</PrimaryButton>
                    </div>
                  </div>
                );
              })}
            </div>
            {(jobs?.length ?? 0) > 0 && <button type="button" className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-700" onClick={() => router.push("/explore-jobs")}>View all jobs →</button>}
            {!jobsLoading && (!jobs || jobs.length === 0) && <div className="py-8 text-center text-sm text-gray-500">No jobs available</div>}
          </Card>

          <Card className="col-span-4" onClick={() => router.push("/applications")}>
            <SectionHeader title="Application status" />
            <div className="grid grid-cols-2 gap-3">
              <StatCard label="Applications sent" value={totalApplications} />
              <StatCard label="Interviews scheduled" value={applicationStatus.find(s => s.label === 'Interview')?.value ?? 0} />
              <StatCard label="Offers received" value={(applicationStatus.find(s => s.label === 'Selected')?.value ?? 0) + (applicationStatus.find(s => s.label === 'Final Decision')?.value ?? 0)} />
              <StatCard label="Rejected" value={applicationStatus.find(s => s.label === 'Rejected')?.value ?? 0} />
            </div>
          </Card>

          {/* Widget 4: Recommended Courses - col-span-12 */}
          <Card className="col-span-12">
            <SectionHeader title="Recommended courses" />
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-1 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {coursesLoading ? (
                <div className="flex items-center justify-center py-8 w-full text-sm text-gray-500">Loading courses...</div>
              ) : (recommendedCourses || []).map((course) => (
                <div
                  key={course.id}
                  className="shrink-0 w-64 rounded-xl border border-gray-100 p-4 hover:shadow-md transition-all cursor-pointer flex flex-col gap-2"
                  onClick={() => router.push(`/courses/${course.id}`)}
                >
                  <h3 className="font-medium text-gray-900 line-clamp-2 text-sm">{course.title}</h3>
                  <p className="text-xs text-gray-500">{course.provider}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>{course.duration}</span>
                    {course.rating != null && <span className="flex items-center gap-0.5">★ {course.rating}</span>}
                  </div>
                  <SecondaryButton size="sm" className="mt-auto w-fit" onClick={(e) => { e.stopPropagation(); router.push(`/courses/${course.id}`); }}>Enroll</SecondaryButton>
                </div>
              ))}
            </div>
            {!coursesLoading && (!recommendedCourses || recommendedCourses.length === 0) && <div className="py-6 text-center text-sm text-gray-500">No courses available</div>}
          </Card>
        </div>
      </PageContainer>


      <Footer />

      {candidateId && profileCompletionDetails ? (
        <ProfileCompletionDrawer
          candidateId={candidateId}
          isOpen={isProfileDrawerOpen}
          initialCompleteness={profileCompletionDetails}
          onClose={dismissProfileDrawer}
          onCompletionUpdated={(details) => {
            setProfileCompletionDetails(details);
            setProfileCompleteness({
              percentage: details.percentage,
              completedSections: details.completedSections,
              missingSections: details.missingSections,
            });
          }}
        />
      ) : null}
    </div>
  );
}
