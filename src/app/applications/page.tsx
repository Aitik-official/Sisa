'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import Footer from '../../components/common/Footer';
import PageContainer from '../../components/layout/PageContainer';
import { dummyApplications } from '@/lib/dummy-data';

type TabType = 'applications' | 'interviews';

interface Application {
  id: string;
  jobTitle: string;
  company: string;
  status: 'Under Review' | 'Submitted' | 'Shortlisted' | 'Selected' | 'Rejected';
  appliedDate: string;
  matchScore: number;
}

interface InterviewItem {
  id: string;
  company: string;
  jobTitle: string;
  round: string;
  dateTime: string;
  mode: 'Online' | 'Onsite';
  status: 'Scheduled' | 'Rescheduled' | 'Completed' | 'Cancelled';
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Under Review':
      return 'bg-blue-100 text-blue-700';
    case 'Submitted':
      return 'bg-gray-100 text-gray-700';
    case 'Shortlisted':
      return 'bg-purple-100 text-purple-700';
    case 'Selected':
      return 'bg-green-100 text-green-700';
    case 'Rejected':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
};

const STATUS_OPTIONS = ['All', 'Under Review', 'Submitted', 'Shortlisted', 'Selected', 'Rejected'];
const DATE_OPTIONS = ['All Time', 'Last 7 Days', 'Last 30 Days', 'Last 3 Months', 'Last 6 Months', 'Last Year'];

const dummyUpcomingInterviews: InterviewItem[] = [
  { id: 'i1', company: 'TechFlow Systems', jobTitle: 'Senior Frontend Engineer', round: 'Technical Architecture Round', dateTime: 'Oct 24, 2024 · 10:30 AM – 11:30 AM', mode: 'Online', status: 'Scheduled' },
  { id: 'i2', company: 'NovaLabs AI', jobTitle: 'ML Engineer', round: 'Final Hiring Manager Round', dateTime: 'Oct 28, 2024 · 3:00 PM – 4:00 PM', mode: 'Onsite', status: 'Rescheduled' },
];
const dummyPastInterviews: InterviewItem[] = [
  { id: 'i3', company: 'CloudSphere', jobTitle: 'Backend Engineer', round: 'System Design Round', dateTime: 'Oct 12, 2024 · 5:00 PM – 6:00 PM', mode: 'Online', status: 'Completed' },
  { id: 'i4', company: 'PixelCraft Studio', jobTitle: 'Product Designer', round: 'Portfolio Discussion', dateTime: 'Oct 05, 2024 · 11:00 AM – 12:00 PM', mode: 'Online', status: 'Cancelled' },
];

