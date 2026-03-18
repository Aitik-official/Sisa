'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';

import Footer from '../../components/common/Footer';
import SearchView from '../../components/ui/SearchView';
import Button from '../../components/ui/Button';
import Image from 'next/image';
import ApplicationSuccessModal from '../../components/modals/ApplicationSuccessModal';
import PageContainer from '@/components/layout/PageContainer';
import { dummyJobListings } from '@/lib/dummy-data';

const API_BASE_URL = "http://localhost:5000/api";

interface JobListing {
  id: number | string
  title: string
  company: string
  logo: string
  location: string
  salary: string
  type: string
  skills: string[]
  match: string
  timeAgo: string
  isHighlighted?: boolean
  description: string
  responsibilities: string[]
  requiredSkills: string[]
  niceToHaveSkills?: string[]
  companyOverview: string
  experienceLevel: string
  department?: string
  workMode: string
  industry: string
  visaAvailability: string
  applicantCount: string
  postedDate: string
  strengths?: string[]
  gaps?: string[]
}

const DashboardPage = () => {
  const router = useRouter()
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null)
  const [jobListings, setJobListings] = useState<JobListing[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'detail'>('grid')
  const [isScreeningModalOpen, setIsScreeningModalOpen] = useState(false)
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)
  const [appliedJobIds, setAppliedJobIds] = useState<Set<string>>(new Set())

  // Infinite scroll: show this many jobs initially, load more when user scrolls to bottom
  const JOBS_PER_PAGE = 8
  const [visibleCount, setVisibleCount] = useState(JOBS_PER_PAGE)
  const loadMoreRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [loadingMore, setLoadingMore] = useState(false)

  // Filter sidebar: which sections are expanded (all true = expanded)
  const [filterOpen, setFilterOpen] = useState<Record<string, boolean>>({
    smartFilters: true,
    workMode: true,
    experience: true,
    salary: true,
    matchScore: true,
    department: true,
    industry: true,
    location: true,
  })
  const toggleFilterSection = (key: string) => {
    setFilterOpen((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  // Applied filter state (for ActiveFiltersBar and filter logic)
  const [activeWorkMode, setActiveWorkMode] = useState<string | null>(null)
  const [experienceYears, setExperienceYears] = useState<number>(0)
  const [activeDepartments, setActiveDepartments] = useState<string[]>([])
  const [activeLocations, setActiveLocations] = useState<string[]>([])
  const [activeSalary, setActiveSalary] = useState<string[]>([])
  const [activeIndustries, setActiveIndustries] = useState<string[]>([])
  const [matchScoreMin, setMatchScoreMin] = useState<number | null>(null)
  const [smartFilters, setSmartFilters] = useState({
    matchSkills: false,
    highMatch: false,
    likelyToRespond: false,
    remoteFriendly: false,
  })

  type ActiveFilterItem = { id: string; label: string }
  const activeFiltersList = ((): ActiveFilterItem[] => {
    const list: ActiveFilterItem[] = []
    if (activeWorkMode) list.push({ id: 'workMode', label: activeWorkMode.charAt(0).toUpperCase() + activeWorkMode.slice(1) })
    if (experienceYears > 0) list.push({ id: 'experience', label: `${experienceYears}+ Years` })
    activeDepartments.forEach((d) => list.push({ id: `department-${d}`, label: d }))
    activeLocations.forEach((l) => list.push({ id: `location-${l}`, label: l }))
    activeSalary.forEach((s) => list.push({ id: `salary-${s}`, label: s }))
    activeIndustries.forEach((i) => list.push({ id: `industry-${i}`, label: i }))
    if (matchScoreMin !== null) list.push({ id: 'matchScore', label: `${matchScoreMin}%+ Match` })
    if (smartFilters.matchSkills) list.push({ id: 'smart-matchSkills', label: 'Jobs matching my skills' })
    if (smartFilters.highMatch) list.push({ id: 'smart-highMatch', label: 'High match score (80%+)' })
    if (smartFilters.likelyToRespond) list.push({ id: 'smart-likelyToRespond', label: 'Companies likely to respond' })
    if (smartFilters.remoteFriendly) list.push({ id: 'smart-remoteFriendly', label: 'Remote-friendly companies' })
    return list
  })()

  const removeFilter = (id: string) => {
    if (id === 'workMode') setActiveWorkMode(null)
    else if (id === 'experience') setExperienceYears(0)
    else if (id === 'matchScore') setMatchScoreMin(null)
    else if (id.startsWith('department-')) setActiveDepartments((prev) => prev.filter((d) => `department-${d}` !== id))
    else if (id.startsWith('location-')) setActiveLocations((prev) => prev.filter((l) => `location-${l}` !== id))
    else if (id.startsWith('salary-')) setActiveSalary((prev) => prev.filter((s) => `salary-${s}` !== id))
    else if (id.startsWith('industry-')) setActiveIndustries((prev) => prev.filter((i) => `industry-${i}` !== id))
    else if (id === 'smart-matchSkills') setSmartFilters((p) => ({ ...p, matchSkills: false }))
    else if (id === 'smart-highMatch') setSmartFilters((p) => ({ ...p, highMatch: false }))
    else if (id === 'smart-likelyToRespond') setSmartFilters((p) => ({ ...p, likelyToRespond: false }))
    else if (id === 'smart-remoteFriendly') setSmartFilters((p) => ({ ...p, remoteFriendly: false }))
  }

  const clearAllFilters = () => {
    setActiveWorkMode(null)
    setExperienceYears(0)
    setActiveDepartments([])
    setActiveLocations([])
    setActiveSalary([])
    setActiveIndustries([])
    setMatchScoreMin(null)
    setSmartFilters({ matchSkills: false, highMatch: false, likelyToRespond: false, remoteFriendly: false })
  }

  // Filter options with counts (mock data for UI)
  const filterWorkMode = [
    { value: 'on-site', label: 'Work from office', count: 94992 },
    { value: 'hybrid', label: 'Hybrid', count: 5101 },
    { value: 'remote', label: 'Remote', count: 3401 },
  ]
  const filterDepartment = [
    { label: 'Engineering - Software', count: 74578 },
    { label: 'Data Science & Analytics', count: 8033 },
    { label: 'UX, Design & Architecture', count: 4939 },
    { label: 'IT & Information Security', count: 2688 },
  ]
  const filterLocation = [
    { label: 'Navi Mumbai', count: 990 },
    { label: 'Panvel', count: 1 },
    { label: 'Mumbai', count: 8540 },
    { label: 'Bengaluru', count: 31120 },
  ]
  const filterSalary = [
    { label: '3-6 Lakhs', count: 49251 },
    { label: '6-10 Lakhs', count: 63246 },
    { label: '10-15 Lakhs', count: 35536 },
    { label: '15-25 Lakhs', count: 19926 },
  ]
  const filterIndustry = [
    { label: 'IT Services & Consulting', count: 64428 },
    { label: 'Software Product', count: 4255 },
    { label: 'Recruitment / Staffing', count: 4108 },
    { label: 'Miscellaneous', count: 1325 },
  ]

  // Screening form states
  const [experienceAnswer, setExperienceAnswer] = useState<string | null>('yes')
  const [nightShiftFocused, setNightShiftFocused] = useState(false)
  const [nightShiftValue, setNightShiftValue] = useState('')
  const [excelProficiency, setExcelProficiency] = useState(0) // 0 = Beginner, 100 = Expert
  const [joiningAvailability, setJoiningAvailability] = useState<string | null>(null)

  // Dropdown options
  const workModeOptions = [
    { value: 'remote', label: 'Remote' },
    { value: 'hybrid', label: 'Hybrid' },
    { value: 'on-site', label: 'On-site' }
  ]

  const salaryRangeOptions = [
    { value: '0-50k', label: '$0 - $50k' },
    { value: '50k-100k', label: '$50k - $100k' },
    { value: '100k-150k', label: '$100k - $150k' },
    { value: '150k+', label: '$150k+' }
  ]

  const industryOptions = [
    { value: 'technology', label: 'Technology' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'finance', label: 'Finance' },
    { value: 'education', label: 'Education' }
  ]

  useEffect(() => {
    loadJobListings()
  }, [])

  // Reset visible count when job list is updated (e.g. after fetch)
  useEffect(() => {
    setVisibleCount(JOBS_PER_PAGE)
  }, [jobListings.length])

  // Infinite scroll: load more when sentinel enters viewport
  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + JOBS_PER_PAGE, jobListings.length))
  }, [jobListings.length])

  useEffect(() => {
    const sentinel = loadMoreRef.current
    const scrollContainer = scrollContainerRef.current
    if (!sentinel || !scrollContainer || visibleCount >= jobListings.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLoadingMore(true)
          loadMore()
          setLoadingMore(false)
        }
      },
      { root: scrollContainer, rootMargin: '80px', threshold: 0 }
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [loadMore, visibleCount, jobListings.length])

  const formatTimeAgo = (date: Date | string): string => {
    const now = new Date();
    const postedDate = typeof date === 'string' ? new Date(date) : date;
    const diffInMs = now.getTime() - postedDate.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'Just now';
    if (diffInDays === 1) return '1 day ago';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) {
      const weeks = Math.floor(diffInDays / 7);
      return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
    }
    if (diffInDays < 365) {
      const months = Math.floor(diffInDays / 30);
      return `${months} month${months > 1 ? 's' : ''} ago`;
    }
    const years = Math.floor(diffInDays / 365);
    return `${years} year${years > 1 ? 's' : ''} ago`;
  };

  const formatSalary = (min: number | null, max: number | null, currency: string | null, type: string | null): string => {
    if (!min && !max) return 'Salary not specified';
    const currencySymbol = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'GBP' ? '£' : currency || '$';
    const typeLabel = type === 'ANNUAL' ? '/year' : type === 'MONTHLY' ? '/month' : type === 'HOURLY' ? '/hour' : '';
    
    if (min && max) {
      return `${currencySymbol}${min.toLocaleString()} - ${currencySymbol}${max.toLocaleString()}${typeLabel}`;
    }
    if (min) {
      return `${currencySymbol}${min.toLocaleString()}+${typeLabel}`;
    }
    return `${currencySymbol}${max?.toLocaleString()}${typeLabel}`;
  };

  const formatDate = (date: Date | string): string => {
    const d = typeof date === 'string' ? new Date(date) : date;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  };

  const loadJobListings = async () => {
    try {
      setLoading(true);
      
      // First, try to seed jobs if database is empty
      try {
        const seedResponse = await fetch(`${API_BASE_URL}/jobs/seed`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        if (!seedResponse.ok) {
          console.log('Seed endpoint may not be available or jobs already exist');
        }
      } catch (seedError) {
        console.log('Seed endpoint may not be available or jobs already exist:', seedError);
      }

      // Fetch jobs from database (graceful fallback when backend is unreachable)
      let response;
      try {
        response = await fetch(`${API_BASE_URL}/jobs?limit=50`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
      } catch (fetchError: unknown) {
        const message = fetchError instanceof Error ? fetchError.message : 'Failed to fetch';
        console.warn(`Network error fetching jobs (using sample data): ${message}. Ensure backend is running on ${API_BASE_URL} if you need live data.`);
        setJobListings(dummyJobListings);
        if (dummyJobListings.length > 0) setSelectedJob(dummyJobListings[0]);
        setLoading(false);
        return;
      }

      if (!response.ok) {
        console.warn('API returned error (using sample data):', response.status, response.statusText);
        setJobListings(dummyJobListings);
        if (dummyJobListings.length > 0) setSelectedJob(dummyJobListings[0]);
        setLoading(false);
        return;
      }

      const result = await response.json();
      
      if (result.success && result.data?.jobs) {
        // Transform API response to JobListing format
        const transformedJobs: JobListing[] = result.data.jobs.map((job: any, index: number) => {
          const matchScore = job.matchScore || Math.floor(Math.random() * 21) + 75;
          
          // Use MongoDB ObjectId as string, or generate a numeric ID
          const jobId = job.id || `job-${index + 1}`;
          
          return {
            id: jobId,
            title: job.title || 'Job Title',
            company: job.company || 'Company Name',
            logo: job.companyLogo || '/perosn_icon.png',
            location: job.location || 'Location not specified',
            salary: formatSalary(job.salaryMin, job.salaryMax, job.salaryCurrency, job.salaryType),
            type: job.employmentType === 'FULL_TIME' ? 'Full-time' : 
                  job.employmentType === 'PART_TIME' ? 'Part-time' :
                  job.employmentType === 'CONTRACT' ? 'Contract' :
                  job.employmentType === 'INTERNSHIP' ? 'Internship' : 'Full-time',
            skills: job.skills || [],
            match: `${matchScore}% Match`,
            timeAgo: formatTimeAgo(job.postedAt || new Date()),
            isHighlighted: matchScore >= 85,
            description: job.aboutRole || 'No description available.',
            responsibilities: job.responsibilities ? 
              (typeof job.responsibilities === 'string' ? 
                job.responsibilities.split(/[.;]/).filter((r: string) => r.trim()).map((r: string) => r.trim() + (r.trim().endsWith('.') ? '' : '.')) : 
                Array.isArray(job.responsibilities) ? job.responsibilities : []) : 
              [],
            requiredSkills: job.skills || [],
            niceToHaveSkills: [],
            companyOverview: `We are a leading company in the ${job.industry || 'technology'} industry.`,
            experienceLevel: job.experienceLevel || 'Not specified',
            department: job.industry || undefined,
            workMode: job.workMode === 'REMOTE' ? 'Remote' :
                     job.workMode === 'HYBRID' ? 'Hybrid' :
                     job.workMode === 'ON_SITE' ? 'On-site' : 'On-site',
            industry: job.industry || 'Technology',
            visaAvailability: job.visaSponsorship ? 'Available' : 'Not Available',
            applicantCount: `${Math.floor(Math.random() * 200) + 20}+`,
            postedDate: formatDate(job.postedAt || new Date()),
            strengths: [],
            gaps: [],
          };
        });

        setJobListings(transformedJobs);
        if (transformedJobs.length > 0) {
          setSelectedJob(transformedJobs[0]);
        }
      } else {
        setJobListings(dummyJobListings);
        if (dummyJobListings.length > 0) setSelectedJob(dummyJobListings[0]);
      }
    } catch (error: any) {
      console.error('Failed to load job listings:', error);
      setJobListings(dummyJobListings);
      if (dummyJobListings.length > 0) setSelectedJob(dummyJobListings[0]);
    } finally {
      setLoading(false);
    }
  }

  const checkAppliedJobs = async () => {
    const candidateId = sessionStorage.getItem('candidateId');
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
          const appliedIds = new Set<string>(result.data.map((app: any) => String(app.jobId)));
          setAppliedJobIds(appliedIds);
        }
      }
    } catch (error) {
      console.error('Error checking applied jobs:', error);
    }
  }

  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query)
  }

  const handleResetFilters = () => {
    setSearchQuery('')
    setLocationQuery('')
  }

  const handleJobClick = (job: JobListing) => {
    setSelectedJob(job)
  }

  const handleApplyNow = () => {
    setIsScreeningModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsScreeningModalOpen(false)
    setExperienceAnswer('yes')
    setNightShiftValue('')
    setNightShiftFocused(false)
    setExcelProficiency(0)
    setJoiningAvailability(null)
  }

  const handleSubmitScreening = async () => {
    const candidateId = sessionStorage.getItem('candidateId');
    if (!candidateId) {
      alert('Please log in to apply for jobs');
      return;
    }

    if (!selectedJob) {
      alert('No job selected');
      return;
    }

    try {
      const screeningAnswers = {
      experience: experienceAnswer,
      nightShift: nightShiftValue,
      excelProficiency,
        joiningAvailability,
      };

      const response = await fetch(`${API_BASE_URL}/applications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          candidateId,
          jobId: selectedJob.id.toString(),
          screeningAnswers,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to submit application');
      }

      if (result.success) {
        handleCloseModal();
        setIsSuccessModalOpen(true);
        // Reload job listings and check applied status
        loadJobListings();
        checkAppliedJobs();
      } else {
        alert(result.message || 'Failed to submit application');
      }
    } catch (error) {
      console.error('Error submitting application:', error);
      alert(error instanceof Error ? error.message : 'Failed to submit application. Please try again.');
    }
  }

  const handleCloseSuccessModal = () => {
    setIsSuccessModalOpen(false)
  }

  const getProficiencyLabel = (value: number) => {
    if (value === 0) return 'Beginner'
    if (value <= 25) return 'Basic'
    if (value <= 50) return 'Intermediate'
    if (value <= 75) return 'Advanced'
    return 'Expert'
  }

  const handleSaveJob = () => {
    // Implement save job logic
  }

  const handleBackToGrid = () => {
    setViewMode('grid')
    setSelectedJob(null)
  }

  const renderJobCard = (job: JobListing, isCompact = false) => {
    return (
      <div
        key={job.id}
        onClick={() => {
          handleJobClick(job);
          if (!isCompact) setViewMode('detail');
        }}
        className={`${isCompact
          ? 'py-5 px-3.5 mb-4 rounded-2xl border border-gray-100 bg-white text-gray-900 shadow-sm hover:shadow-md transition-all'
          : 'p-3 md:p-4 lg:p-4 mb-3 sm:mb-4 rounded-2xl bg-white text-gray-900 border border-gray-100 shadow-sm hover:shadow-md transition-all'
          } cursor-pointer relative w-full max-w-full overflow-hidden ${isCompact ? 'h-auto' : 'h-full'} flex flex-col`}
      >
        {/* Header: Logo, Date, Bookmark */}
        <div className={`flex justify-between items-start ${isCompact ? 'mb-1.5' : 'mb-1.5 sm:mb-2'} min-w-0`}>
          <div className="rounded-full overflow-hidden bg-white border border-gray-100 flex items-center justify-center shrink-0" style={{ width: isCompact ? "40px" : "48px", height: isCompact ? "40px" : "48px", padding: "4px" }}>
            <Image src="/perosn_icon.png" alt={job.company} width={isCompact ? 40 : 48} height={isCompact ? 40 : 48} className="object-contain" />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className={`font-medium whitespace-nowrap ${isCompact ? 'text-gray-500' : 'text-gray-500'}`} style={{ fontSize: isCompact ? "10px" : "12px" }}>{job.postedDate}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
              }}
              className="shrink-0 text-gray-400"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: isCompact ? "18px" : "20px", height: isCompact ? "18px" : "20px" }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Company Name & Verified */}
        <div className={`flex items-center gap-2 ${isCompact ? 'mb-0.5' : 'mb-1'} min-w-0`}>
          <span className={`font-medium wrap-break-word flex-1 min-w-0 ${isCompact ? 'text-gray-900' : 'text-gray-900'}`} style={{ fontSize: isCompact ? "12px" : "13px" }}>{job.company}</span>
          <svg className="text-green-500 fill-current shrink-0" viewBox="0 0 20 20" style={{ width: "14px", height: "14px" }}>
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        </div>

        {/* Job Title */}
        <h3 className={`font-medium wrap-break-word line-clamp-2 ${isCompact ? 'mb-1' : 'mb-1.5'} text-gray-900`} style={{ fontSize: isCompact ? "14px" : "16px" }}>{job.title}</h3>

        {/* Location - Show in sidebar cards */}
        {isCompact && (
          <div className="flex items-center gap-1 mb-1 min-w-0">
            <svg xmlns="http://www.w3.org/2000/svg" className="shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ width: "12px", height: "12px" }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="wrap-break-word text-gray-500" style={{ fontSize: "11px" }}>{job.location}</span>
          </div>
        )}

        {/* Location and Employment Type - Show in grid cards */}
        {!isCompact && (
          <div className="flex items-center flex-wrap gap-1 mb-1.5 min-w-0">
            <div className="flex items-center gap-1 px-2 py-0.5 bg-blue-50 border border-blue-100 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="text-blue-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} style={{ width: "12px", height: "12px" }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="wrap-break-word text-blue-700 font-semibold" style={{ fontSize: "11px" }}>{job.location}</span>
            </div>
            <span className="px-2 py-0.5 rounded-full font-medium shrink-0 whitespace-nowrap bg-gray-100 text-gray-600" style={{ fontSize: "10px" }}>
              {job.type}
            </span>
          </div>
        )}

        {/* Skills Tags - Hide in Sidebar */}
        {!isCompact && (
          <div className="flex flex-wrap gap-1 mb-1.5">
            {job.skills.slice(0, 2).map((skill, index) => (
              <span key={index} className="px-2 py-0.5 rounded-full font-medium shrink-0 wrap-break-word bg-gray-100 text-gray-600" style={{ fontSize: "10px" }}>
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* Salary */}
        {!isCompact ? (
          <div className="mb-2">
            <div className="inline-flex items-center px-2.5 py-1 bg-emerald-50 border border-emerald-100 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="text-emerald-600 shrink-0 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} style={{ width: "12px", height: "12px" }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="wrap-break-word text-emerald-700 font-medium" style={{ fontSize: "12px" }}>{job.salary}</span>
            </div>
          </div>
        ) : (
          <p className="wrap-break-word mb-0.5 text-gray-500" style={{ fontSize: "11px" }}>{job.salary}</p>
        )}

        {/* Footer: Stats & Button */}
        <div className={`flex items-center justify-between ${isCompact ? 'mt-0.5' : 'mt-auto'} gap-2 min-w-0`}>
          {!isCompact ? (
            <div className="flex items-center gap-3 min-w-0">
              <div className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full font-bold shadow-sm border border-emerald-100" style={{ fontSize: "11px" }}>
                {job.match}
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ width: "16px", height: "16px" }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="font-medium whitespace-nowrap text-gray-600" style={{ fontSize: "12px" }}>{job.applicantCount.replace('+', '')}</span>
              </div>
            </div>
          ) : (
            <div className="text-emerald-600 font-bold" style={{ fontSize: "11px" }}>{job.match}</div>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleJobClick(job);
              if (!isCompact) setViewMode('detail');
            }}
            className="rounded-full font-semibold active:scale-95 whitespace-nowrap shrink-0 text-white" style={{
                backgroundColor: 'var(--primary-color)',
                fontSize: isCompact ? "12px" : "12px",
                padding: isCompact ? "8px 18px" : "8px 20px"
              }}>
            {isCompact ? "View" : "Details"}
          </button>
        </div>
      </div>
    );
  };

  const renderJobListItem = (job: JobListing) => {
    return (
      <div
        key={job.id}
        onClick={() => {
          handleJobClick(job);
          setViewMode('detail');
        }}
        className="bg-white p-4 sm:p-5 rounded-2xl cursor-pointer border border-gray-100 flex flex-col md:flex-row items-center gap-4 md:gap-5 w-full shadow-sm hover:shadow-md transition-all"
      >
        {/* Company Logo */}
        <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-white border border-gray-100 flex items-center justify-center p-2 shadow-inner overflow-hidden">
          <Image src="/perosn_icon.png" alt={job.company} width={64} height={64} className="object-contain" />
        </div>

        {/* Job Info */}
        <div className="flex-1 min-w-0 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 w-full">
          <div className="min-w-0 flex-1">
            <h3 className="font-medium text-gray-900" style={{ fontSize: "clamp(14px, 1.75vw, 18px)" }}>{job.title}</h3>
            <div className="flex flex-wrap items-center gap-3 mt-1 text-gray-500" style={{ fontSize: "clamp(12px, 1.4vw, 15px)" }}>
              <span className="font-medium text-gray-900">{job.company}</span>
              <span className="opacity-50">•</span>
              <span>{job.location}</span>
              <span className="opacity-50">•</span>
              <span className="font-normal text-blue-600">{job.salary}</span>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 font-bold border border-blue-100" style={{ fontSize: "clamp(10px, 1.1vw, 12px)" }}>
                {job.type}
              </span>
              {job.skills.slice(0, 4).map((skill, index) => (
                <span key={index} className="px-3 py-1 rounded-full bg-gray-50 text-gray-600 font-medium border border-gray-100" style={{ fontSize: "clamp(10px, 1.1vw, 12px)" }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-4 md:pt-0 mt-2 md:mt-0">
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" className="text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ width: "18px", height: "18px" }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-medium text-gray-500 whitespace-nowrap">{job.timeAgo}</span>
              </div>
              <div className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full font-bold shadow-sm border border-emerald-100" style={{ fontSize: "12px" }}>
                {job.match}
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleJobClick(job);
                setViewMode('detail');
              }}
              className="text-white font-semibold px-6 py-2.5 rounded-xl shadow-lg active:scale-95"
              style={{ fontSize: "14px", backgroundColor: 'var(--primary-color)' }}
            >
              Details
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "linear-gradient(135deg, #e0f2fe 0%, #ecf7fd 12%, #fafbfb 30%, #fdf6f0 55%, #fef5ed 85%, #fef5ed 100%)" }}>


      <main className="w-full grow overflow-x-hidden">
        <PageContainer className="py-4 sm:py-5 md:py-6 lg:py-7 xl:py-8">
          {/* CSS for placeholder text wrapping prevention */}
          <style dangerouslySetInnerHTML={{
            __html: `
              .custom-scrollbar::-webkit-scrollbar {
                width: 6px;
              }
              .custom-scrollbar::-webkit-scrollbar-track {
                background: transparent;
              }
              .custom-scrollbar::-webkit-scrollbar-thumb {
                background: #e5e7eb;
                border-radius: 10px;
              }
              .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                background: #9ca3af;
              }
              .group:hover .custom-scrollbar::-webkit-scrollbar-thumb {
                background: #4b5563;
              }

              .scrollbar-hide::-webkit-scrollbar {
                display: none;
              }
              .scrollbar-hide {
                -ms-overflow-style: none;
                scrollbar-width: none;
              }
            `
          }} />

          {/* Main Content Area: Filter Section (left) + Job Cards (right, reduced width) */}
          {viewMode === 'grid' ? (
            <div className="mx-auto w-full max-w-[1320px] px-6">
              <div className="flex flex-col lg:flex-row gap-4 lg:gap-5">
                {/* Left: Filter Section - modernized with Smart Filters & hierarchy */}
                <aside
                  className="w-full lg:w-[280px] lg:shrink-0 rounded-2xl overflow-hidden flex-shrink-0"
                  style={{ backgroundColor: 'var(--background-card)', borderColor: 'var(--border-light)', borderWidth: 1, boxShadow: 'var(--shadow-card)' }}
                >
                  <div className="p-6 border-b" style={{ borderColor: 'var(--border-light)' }}>
                    <button type="button" onClick={clearAllFilters} className="text-sm font-medium hover:underline" style={{ color: 'var(--primary-color)' }}>
                      Reset Filters
                    </button>
                  </div>
                  <div className="max-h-[calc(100vh-220px)] overflow-y-auto custom-scrollbar p-6 space-y-6">
                    {/* Smart Filters – Powered by SAASA AI */}
                    <div>
                      <button type="button" onClick={() => toggleFilterSection('smartFilters')} className="flex items-center justify-between w-full text-left font-bold py-2" style={{ color: 'var(--text-primary)' }}>
                        <span>Smart Filters</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-5 h-5 transition-transform ${filterOpen.smartFilters ? 'rotate-180' : ''}`}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                      </button>
                      <p className="text-xs font-medium mb-3" style={{ color: 'var(--primary-color)' }}>Powered by SAASA AI</p>
                      {filterOpen.smartFilters && (
                        <div className="space-y-2 mt-1">
                          {[
                            { key: 'matchSkills' as const, label: 'Jobs matching my skills' },
                            { key: 'highMatch' as const, label: 'High match score (80%+)' },
                            { key: 'likelyToRespond' as const, label: 'Companies likely to respond' },
                            { key: 'remoteFriendly' as const, label: 'Remote-friendly companies' },
                          ].map(({ key, label }) => (
                            <label key={key} className="flex items-center gap-2 cursor-pointer text-sm" style={{ color: 'var(--text-secondary)' }}>
                              <input type="checkbox" checked={smartFilters[key]} onChange={(e) => setSmartFilters((p) => ({ ...p, [key]: e.target.checked }))} className="rounded border-gray-300 focus:ring-2 focus:ring-offset-0" style={{ accentColor: 'var(--primary-color)' }} />
                              <span>{label}</span>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Job Preferences */}
                    <div className="space-y-4">
                      <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Job Preferences</h3>
                      {/* Work Mode – Pills */}
                      <div>
                        <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Work Mode</p>
                        <div className="flex flex-wrap gap-2">
                          {[
                            { value: 'remote', label: 'Remote' },
                            { value: 'hybrid', label: 'Hybrid' },
                            { value: 'on-site', label: 'Office' },
                          ].map(({ value, label }) => (
                            <button
                              key={value}
                              type="button"
                              onClick={() => setActiveWorkMode(activeWorkMode === value ? null : value)}
                              className="rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-gray-100"
                              style={{
                                borderColor: activeWorkMode === value ? 'var(--primary-color)' : 'var(--border-light)',
                                backgroundColor: activeWorkMode === value ? 'var(--primary-color)' : 'transparent',
                                color: activeWorkMode === value ? '#fff' : 'var(--text-primary)',
                              }}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                      </div>
                      {/* Experience */}
                      <div>
                        <button type="button" onClick={() => toggleFilterSection('experience')} className="flex items-center justify-between w-full text-left text-sm font-semibold py-2" style={{ color: 'var(--text-primary)' }}>
                          <span>Experience</span>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-5 h-5 transition-transform ${filterOpen.experience ? 'rotate-180' : ''}`}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                        </button>
                        {filterOpen.experience && (
                          <div className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                            <div className="flex justify-between mb-1"><span>0 Yrs</span><span>Any</span></div>
                            <input type="range" min={0} max={30} value={experienceYears} onChange={(e) => setExperienceYears(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" style={{ accentColor: 'var(--primary-color)' }} />
                          </div>
                        )}
                      </div>
                      {/* Salary */}
                      <div>
                        <button type="button" onClick={() => toggleFilterSection('salary')} className="flex items-center justify-between w-full text-left text-sm font-semibold py-2" style={{ color: 'var(--text-primary)' }}>
                          <span>Salary</span>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-5 h-5 transition-transform ${filterOpen.salary ? 'rotate-180' : ''}`}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                        </button>
                        {filterOpen.salary && (
                          <div className="space-y-2 mt-1">
                            {filterSalary.map((opt, i) => (
                              <label key={i} className="flex items-center gap-2 cursor-pointer text-sm" style={{ color: 'var(--text-secondary)' }}>
                                <input type="checkbox" checked={activeSalary.includes(opt.label)} onChange={(e) => setActiveSalary((prev) => e.target.checked ? [...prev, opt.label] : prev.filter((s) => s !== opt.label))} className="rounded focus:ring-2 focus:ring-offset-0" style={{ accentColor: 'var(--primary-color)' }} />
                                <span className="flex-1 truncate">{opt.label}</span>
                                <span className="text-xs shrink-0" style={{ color: 'var(--text-muted)' }}>({opt.count})</span>
                              </label>
                            ))}
                            <button type="button" className="text-sm font-medium hover:underline mt-1" style={{ color: 'var(--primary-color)' }}>View More</button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Match Score */}
                    <div>
                      <button type="button" onClick={() => toggleFilterSection('matchScore')} className="flex items-center justify-between w-full text-left text-sm font-semibold py-2" style={{ color: 'var(--text-primary)' }}>
                        <span>Match Score</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-5 h-5 transition-transform ${filterOpen.matchScore ? 'rotate-180' : ''}`}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                      </button>
                      {filterOpen.matchScore && (
                        <div className="space-y-2 mt-1">
                          {[80, 70, 60].map((pct) => (
                            <label key={pct} className="flex items-center gap-2 cursor-pointer text-sm" style={{ color: 'var(--text-secondary)' }}>
                              <input type="checkbox" checked={matchScoreMin === pct} onChange={() => setMatchScoreMin(matchScoreMin === pct ? null : pct)} className="rounded focus:ring-2 focus:ring-offset-0" style={{ accentColor: 'var(--primary-color)' }} />
                              <span>{pct}%+ Match</span>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Company Filters */}
                    <div className="space-y-4">
                      <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Company Filters</h3>
                      {/* Industry */}
                      <div>
                        <button type="button" onClick={() => toggleFilterSection('industry')} className="flex items-center justify-between w-full text-left text-sm font-semibold py-2" style={{ color: 'var(--text-primary)' }}>
                          <span>Industry</span>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-5 h-5 transition-transform ${filterOpen.industry ? 'rotate-180' : ''}`}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                        </button>
                        {filterOpen.industry && (
                          <div className="space-y-2 mt-1">
                            {filterIndustry.map((opt, i) => (
                              <label key={i} className="flex items-center gap-2 cursor-pointer text-sm" style={{ color: 'var(--text-secondary)' }}>
                                <input type="checkbox" checked={activeIndustries.includes(opt.label)} onChange={(e) => setActiveIndustries((prev) => e.target.checked ? [...prev, opt.label] : prev.filter((x) => x !== opt.label))} className="rounded focus:ring-2 focus:ring-offset-0" style={{ accentColor: 'var(--primary-color)' }} />
                                <span className="flex-1 truncate">{opt.label}</span>
                                <span className="text-xs shrink-0" style={{ color: 'var(--text-muted)' }}>({opt.count})</span>
                              </label>
                            ))}
                            <button type="button" className="text-sm font-medium hover:underline mt-1" style={{ color: 'var(--primary-color)' }}>View More</button>
                          </div>
                        )}
                      </div>
                      {/* Department */}
                      <div>
                        <button type="button" onClick={() => toggleFilterSection('department')} className="flex items-center justify-between w-full text-left text-sm font-semibold py-2" style={{ color: 'var(--text-primary)' }}>
                          <span>Department</span>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-5 h-5 transition-transform ${filterOpen.department ? 'rotate-180' : ''}`}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                        </button>
                        {filterOpen.department && (
                          <div className="space-y-2 mt-1">
                            {filterDepartment.map((opt, i) => (
                              <label key={i} className="flex items-center gap-2 cursor-pointer text-sm" style={{ color: 'var(--text-secondary)' }}>
                                <input type="checkbox" checked={activeDepartments.includes(opt.label)} onChange={(e) => setActiveDepartments((prev) => e.target.checked ? [...prev, opt.label] : prev.filter((d) => d !== opt.label))} className="rounded focus:ring-2 focus:ring-offset-0" style={{ accentColor: 'var(--primary-color)' }} />
                                <span className="flex-1 truncate">{opt.label}</span>
                                <span className="text-xs shrink-0" style={{ color: 'var(--text-muted)' }}>({opt.count})</span>
                              </label>
                            ))}
                            <button type="button" className="text-sm font-medium hover:underline mt-1" style={{ color: 'var(--primary-color)' }}>View More</button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Location */}
                    <div className="space-y-4">
                      <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Location</h3>
                      <div>
                        <button type="button" onClick={() => toggleFilterSection('location')} className="flex items-center justify-between w-full text-left text-sm font-semibold py-2" style={{ color: 'var(--text-primary)' }}>
                          <span>Cities</span>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-5 h-5 transition-transform ${filterOpen.location ? 'rotate-180' : ''}`}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                        </button>
                        {filterOpen.location && (
                          <div className="space-y-2 mt-1">
                            {filterLocation.map((opt, i) => (
                              <label key={i} className="flex items-center gap-2 cursor-pointer text-sm" style={{ color: 'var(--text-secondary)' }}>
                                <input type="checkbox" checked={activeLocations.includes(opt.label)} onChange={(e) => setActiveLocations((prev) => e.target.checked ? [...prev, opt.label] : prev.filter((l) => l !== opt.label))} className="rounded focus:ring-2 focus:ring-offset-0" style={{ accentColor: 'var(--primary-color)' }} />
                                <span className="flex-1">{opt.label}</span>
                                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({opt.count})</span>
                              </label>
                            ))}
                            <button type="button" className="text-sm font-medium hover:underline mt-1" style={{ color: 'var(--primary-color)' }}>View More</button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </aside>

                {/* Right: Active Filters Bar + Job Cards */}
                <div className="flex-1 min-w-0 flex flex-col gap-4">
                  {/* Active Filters Bar */}
                  {activeFiltersList.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Active Filters</span>
                      {activeFiltersList.map(({ id, label }) => (
                        <span
                          key={id}
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm border transition-colors cursor-pointer hover:opacity-90"
                          style={{ backgroundColor: 'rgba(40, 168, 225, 0.12)', color: 'var(--primary-color)', borderColor: 'var(--border-light)' }}
                          onClick={() => removeFilter(id)}
                        >
                          {label}
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                        </span>
                      ))}
                      <button
                        type="button"
                        className="text-sm font-medium hover:underline"
                        style={{ color: 'var(--primary-color)' }}
                        onClick={clearAllFilters}
                      >
                        Clear All
                      </button>
                    </div>
                  )}
                  <div
                    ref={scrollContainerRef}
                    className="max-h-[calc(100vh-160px)] min-h-[520px] overflow-y-auto pr-2 custom-scrollbar transition-all duration-300"
                  >
                    <div className="flex flex-col gap-5 pb-6">
                      {loading ? (
                        [...Array(6)].map((_, i) => (
                          <div key={i} className="bg-white p-3 sm:p-4 md:p-5 lg:p-6 xl:p-7 rounded-3xl h-auto min-h-[180px] sm:min-h-[220px] md:min-h-[240px] lg:min-h-[260px] animate-pulse w-full max-w-full overflow-hidden"></div>
                        ))
                      ) : (
                        <>
                          {jobListings.slice(0, visibleCount).map(job => (
                            <div key={job.id} className="w-full min-w-0 h-full flex">
                              {renderJobListItem(job)}
                            </div>
                          ))}
                          {!loading && visibleCount < jobListings.length && (
                            <div ref={loadMoreRef} className="py-4 flex justify-center">
                              {loadingMore && (
                                <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-300 border-t-[#28A8DF]" />
                              )}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full min-w-0">
              {/* Back Button */}
              <button
                onClick={handleBackToGrid}
                className="flex items-center gap-1.5 sm:gap-2 text-gray-600 hover:text-gray-900 font-medium mb-3 sm:mb-4 md:mb-5 lg:mb-6 transition-colors"
                style={{ fontSize: "clamp(11px, 1.3vw, 14px)" }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: "clamp(14px, 1.8vw, 20px)", height: "clamp(14px, 1.8vw, 20px)" }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                <span className="wrap-break-word">Back </span>
              </button>

              <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 md:gap-5 lg:gap-5 xl:gap-6 2xl:gap-6 min-w-0">
                {/* Left Sidebar - Job Listings */}
                <div className="w-full lg:w-auto lg:max-w-[420px] lg:min-w-[340px] xl:max-w-[460px] xl:min-w-[360px] shrink-0 min-w-0">
                  <div
                    className="border border-white/60 p-4 sm:p-5 sticky top-1 backdrop-blur-md flex flex-col w-full max-w-full overflow-hidden"
                    style={{
                      borderRadius: "16px",
                      backgroundColor: "rgba(255, 255, 255, 0.4)",
                      height: "calc(100vh - 20px)",
                      minHeight: "1000px",
                      maxHeight: "2500px"
                    }}
                  >
                    <div className="flex items-center justify-between mb-5 px-2 shrink-0 min-w-0">
                      <h2 className="font-semibold text-gray-900 wrap-break-word flex-1 min-w-0" style={{ fontSize: "clamp(16px, 2.2vw, 22px)" }}>Most Recent Jobs</h2>
                      <span className="font-medium text-gray-500 cursor-pointer hover:text-gray-900 shrink-0 whitespace-nowrap ml-2" style={{ fontSize: "clamp(12px, 1.3vw, 15px)" }}>View All</span>
                    </div>

                    <div className="space-y-3 overflow-y-auto flex-1 pr-0 scrollbar-hide">
                      {jobListings.map(job => renderJobCard(job, true))}
                    </div>
                  </div>
                </div>

                {/* Right Content - Job Details */}
                <div className="flex-1 min-w-0">
                  {selectedJob ? (
                    <div
                      className="p-3 sm:p-4 md:p-5 lg:p-6 xl:p-7 2xl:p-8 backdrop-blur-md w-full max-w-full overflow-hidden"
                      style={{
                        borderRadius: "24px",
                        backgroundColor: "rgba(255, 255, 255, 0.6)",
                        border: "1px solid rgba(255, 255, 255, 0.8)",
                        boxShadow: "0 4px 24px rgba(0, 0, 0, 0.02)"
                      }}
                    >
                      <div className="mb-0 min-w-0">
                        {/* Header Section */}
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-3 sm:mb-4 md:mb-5 lg:mb-6 xl:mb-7 gap-3 sm:gap-4 min-w-0">
                          <div className="mb-4 lg:mb-0 flex-1 min-w-0">
                            <h1 className="font-bold text-gray-900 mb-1.5 sm:mb-2 wrap-break-word" style={{ fontSize: "clamp(18px, 2.5vw, 32px)" }}>{selectedJob.title}</h1>
                            <p className="text-gray-500 mb-1 wrap-break-word" style={{ fontSize: "clamp(12px, 1.5vw, 16px)" }}>{selectedJob.company} - {selectedJob.location}</p>
                            <p className="text-gray-500 wrap-break-word" style={{ fontSize: "clamp(12px, 1.5vw, 16px)" }}>{selectedJob.salary} | {selectedJob.experienceLevel} Experience</p>
                          </div>
                          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 shrink-0">
                            <button onClick={handleApplyNow} className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 rounded-lg transition-colors shadow-sm whitespace-nowrap" style={{ fontSize: "clamp(12px, 1.3vw, 15px)" }}>
                              Apply Now
                            </button>
                            <button onClick={handleSaveJob} className="bg-white hover:bg-blue-50 text-blue-600 font-medium px-3 sm:px-4 md:px-5 lg:px-6 py-2 sm:py-2.5 rounded-lg border border-blue-200 transition-colors flex items-center justify-center gap-2 whitespace-nowrap" style={{ fontSize: "clamp(12px, 1.3vw, 15px)" }}>
                              Save Job
                            </button>
                          </div>
                        </div>

                        <div className="h-px bg-gray-200 w-full mb-4 sm:mb-5 md:mb-6 lg:mb-7 xl:mb-8"></div>

                        <div className="flex flex-col xl:flex-row gap-3 sm:gap-4 md:gap-5 lg:gap-5 xl:gap-6 2xl:gap-6 min-w-0">
                          <div className="flex-1 min-w-0">
                            {/* About the Role */}
                            <section className="mb-4 sm:mb-5 md:mb-6 lg:mb-7 xl:mb-8">
                              <h3 className="font-bold text-gray-900 mb-2 sm:mb-3 wrap-break-word" style={{ fontSize: "clamp(15px, 1.8vw, 20px)" }}>About the Role</h3>
                              <p className="text-gray-600 leading-relaxed wrap-break-word" style={{ fontSize: "clamp(12px, 1.4vw, 15px)", lineHeight: "1.6" }}>
                                {selectedJob.description}
                              </p>
                            </section>

                            {/* Responsibilities */}
                            <section className="mb-4 sm:mb-5 md:mb-6 lg:mb-7 xl:mb-8">
                              <h3 className="font-bold text-gray-900 mb-2 sm:mb-3 wrap-break-word" style={{ fontSize: "clamp(15px, 1.8vw, 20px)" }}>Responsibilities</h3>
                              <div className="space-y-2 sm:space-y-2.5 md:space-y-3">
                                {selectedJob.responsibilities?.map((item, idx) => (
                                  <div key={idx} className="flex items-start gap-2 sm:gap-3 md:gap-4 min-w-0">
                                    <div className="mt-0.5 shrink-0 rounded-full border-2 border-[#28A8DF] flex items-center justify-center" style={{ width: "clamp(16px, 2vw, 20px)", height: "clamp(16px, 2vw, 20px)" }}>
                                      <svg className="text-[#28A8DF]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4} style={{ width: "clamp(10px, 1.2vw, 12px)", height: "clamp(10px, 1.2vw, 12px)" }}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                      </svg>
                                    </div>
                                    <p className="text-gray-600 leading-relaxed font-medium wrap-break-word flex-1 min-w-0" style={{ fontSize: "clamp(12px, 1.4vw, 15px)", lineHeight: "1.6" }}>{item}</p>
                                  </div>
                                ))}
                              </div>
                            </section>

                            {/* Required Skills */}
                            <section className="mb-3 sm:mb-4 md:mb-5 lg:mb-6">
                              <h3 className="font-bold text-gray-900 mb-2 sm:mb-3 wrap-break-word" style={{ fontSize: "clamp(15px, 1.8vw, 20px)" }}>Required Skills</h3>
                              <div className="flex flex-wrap gap-1.5 sm:gap-2 md:gap-2.5">
                                {selectedJob.requiredSkills?.map((skill, idx) => (
                                  <span key={idx} className="px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 bg-white border border-gray-200 text-gray-700 font-medium rounded-full shadow-sm wrap-break-word" style={{ fontSize: "clamp(10px, 1.1vw, 13px)" }}>
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </section>

                            {/* Nice-to-have Skills */}
                            {selectedJob.niceToHaveSkills && (
                              <section className="mb-4 sm:mb-5 md:mb-6 lg:mb-7 xl:mb-8">
                                <h3 className="font-bold text-gray-900 mb-2 sm:mb-3 wrap-break-word" style={{ fontSize: "clamp(16px, 2vw, 22px)" }}>Nice-to-have Skills</h3>
                                <div className="flex flex-wrap gap-1.5 sm:gap-2 md:gap-2.5">
                                  {selectedJob.niceToHaveSkills.map((skill, idx) => (
                                    <span key={idx} className="px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 bg-gray-100 text-gray-700 font-medium rounded-full wrap-break-word" style={{ fontSize: "clamp(11px, 1.2vw, 14px)" }}>
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </section>
                            )}

                            {/* Job Information Grid */}
                            <section className="mb-4 sm:mb-5 md:mb-6 lg:mb-7 xl:mb-8">
                              <h3 className="font-bold text-gray-900 mb-2 sm:mb-3 md:mb-4 wrap-break-word" style={{ fontSize: "clamp(15px, 1.8vw, 20px)" }}>Job Information</h3>
                              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-3 sm:gap-y-4 md:gap-y-5 lg:gap-y-6 gap-x-3 sm:gap-x-4">
                                <div className="min-w-0">
                                  <p className="text-gray-500 mb-1 wrap-break-word" style={{ fontSize: "clamp(11px, 1.2vw, 14px)" }}>Employment Type</p>
                                  <p className="font-medium text-gray-900 wrap-break-word" style={{ fontSize: "clamp(13px, 1.5vw, 16px)" }}>{selectedJob.type}</p>
                                </div>
                                <div className="min-w-0">
                                  <p className="text-gray-500 mb-1 wrap-break-word" style={{ fontSize: "clamp(11px, 1.2vw, 14px)" }}>Work Mode</p>
                                  <p className="font-medium text-gray-900 wrap-break-word" style={{ fontSize: "clamp(13px, 1.5vw, 16px)" }}>{selectedJob.workMode}</p>
                                </div>
                                <div className="min-w-0">
                                  <p className="text-gray-500 mb-1 wrap-break-word" style={{ fontSize: "clamp(11px, 1.2vw, 14px)" }}>Industry</p>
                                  <p className="font-medium text-gray-900 wrap-break-word" style={{ fontSize: "clamp(13px, 1.5vw, 16px)" }}>{selectedJob.industry}</p>
                                </div>
                              </div>
                            </section>

                            {/* AI Job Fit Score Card - fixed height to match Figma, right column scrolls if needed */}
                            <div className="flex flex-row justify-center items-stretch p-[48px] gap-[91px] w-full max-w-[632px] h-[353px] bg-[#F1F5F966] rounded-[10px] box-border font-sans mb-6 border border-gray-200 shadow-lg overflow-hidden">
                              
                              {/* --- LEFT COLUMN --- */}
                              <div className="flex flex-col items-center gap-[37px] w-[187px] shrink-0">
                                
                                {/* Header (Title & Badge) */}
                                <div className="flex flex-col items-center gap-[10px] w-full">
                                  <span className="text-[12px] leading-[16px] text-[#1D293D] font-normal text-center">
                                    AI Job Fit Score
                                  </span>
                                  <div className="flex flex-row justify-center items-center px-[10px] py-[2px] w-[145px] h-[20px] bg-[#3B82F6] rounded-full">
                                    <span className="text-[12px] leading-[16px] font-semibold text-[#F8FAFC]">
                                      Powered by SAASA AI
                                    </span>
                                    </div>
                                  </div>

                                {/* Donut Chart (82%) */}
                                <div className="relative flex justify-center items-center w-[92px] h-[92px]">
                                  <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                                    {/* Background Ring */}
                                      <circle
                                      cx="50"
                                      cy="50"
                                      r="42"
                                        fill="transparent"
                                      stroke="#E2E8F0"
                                      strokeWidth="8"
                                    />
                                    {/* Active Progress Ring */}
                                    <circle
                                      cx="50"
                                      cy="50"
                                      r="42"
                                      fill="transparent"
                                      stroke="#475569"
                                      strokeWidth="8"
                                        strokeLinecap="round"
                                      strokeDasharray={`${2 * Math.PI * 42}`}
                                      strokeDashoffset={`${2 * Math.PI * 42 - (82 / 100) * (2 * Math.PI * 42)}`}
                                      />
                                    </svg>
                                  <span className="absolute text-[24px] leading-[32px] font-normal tracking-[-0.6px] text-[#0F172B]">
                                    82%
                                  </span>
                                  </div>

                                {/* Button */}
                                  <button
                                  onClick={() => router.push('/cveditor')}
                                  className="flex flex-row justify-center items-center px-[12px] py-[8px] w-[187px] h-[40px] bg-[#0F172A] rounded-[6px] hover:bg-[#1E293B] transition-colors"
                                  >
                                  <span className="text-[14px] leading-[24px] font-medium text-[#F8FAFC]">
                                    Improve CV for this Job
                                  </span>
                                  </button>
                                </div>

                              {/* --- RIGHT COLUMN (contained, scrolls if content overflows) --- */}
                              <div className="flex flex-col items-start gap-[33px] w-[258px] shrink-0 self-stretch min-h-0 overflow-y-auto">
                                {/* Strengths Section */}
                                <div className="flex flex-col items-start gap-[16px] w-full shrink-0">
                                  <h3 className="text-[12px] leading-[16px] uppercase font-normal text-[#62748E] m-0">
                                    Strengths
                                  </h3>
                                  <ul className="flex flex-col items-start gap-[8px] w-full p-0 m-0 list-none min-w-0">
                                    {[
                                      'Strong experience with React and Node.js',
                                      'Proficient in TypeScript development',
                                      'Experience with cloud platforms like AWS',
                                      'Solid understanding of SQL databases',
                                    ].map((text, i) => (
                                      <li key={i} className="flex flex-row items-start gap-[8px] w-full min-w-0">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                          <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                        </svg>
                                        <span className="text-[12px] leading-[16px] font-normal text-[#314158] break-words min-w-0">
                                          {text}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* Gaps Section */}
                                <div className="flex flex-col items-start gap-[16px] w-full shrink-0">
                                  <h3 className="text-[12px] leading-[16px] uppercase font-normal text-[#62748E] m-0">
                                    Gaps
                                  </h3>
                                  <ul className="flex flex-col items-start gap-[8px] w-full p-0 m-0 list-none min-w-0">
                                    {[
                                      'Experience with cloud platforms like AWS',
                                      'Solid understanding of SQL databases',
                                    ].map((text, i) => (
                                      <li key={i} className="flex flex-row items-start gap-[8px] w-full min-w-0">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                                          <circle cx="12" cy="12" r="10"></circle>
                                          <line x1="15" y1="9" x2="9" y2="15"></line>
                                          <line x1="9" y1="9" x2="15" y2="15"></line>
                                        </svg>
                                        <span className="text-[12px] leading-[16px] font-normal text-[#314158] break-words min-w-0">
                                          {text}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Right Column: Company & Highlights */}
                          <div className="w-full xl:w-auto xl:max-w-[320px] xl:min-w-[260px] 2xl:max-w-[360px] 2xl:min-w-[280px] shrink-0 space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6 xl:space-y-7 min-w-0">
                            {/* Company Overview Card */}
                            <div className="bg-white rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 xl:p-7 shadow-sm border border-gray-100 w-full max-w-full overflow-hidden">
                              <h3 className="font-bold text-gray-900 mb-2 sm:mb-3 md:mb-4 wrap-break-word" style={{ fontSize: "clamp(16px, 2vw, 20px)" }}>Company Overview</h3>
                              <p className="text-gray-600 leading-relaxed mb-3 sm:mb-4 wrap-break-word" style={{ fontSize: "clamp(12px, 1.4vw, 14px)", lineHeight: "1.6" }}>
                                {selectedJob.companyOverview}
                              </p>
                            </div>

                            {/* Quick Highlights Card */}
                            <div className="bg-white rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 xl:p-7 shadow-sm border border-gray-100 w-full max-w-full overflow-hidden">
                              <h3 className="font-bold text-gray-900 mb-3 sm:mb-4 md:mb-5 lg:mb-6 wrap-break-word" style={{ fontSize: "clamp(16px, 2vw, 20px)" }}>Quick Highlights</h3>
                              <div className="grid grid-cols-2 gap-x-2 sm:gap-x-3 md:gap-x-4 gap-y-3 sm:gap-y-4 md:gap-y-5 lg:gap-y-6">
                                <div className="min-w-0">
                                  <p className="text-gray-500 mb-1 uppercase tracking-wide wrap-break-word" style={{ fontSize: "clamp(9px, 1vw, 12px)" }}>Experience</p>
                                  <p className="font-medium text-gray-900 wrap-break-word" style={{ fontSize: "clamp(12px, 1.4vw, 14px)" }}>{selectedJob.experienceLevel.includes('Year') ? 'Mid-Senior' : selectedJob.experienceLevel}</p>
                                </div>
                                <div className="min-w-0">
                                  <p className="text-gray-500 mb-1 uppercase tracking-wide wrap-break-word" style={{ fontSize: "clamp(9px, 1vw, 12px)" }}>Mode</p>
                                  <p className="font-medium text-gray-900 wrap-break-word" style={{ fontSize: "clamp(12px, 1.4vw, 14px)" }}>{selectedJob.workMode.split(' ')[0]}</p>
                                </div>
                                <div className="min-w-0">
                                  <p className="text-gray-500 mb-1 uppercase tracking-wide wrap-break-word" style={{ fontSize: "clamp(9px, 1vw, 12px)" }}>Visa</p>
                                  <p className="font-medium text-gray-900 wrap-break-word" style={{ fontSize: "clamp(12px, 1.4vw, 14px)" }}>{selectedJob.visaAvailability === 'Available' ? 'Available' : 'Unavailable'}</p>
                                </div>
                                <div className="min-w-0">
                                  <p className="text-gray-500 mb-1 uppercase tracking-wide wrap-break-word" style={{ fontSize: "clamp(9px, 1vw, 12px)" }}>Applicants</p>
                                  <p className="font-medium text-gray-900 wrap-break-word" style={{ fontSize: "clamp(12px, 1.4vw, 14px)" }}>{selectedJob.applicantCount}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-transparent p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8 flex items-center justify-center min-h-[350px] sm:min-h-[400px] md:min-h-[450px] lg:min-h-[500px] flex-col gap-3 sm:gap-4 text-center min-w-0">
                      <div className="bg-white/50 rounded-full flex items-center justify-center shrink-0" style={{ width: "clamp(48px, 6vw, 64px)", height: "clamp(48px, 6vw, 64px)" }}>
                        <svg className="text-[#9095A1]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} style={{ width: "clamp(24px, 3vw, 32px)", height: "clamp(24px, 3vw, 32px)" }}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-medium text-gray-900 wrap-break-word" style={{ fontSize: "clamp(14px, 1.8vw, 18px)" }}>Select a job to view details</h3>
                        <p className="text-gray-500 mt-1 wrap-break-word" style={{ fontSize: "clamp(11px, 1.3vw, 14px)" }}>Click on any job card from the list to see full requirements and apply.</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </PageContainer>
      </main>

      {
        isScreeningModalOpen && selectedJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black bg-opacity-50" onClick={handleCloseModal} />
            <div
              className="bg-white rounded-lg shadow-xl overflow-y-auto z-10"
              style={{
                width: "600px",
                maxHeight: "85vh",
                borderRadius: "10px",
                boxShadow: "0 0 2px 0 rgba(23, 26, 31, 0.20), 0 0 1px 0 rgba(23, 26, 31, 0.07)"
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="px-6 pt-6 pb-2">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Quick Screening Questions</h2>
                <p className="text-base text-gray-700 mb-1">{selectedJob.title} — {selectedJob.company}</p>
                <p className="text-sm text-gray-600 mb-2">These quick questions help us understand if you are a good fit for the role</p>
              </div>

              {/* Questions */}
              <div className="px-6 pt-2 pb-6 space-y-8">
                {/* Question 1: Experience */}
                <div>
                  <label className="block text-base font-medium text-gray-900 mb-3">
                    Do you have at least 2 years of experience for this role?
                  </label>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setExperienceAnswer('yes')}
                      className={`px-6 py-2.5 rounded-lg border-2 transition-colors ${experienceAnswer === 'yes'
                        ? 'border-blue-500 bg-blue-50 text-blue-600 font-medium'
                        : 'border-blue-200 bg-white text-gray-900 hover:border-blue-300'
                        }`}
                    >
                      Yes
                    </button>
                    <button
                      onClick={() => setExperienceAnswer('no')}
                      className={`px-6 py-2.5 rounded-lg border-2 transition-colors ${experienceAnswer === 'no'
                        ? 'border-blue-500 bg-blue-50 text-blue-600 font-medium'
                        : 'border-blue-200 bg-white text-gray-900 hover:border-blue-300'
                        }`}
                    >
                      No
                    </button>
                  </div>
                </div>

                {/* Question 2: Night Shift */}
                <div>
                  <label className="block text-base font-medium text-gray-900 mb-3">
                    Are you willing to work in Night Shift?
                  </label>
                  <div className="relative">
                    <select
                      value={nightShiftValue}
                      onChange={(e) => setNightShiftValue(e.target.value)}
                      onFocus={() => setNightShiftFocused(true)}
                      onBlur={() => setNightShiftFocused(false)}
                      className={`w-full px-4 py-2.5 rounded-lg border-2 appearance-none bg-white text-gray-900 ${nightShiftFocused ? 'border-blue-500' : 'border-blue-200'
                        } focus:outline-none focus:ring-2 focus:ring-blue-200`}
                    >
                      <option value="">Select an option</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                      <option value="maybe">Maybe</option>
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Question 3: Excel Proficiency */}
                <div>
                  <label className="block text-base font-medium text-gray-900 mb-3">
                    Rate your proficiency in Excel
                  </label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Beginner</span>
                      <span className="text-sm text-gray-600">Expert</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={excelProficiency}
                      onChange={(e) => setExcelProficiency(Number(e.target.value))}
                      className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
                      style={{
                        background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${excelProficiency}%, #e0e7ff ${excelProficiency}%, #e0e7ff 100%)`
                      }}
                    />
                    <p className="text-sm text-blue-600 font-medium">
                      Current selection: {excelProficiency < 50 ? 'Beginner' : 'Expert'}
                    </p>
                  </div>
                </div>

                {/* Question 4: Joining Availability */}
                <div>
                  <label className="block text-base font-medium text-gray-900 mb-3">
                    How soon can you join?
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Immediate', '15 Days', '30 Days', '60 Days'].map((option) => (
                      <button
                        key={option}
                        onClick={() => setJoiningAvailability(option)}
                        className={`px-4 py-2.5 rounded-lg border-2 transition-colors ${joiningAvailability === option
                          ? 'border-blue-500 bg-blue-50 text-blue-600 font-medium'
                          : 'border-blue-200 bg-white text-gray-900 hover:border-blue-300'
                          }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-gray-200 flex justify-between items-center">
                <button
                  onClick={handleCloseModal}
                  className="px-4 py-2 text-blue-600 font-medium hover:text-blue-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitScreening}
                  className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
                >
                  Submit & Continue
                </button>
              </div>
            </div>
          </div>
        )
      }

      {/* Application Success Modal */}
      {
        selectedJob && (
          <ApplicationSuccessModal
            isOpen={isSuccessModalOpen}
            onClose={handleCloseSuccessModal}
            jobTitle={selectedJob.title}
            company={selectedJob.company}
            appliedDate={formatDate(new Date())}
            jobId={selectedJob.id}
          />
        )
      }

      <Footer />
    </div >
  )
}

export default DashboardPage