export default function ApplicationsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<TabType>(() =>
    searchParams.get('tab') === 'interviews' ? 'interviews' : 'applications'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('All Time');
  const [displayedApplicationsCount, setDisplayedApplicationsCount] = useState(6);

  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    loadApplications();
  }, []);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'interviews') setActiveTab('interviews');
    else if (tab === 'applications') setActiveTab('applications');
  }, [searchParams]);

  const loadApplications = async () => {
    const candidateId = sessionStorage.getItem('candidateId');
    if (!candidateId) {
      setApplications(dummyApplications);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/applications/${candidateId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success && result.data) {
          setApplications(result.data);
        } else {
          setApplications(dummyApplications);
        }
      } else {
        setApplications(dummyApplications);
      }
    } catch (error) {
      console.error('Error loading applications:', error);
      setApplications(dummyApplications);
    } finally {
      setLoading(false);
    }
  };

  const filteredApplications = applications.filter(app => {
    const matchesSearch = searchQuery === '' ||
      app.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.company.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const displayedApps = filteredApplications.slice(0, displayedApplicationsCount);

  const handleLoadMore = () => {
    setDisplayedApplicationsCount(prev => prev + 6);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const renderApplicationCard = (application: Application) => {
    return (
      <div
        key={application.id}
        className="w-full h-full p-6 rounded-2xl bg-white border border-gray-200 relative flex flex-col shadow-sm"
      >
        {/* Job Title */}
        <h3 className="text-xl font-medium text-gray-900 mb-2">{application.jobTitle}</h3>

        {/* Company Name */}
        <p className="text-sm text-gray-500 mt-1">{application.company}</p>

        {/* Application Status Badge */}
        <div className="mt-3 mb-2">
          <span className={`inline-block px-3 py-1.5 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
            {application.status}
          </span>
        </div>

        {/* Applied Date & Match Score */}
        <div className="flex flex-col gap-1 text-sm text-gray-600">
          <p>Applied: {formatDate(application.appliedDate)}</p>
          <p>Match Score: {application.matchScore}%</p>
        </div>

        {/* View Status Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/applications/${application.id}`);
          }}
          className="mt-5 w-full py-3 rounded-lg text-white font-normal hover:opacity-90 transition-opacity duration-200 active:scale-98"
          style={{ backgroundColor: '#28A8E1' }}
        >
          View Status
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "linear-gradient(135deg, #e0f2fe 0%, #ecf7fd 12%, #fafbfb 30%, #fdf6f0 55%, #fef5ed 85%, #fef5ed 100%)" }}>


      <main className="grow overflow-x-hidden">
        <PageContainer className="py-6 sm:py-8 lg:py-10">
          <div className="space-y-5">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="min-w-0">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-1 tracking-tight">My Applications</h1>
                <p className="text-gray-500 font-medium">Track and manage your dream job opportunities</p>
              </div>
            </div>

            {/* Tab switcher */}
            <div className="flex gap-1 p-1 rounded-xl bg-gray-100 border border-gray-100 w-fit">
              <button
                type="button"
                onClick={() => setActiveTab('applications')}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'applications'
                    ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Applications
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('interviews')}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'interviews'
                    ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Interviews
              </button>
            </div>

            {/* Applications tab content */}
            {activeTab === 'applications' && (
            <>
            {/* Search and Filters */}
            <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-6 border border-gray-100">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search Bar */}
              <div className="flex-1 relative group">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by job title or company"
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none font-medium text-gray-900"
                />
              </div>

              {/* Status Filter */}
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full md:w-auto px-5 py-3 pr-10 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none font-medium text-gray-900 appearance-none cursor-pointer"
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      Status: {status}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>

              {/* Date Filter */}
              <div className="relative">
                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="w-full md:w-auto px-5 py-3 pr-12 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none font-medium text-gray-900 appearance-none cursor-pointer"
                >
                  {DATE_OPTIONS.map((date) => (
                    <option key={date} value={date}>
                      Date: {date}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none flex items-center gap-1.5">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>
            </div>

            {/* Applications Grid */}
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="text-gray-500">Loading applications...</div>
              </div>
            ) : displayedApps.length > 0 ? (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {displayedApps.map((application) => renderApplicationCard(application))}
                </div>

                {displayedApplicationsCount < filteredApplications.length && (
                  <div className="flex justify-center pt-2">
                    <button
                      onClick={handleLoadMore}
                      className="px-10 py-4 bg-white border border-gray-100 text-gray-900 font-bold rounded-2xl shadow-sm hover:bg-gray-50 hover:shadow-md active:scale-95 transition-all duration-300"
                    >
                      Load More Applications
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-20 text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="8" y1="13" x2="16" y2="13"></line>
                  <line x1="8" y1="17" x2="16" y2="17"></line>
                  <line x1="8" y1="9" x2="10" y2="9"></line>
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">No applications found</h2>
              <p className="text-gray-500 max-w-sm mx-auto">We couldn't find any applications matching your search or filters.</p>
              </div>
            )}
            </>
            )}

            {/* Interviews tab content */}
            {activeTab === 'interviews' && (
              <div className="space-y-8">
                {/* Upcoming Interviews */}
                <section>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Interviews</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {dummyUpcomingInterviews.map((item) => (
                      <div
                        key={item.id}
                        className="w-full h-full p-6 rounded-2xl bg-white border border-gray-200 relative flex flex-col shadow-sm"
                      >
                        <h3 className="text-xl font-medium text-gray-900 mb-2">{item.jobTitle}</h3>
                        <p className="text-sm text-gray-500 mt-1">{item.company}</p>
                        <div className="mt-3 mb-2">
                          <span className={`inline-block px-3 py-1.5 rounded-full text-sm font-medium ${
                            item.status === 'Rescheduled' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                          }`}>
                            {item.status}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 text-sm text-gray-600">
                          <p>Round: {item.round}</p>
                          <p>Date &amp; Time: {item.dateTime}</p>
                          <p>Mode: {item.mode}</p>
                        </div>
                        <div className="mt-5 flex gap-2">
                          <button
                            type="button"
                            onClick={() => router.push(`/interviews/${item.id}`)}
                            className="flex-1 py-3 rounded-lg text-sm font-medium border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
                          >
                            View Details
                          </button>
                          <button
                            type="button"
                            onClick={() => router.push(`/interviews/${item.id}`)}
                            className="flex-1 py-3 rounded-lg text-white font-normal hover:opacity-90 transition-opacity duration-200"
                            style={{ backgroundColor: '#28A8E1' }}
                          >
                            Join Interview
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Past Interviews */}
                <section>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Past Interviews</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {dummyPastInterviews.map((item) => (
                      <div
                        key={item.id}
                        className="w-full h-full p-6 rounded-2xl bg-white border border-gray-200 relative flex flex-col shadow-sm"
                      >
                        <h3 className="text-xl font-medium text-gray-900 mb-2">{item.jobTitle}</h3>
                        <p className="text-sm text-gray-500 mt-1">{item.company}</p>
                        <div className="mt-3 mb-2">
                          <span className={`inline-block px-3 py-1.5 rounded-full text-sm font-medium ${
                            item.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {item.status}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1 text-sm text-gray-600">
                          <p>Round: {item.round}</p>
                          <p>Date &amp; Time: {item.dateTime}</p>
                          <p>Mode: {item.mode}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => router.push(`/interviews/${item.id}`)}
                          className="mt-5 w-full py-3 rounded-lg text-white font-normal hover:opacity-90 transition-opacity duration-200"
                          style={{ backgroundColor: '#28A8E1' }}
                        >
                          View Details
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}
          </div>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
