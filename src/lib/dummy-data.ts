/**
 * Central dummy/mock data for the Job Portal.
 * All shapes match the parameters and types used in pages and API responses.
 *
 * Exports:
 * - Dashboard: dummyDashboardData, dummyCvAnalysis, dummyDashboardJobs, dummyRecommendedCourses, dummyProfileCompleteness
 * - Explore jobs: dummyJobListings, JobListing, workModeOptions, salaryRangeOptions, industryOptions
 * - Applications: dummyApplications, dummyApplicationDetail, dummyTimelineEvents, dummyCommunicationUpdatesEmail/WhatsApp, STATUS_OPTIONS, DATE_OPTIONS
 * - Courses: dummyCoursesList, dummyCourseDetail (with instructor, modules, reviews)
 * - Notifications: dummyNotificationsPage
 * - Super admin: dummyCandidates, dummyCandidateDetail, dummyCandidatesPagination
 */

import type { ProfileCompletenessResponse, ProfileSectionStatus } from "./profile-completion";

// =============================================================================
// DASHBOARD (candidate-dashboard/page.tsx, GET /cv/dashboard/:candidateId)
// =============================================================================

export interface DashboardDataProfile {
  fullName: string;
  email: string;
  profilePhotoUrl: string | null;
  profileCompleteness: number;
}

export interface DashboardDataStats {
  totalApplications: number;
  activeApplications: number;
  interviews: number;
  savedJobs: number;
  profileCompleteness: number;
  cvScore: number;
  marketFit: number;
}

export interface DashboardApplicationStatusItem {
  label: string;
  value: number;
  color: string;
}

export interface DashboardNotification {
  id: string;
  text: string;
  time: string;
  type: string;
}

export interface DashboardRecentApplication {
  id: string;
  jobTitle: string;
  company: string;
  status: string;
  appliedAt: string;
  matchScore: number | null;
}

export interface DashboardTopSkill {
  name: string;
  proficiency: string;
}

export interface DashboardSavedJob {
  id: string;
  title: string;
  company: string;
  location: string | null;
  savedAt: string;
}

export interface DashboardData {
  profile: DashboardDataProfile;
  stats: DashboardDataStats;
  applicationStatus: DashboardApplicationStatusItem[];
  notifications: DashboardNotification[];
  recentApplications: DashboardRecentApplication[];
  topSkills: DashboardTopSkill[];
  savedJobs: DashboardSavedJob[];
}

export const dummyDashboardData: DashboardData = {
  profile: {
    fullName: "Alex Johnson",
    email: "alex.johnson@example.com",
    profilePhotoUrl: null,
    profileCompleteness: 75,
  },
  stats: {
    totalApplications: 12,
    activeApplications: 4,
    interviews: 2,
    savedJobs: 5,
    profileCompleteness: 75,
    cvScore: 82,
    marketFit: 78,
  },
  applicationStatus: [
    { label: "Applied", value: 4, color: "#FACC15" },
    { label: "Under Review", value: 2, color: "#3B82F6" },
    { label: "Shortlisted", value: 1, color: "#EC4899" },
    { label: "Assessment", value: 0, color: "#8B5CF6" },
    { label: "Interview", value: 2, color: "#10B981" },
    { label: "Final Decision", value: 0, color: "#F59E0B" },
    { label: "Selected", value: 1, color: "#059669" },
    { label: "Rejected", value: 3, color: "#EF4444" },
  ],
  notifications: [
    { id: "n1", text: "3 new jobs match your profile", time: "2 hours ago", type: "job" },
    { id: "n2", text: "Application for Product Manager updated to Under Review", time: "1 day ago", type: "application" },
    { id: "n3", text: "Interview scheduled with Tech Solutions", time: "2 days ago", type: "interview" },
  ],
  recentApplications: [
    { id: "ra1", jobTitle: "Senior Frontend Developer", company: "SAASA Tech", status: "Selected", appliedAt: "2024-08-10", matchScore: 92 },
    { id: "ra2", jobTitle: "Full Stack Engineer", company: "CloudCorp", status: "Under Review", appliedAt: "2024-08-15", matchScore: 88 },
  ],
  topSkills: [
    { name: "React", proficiency: "Advanced" },
    { name: "TypeScript", proficiency: "Intermediate" },
    { name: "Node.js", proficiency: "Intermediate" },
  ],
  savedJobs: [
    { id: "sj1", title: "Backend Developer", company: "DataFlow Inc", location: "Remote", savedAt: "2024-08-01" },
    { id: "sj2", title: "DevOps Engineer", company: "ScaleUp", location: "Berlin", savedAt: "2024-08-05" },
  ],
};

// CV Analysis (GET /cv-analysis/:candidateId)
export const dummyCvAnalysis = {
  cv_score: 82,
  skills_level: "Intermediate",
  experience_level: "Mid-Senior",
  education_level: "Bachelor",
};

// Dashboard jobs list (GET /jobs?limit=N) – shape used by candidate-dashboard
export interface DashboardJobItem {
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
}

export const dummyDashboardJobs: DashboardJobItem[] = [
  {
    id: "job1",
    title: "Senior Frontend Developer",
    company: "SAASA Tech Solutions",
    location: "New York, NY",
    salaryMin: 120000,
    salaryMax: 160000,
    salaryCurrency: "USD",
    employmentType: "Full-time",
    workMode: "Remote",
    postedAt: new Date().toISOString(),
    matchScore: 92,
  },
  {
    id: "job2",
    title: "Full Stack Engineer",
    company: "CloudCorp",
    location: "San Francisco, CA",
    salaryMin: 140000,
    salaryMax: 180000,
    salaryCurrency: "USD",
    employmentType: "Full-time",
    workMode: "Hybrid",
    postedAt: new Date(Date.now() - 86400000).toISOString(),
    matchScore: 88,
  },
  {
    id: "job3",
    title: "React Developer",
    company: "StartupXYZ",
    location: null,
    salaryMin: 90000,
    salaryMax: 120000,
    salaryCurrency: "USD",
    employmentType: "Full-time",
    workMode: "Remote",
    postedAt: new Date(Date.now() - 172800000).toISOString(),
    matchScore: 85,
  },
];

// Recommended courses (dashboard carousel)
export interface RecommendedCourseItem {
  id: string;
  title: string;
  provider: string;
  duration: string;
  level: string;
  rating?: number;
  imageUrl?: string;
}

export const dummyRecommendedCourses: RecommendedCourseItem[] = [
  { id: "1", title: "Advanced React Development", provider: "Udemy", duration: "12 hours", level: "Intermediate", rating: 4.8 },
  { id: "2", title: "Node.js Backend Mastery", provider: "Coursera", duration: "8 weeks", level: "Advanced", rating: 4.6 },
  { id: "3", title: "AWS Cloud Practitioner", provider: "AWS Training", duration: "20 hours", level: "Beginner", rating: 4.9 },
  { id: "4", title: "Docker & Kubernetes", provider: "Pluralsight", duration: "15 hours", level: "Intermediate", rating: 4.7 },
  { id: "5", title: "TypeScript Fundamentals", provider: "FreeCodeCamp", duration: "10 hours", level: "Beginner", rating: 4.5 },
];

// =============================================================================
// PROFILE COMPLETENESS (GET /profile/completeness/:candidateId)
// =============================================================================

export const dummyProfileCompleteness: ProfileCompletenessResponse = {
  candidateId: "cand-dummy-1",
  percentage: 75,
  completedSections: ["basicInformation", "education", "skills"],
  missingSections: ["summary", "languages", "projects", "portfolioLinks", "careerPreferences", "visaWorkAuthorization", "vaccination", "resume"],
  sections: [
    { key: "basicInformation", label: "Basic Information", completionRule: "all", schemaFields: ["firstName", "lastName", "email"], requiredFields: ["firstName", "lastName", "email"], missingFields: [], isComplete: true },
    { key: "education", label: "Education", completionRule: "atLeastOne", schemaFields: ["degree", "institution"], requiredFields: [], missingFields: [], isComplete: true },
    { key: "skills", label: "Skills", completionRule: "atLeastOne", schemaFields: ["skills"], requiredFields: [], missingFields: [], isComplete: true },
    { key: "summary", label: "Summary", completionRule: "all", schemaFields: ["summary"], requiredFields: ["summary"], missingFields: ["summary"], isComplete: false },
  ] as ProfileSectionStatus[],
};

// =============================================================================
// EXPLORE JOBS (explore-jobs/page.tsx, GET /jobs)
// =============================================================================

export interface JobListing {
  id: number | string;
  title: string;
  company: string;
  logo: string;
  location: string;
  salary: string;
  type: string;
  skills: string[];
  match: string;
  timeAgo: string;
  isHighlighted?: boolean;
  description: string;
  responsibilities: string[];
  requiredSkills: string[];
  niceToHaveSkills?: string[];
  companyOverview: string;
  experienceLevel: string;
  department?: string;
  workMode: string;
  industry: string;
  visaAvailability: string;
  applicantCount: string;
  postedDate: string;
  strengths?: string[];
  gaps?: string[];
}

export const dummyJobListings: JobListing[] = [
  {
    id: "job1",
    title: "Senior Frontend Developer",
    company: "SAASA Tech Solutions",
    logo: "",
    location: "New York, NY",
    salary: "$120k - $160k/year",
    type: "Full-time",
    skills: ["React", "TypeScript", "Node.js"],
    match: "92%",
    timeAgo: "2 days ago",
    description: "Build and maintain high-quality web applications.",
    responsibilities: ["Develop React components", "Collaborate with design team", "Mentor junior developers"],
    requiredSkills: ["React", "TypeScript", "5+ years experience"],
    companyOverview: "SAASA is a leading tech company focused on career solutions.",
    experienceLevel: "5+ Years",
    workMode: "Remote",
    industry: "Technology",
    visaAvailability: "Sponsorship available",
    applicantCount: "24 applicants",
    postedDate: "2024-08-01",
  },
  {
    id: "job2",
    title: "Full Stack Engineer",
    company: "CloudCorp",
    logo: "",
    location: "San Francisco, CA",
    salary: "$140k - $180k/year",
    type: "Full-time",
    skills: ["Node.js", "Python", "AWS"],
    match: "88%",
    timeAgo: "1 day ago",
    description: "Design and implement scalable backend systems.",
    responsibilities: ["API development", "Database design", "Cloud deployment"],
    requiredSkills: ["Node.js", "REST APIs", "AWS"],
    companyOverview: "CloudCorp provides cloud infrastructure solutions.",
    experienceLevel: "3+ Years",
    workMode: "Hybrid",
    industry: "Technology",
    visaAvailability: "No sponsorship",
    applicantCount: "15 applicants",
    postedDate: "2024-08-02",
  },
  {
    id: "job3",
    title: "React Developer",
    company: "StartupXYZ",
    logo: "",
    location: "Austin, TX",
    salary: "$95k - $130k/year",
    type: "Full-time",
    skills: ["React", "JavaScript", "CSS"],
    match: "85%",
    timeAgo: "3 days ago",
    description: "Create responsive and accessible user interfaces.",
    responsibilities: ["Build React components", "Integrate APIs", "Code reviews"],
    requiredSkills: ["React", "ES6+", "2+ years experience"],
    companyOverview: "StartupXYZ is a fast-growing product company.",
    experienceLevel: "2+ Years",
    workMode: "Remote",
    industry: "Technology",
    visaAvailability: "Sponsorship available",
    applicantCount: "32 applicants",
    postedDate: "2024-07-30",
  },
  {
    id: "job4",
    title: "Backend Developer",
    company: "DataFlow Inc",
    logo: "",
    location: "Seattle, WA",
    salary: "$130k - $170k/year",
    type: "Full-time",
    skills: ["Java", "Spring Boot", "Kafka"],
    match: "82%",
    timeAgo: "4 days ago",
    description: "Develop and maintain high-throughput data pipelines.",
    responsibilities: ["Design APIs", "Optimize performance", "Mentor juniors"],
    requiredSkills: ["Java", "Microservices", "4+ years experience"],
    companyOverview: "DataFlow Inc powers real-time analytics for enterprises.",
    experienceLevel: "4+ Years",
    workMode: "Hybrid",
    industry: "Technology",
    visaAvailability: "No sponsorship",
    applicantCount: "18 applicants",
    postedDate: "2024-07-29",
  },
  {
    id: "job5",
    title: "DevOps Engineer",
    company: "ScaleOps",
    logo: "",
    location: "Denver, CO",
    salary: "$115k - $155k/year",
    type: "Full-time",
    skills: ["Kubernetes", "Terraform", "AWS", "CI/CD"],
    match: "90%",
    timeAgo: "5 hours ago",
    description: "Own CI/CD and cloud infrastructure for multiple products.",
    responsibilities: ["Manage Kubernetes clusters", "Automate deployments", "Monitor systems"],
    requiredSkills: ["K8s", "Terraform", "Linux", "3+ years experience"],
    companyOverview: "ScaleOps helps companies scale their infrastructure.",
    experienceLevel: "3+ Years",
    workMode: "Remote",
    industry: "Technology",
    visaAvailability: "Sponsorship available",
    applicantCount: "12 applicants",
    postedDate: "2024-08-03",
  },
  {
    id: "job6",
    title: "Product Manager",
    company: "ProductLabs",
    logo: "",
    location: "Boston, MA",
    salary: "$135k - $175k/year",
    type: "Full-time",
    skills: ["Product strategy", "Agile", "User research"],
    match: "78%",
    timeAgo: "1 week ago",
    description: "Drive product roadmap and work with engineering and design.",
    responsibilities: ["Define requirements", "Prioritize backlog", "Stakeholder communication"],
    requiredSkills: ["Product management", "Agile/Scrum", "5+ years experience"],
    companyOverview: "ProductLabs builds B2B SaaS products.",
    experienceLevel: "5+ Years",
    workMode: "On-site",
    industry: "Technology",
    visaAvailability: "No sponsorship",
    applicantCount: "28 applicants",
    postedDate: "2024-07-27",
  },
  {
    id: "job7",
    title: "Data Scientist",
    company: "AI Ventures",
    logo: "",
    location: "Chicago, IL",
    salary: "$125k - $165k/year",
    type: "Full-time",
    skills: ["Python", "ML", "SQL", "TensorFlow"],
    match: "87%",
    timeAgo: "2 days ago",
    description: "Build ML models and analyze large datasets.",
    responsibilities: ["Develop models", "A/B testing", "Present insights"],
    requiredSkills: ["Python", "Machine Learning", "Statistics", "3+ years"],
    companyOverview: "AI Ventures applies AI to healthcare and finance.",
    experienceLevel: "3+ Years",
    workMode: "Hybrid",
    industry: "Technology",
    visaAvailability: "Sponsorship available",
    applicantCount: "21 applicants",
    postedDate: "2024-08-01",
  },
  {
    id: "job8",
    title: "UX Designer",
    company: "DesignStudio Co",
    logo: "",
    location: "Portland, OR",
    salary: "$100k - $140k/year",
    type: "Full-time",
    skills: ["Figma", "User research", "Prototyping"],
    match: "84%",
    timeAgo: "6 days ago",
    description: "Design intuitive experiences for web and mobile products.",
    responsibilities: ["Create wireframes", "Conduct usability tests", "Design systems"],
    requiredSkills: ["Figma", "UX principles", "4+ years experience"],
    companyOverview: "DesignStudio Co is a design-led product agency.",
    experienceLevel: "4+ Years",
    workMode: "Remote",
    industry: "Technology",
    visaAvailability: "No sponsorship",
    applicantCount: "19 applicants",
    postedDate: "2024-07-28",
  },
  {
    id: "job9",
    title: "QA Engineer",
    company: "QualityFirst",
    logo: "",
    location: "Atlanta, GA",
    salary: "$85k - $115k/year",
    type: "Full-time",
    skills: ["Selenium", "Java", "Test automation"],
    match: "80%",
    timeAgo: "3 days ago",
    description: "Ensure quality of web and mobile applications.",
    responsibilities: ["Write test plans", "Automate tests", "Bug reporting"],
    requiredSkills: ["Test automation", "Java or Python", "2+ years experience"],
    companyOverview: "QualityFirst provides QA services to tech companies.",
    experienceLevel: "2+ Years",
    workMode: "Hybrid",
    industry: "Technology",
    visaAvailability: "No sponsorship",
    applicantCount: "14 applicants",
    postedDate: "2024-07-30",
  },
  {
    id: "job10",
    title: "Mobile Developer (React Native)",
    company: "AppWorks",
    logo: "",
    location: "Miami, FL",
    salary: "$110k - $150k/year",
    type: "Full-time",
    skills: ["React Native", "TypeScript", "iOS", "Android"],
    match: "86%",
    timeAgo: "4 hours ago",
    description: "Build cross-platform mobile apps for millions of users.",
    responsibilities: ["Develop features", "Performance optimization", "Release management"],
    requiredSkills: ["React Native", "JavaScript/TypeScript", "3+ years experience"],
    companyOverview: "AppWorks creates consumer and enterprise mobile apps.",
    experienceLevel: "3+ Years",
    workMode: "Remote",
    industry: "Technology",
    visaAvailability: "Sponsorship available",
    applicantCount: "9 applicants",
    postedDate: "2024-08-03",
  },
  {
    id: "job11",
    title: "Security Engineer",
    company: "SecureNet",
    logo: "",
    location: "Washington, DC",
    salary: "$140k - $190k/year",
    type: "Full-time",
    skills: ["Security audits", "Penetration testing", "Compliance"],
    match: "91%",
    timeAgo: "1 day ago",
    description: "Protect systems and data through security best practices.",
    responsibilities: ["Security assessments", "Incident response", "Policy design"],
    requiredSkills: ["Security certifications", "5+ years experience", "Cloud security"],
    companyOverview: "SecureNet secures critical infrastructure and enterprises.",
    experienceLevel: "5+ Years",
    workMode: "Hybrid",
    industry: "Technology",
    visaAvailability: "No sponsorship",
    applicantCount: "11 applicants",
    postedDate: "2024-08-02",
  },
  {
    id: "job12",
    title: "Technical Writer",
    company: "DocTech",
    logo: "",
    location: "Minneapolis, MN",
    salary: "$75k - $100k/year",
    type: "Contract",
    skills: ["Technical writing", "API docs", "Markdown"],
    match: "79%",
    timeAgo: "1 week ago",
    description: "Create clear documentation for developers and users.",
    responsibilities: ["API documentation", "Tutorials", "Release notes"],
    requiredSkills: ["Technical writing", "Developer tools", "2+ years experience"],
    companyOverview: "DocTech produces documentation for SaaS products.",
    experienceLevel: "2+ Years",
    workMode: "Remote",
    industry: "Technology",
    visaAvailability: "N/A",
    applicantCount: "22 applicants",
    postedDate: "2024-07-26",
  },
  {
    id: "job13",
    title: "ML Engineer",
    company: "DeepMind Labs",
    logo: "",
    location: "San Diego, CA",
    salary: "$150k - $200k/year",
    type: "Full-time",
    skills: ["PyTorch", "Python", "NLP", "MLOps"],
    match: "89%",
    timeAgo: "2 days ago",
    description: "Deploy and scale machine learning models in production.",
    responsibilities: ["Model training", "Pipeline design", "Monitoring"],
    requiredSkills: ["ML frameworks", "Python", "4+ years experience"],
    companyOverview: "DeepMind Labs builds AI products for enterprises.",
    experienceLevel: "4+ Years",
    workMode: "Remote",
    industry: "Technology",
    visaAvailability: "Sponsorship available",
    applicantCount: "16 applicants",
    postedDate: "2024-08-01",
  },
  {
    id: "job14",
    title: "Frontend Lead",
    company: "WebScale",
    logo: "",
    location: "Phoenix, AZ",
    salary: "$145k - $185k/year",
    type: "Full-time",
    skills: ["React", "Architecture", "Team leadership"],
    match: "93%",
    timeAgo: "5 days ago",
    description: "Lead frontend team and set technical direction.",
    responsibilities: ["Technical decisions", "Mentoring", "Code quality"],
    requiredSkills: ["React", "7+ years", "Leadership experience"],
    companyOverview: "WebScale is a platform for e-commerce brands.",
    experienceLevel: "7+ Years",
    workMode: "Hybrid",
    industry: "Technology",
    visaAvailability: "No sponsorship",
    applicantCount: "8 applicants",
    postedDate: "2024-07-29",
  },
  {
    id: "job15",
    title: "Junior Software Engineer",
    company: "GrowthTech",
    logo: "",
    location: "Dallas, TX",
    salary: "$70k - $95k/year",
    type: "Full-time",
    skills: ["JavaScript", "React", "Git"],
    match: "76%",
    timeAgo: "4 days ago",
    description: "Learn and contribute to full-stack product development.",
    responsibilities: ["Implement features", "Write tests", "Participate in reviews"],
    requiredSkills: ["CS degree or bootcamp", "0-2 years experience", "Eagerness to learn"],
    companyOverview: "GrowthTech hires and grows early-career engineers.",
    experienceLevel: "0-2 Years",
    workMode: "On-site",
    industry: "Technology",
    visaAvailability: "Sponsorship available",
    applicantCount: "45 applicants",
    postedDate: "2024-07-30",
  },
];

// =============================================================================
// APPLICATIONS (applications/page.tsx, GET /applications/:candidateId)
// =============================================================================

export type ApplicationStatus = "Under Review" | "Submitted" | "Shortlisted" | "Selected" | "Rejected";

export interface Application {
  id: string;
  jobTitle: string;
  company: string;
  status: ApplicationStatus;
  appliedDate: string;
  matchScore: number;
}

export const dummyApplications: Application[] = [
  { id: "app1", jobTitle: "Senior Frontend Developer", company: "SAASA Tech Solutions", status: "Selected", appliedDate: "2024-08-10", matchScore: 92 },
  { id: "app2", jobTitle: "Full Stack Engineer", company: "CloudCorp", status: "Under Review", appliedDate: "2024-08-15", matchScore: 88 },
  { id: "app3", jobTitle: "React Developer", company: "StartupXYZ", status: "Shortlisted", appliedDate: "2024-08-12", matchScore: 85 },
  { id: "app4", jobTitle: "Backend Developer", company: "DataFlow Inc", status: "Rejected", appliedDate: "2024-08-01", matchScore: 72 },
];

export const STATUS_OPTIONS = ["All", "Under Review", "Submitted", "Shortlisted", "Selected", "Rejected"] as const;
export const DATE_OPTIONS = ["All Time", "Last 7 Days", "Last 30 Days", "Last 3 Months", "Last 6 Months", "Last Year"] as const;

// =============================================================================
// APPLICATION DETAIL (applications/[id]/page.tsx)
// =============================================================================

export interface TimelineEvent {
  id: string;
  status: string;
  date: string;
  time: string;
  description: string;
  icon: "document" | "review" | "star" | "check" | "x";
  completed: boolean;
}

export interface CommunicationUpdate {
  id: string;
  type: "email" | "whatsapp";
  title: string;
  date: string;
  time: string;
  preview: string;
}

export interface ApplicationDetailData {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  status: string;
  workMode: string;
  experience: string;
}

export const dummyApplicationDetail: ApplicationDetailData = {
  id: "1",
  jobTitle: "Senior Frontend Developer",
  company: "SAASA Tech Solutions",
  location: "New York, NY",
  status: "Selected",
  workMode: "Remote",
  experience: "5+ Years",
};

export const dummyTimelineEvents: TimelineEvent[] = [
  { id: "1", status: "Submitted", date: "August 10, 2024", time: "09:30 AM", description: "Your application has been successfully sent.", icon: "document", completed: true },
  { id: "2", status: "Under Review", date: "August 12, 2024", time: "11:00 AM", description: "The hiring team is actively reviewing your profile.", icon: "review", completed: true },
  { id: "3", status: "Shortlisted", date: "August 15, 2024", time: "02:00 PM", description: "You have been shortlisted for the next stage.", icon: "star", completed: true },
  { id: "4", status: "Selected", date: "August 20, 2024", time: "10:00 AM", description: "You have been selected. An offer letter will be sent shortly.", icon: "check", completed: true },
];

export const dummyCommunicationUpdatesEmail: CommunicationUpdate[] = [
  { id: "1", type: "email", title: "Application Submitted", date: "August 10, 2024", time: "09:35 AM", preview: "Submitted: Senior Frontend Developer. Thank you for your application..." },
  { id: "2", type: "email", title: "Update: Your Application Status", date: "August 12, 2024", time: "11:05 AM", preview: "Your application is now under review..." },
];

export const dummyCommunicationUpdatesWhatsApp: CommunicationUpdate[] = [
  { id: "w1", type: "whatsapp", title: "Application Received", date: "August 10, 2024", time: "09:32 AM", preview: "Hi! We have received your application for Senior Frontend Developer..." },
];

// =============================================================================
// COURSES (courses/page.tsx)
// =============================================================================

export interface CourseListItem {
  id: number;
  title: string;
  provider: string;
  duration: string;
  price: string;
  description: string;
  image?: string;
  aiRecommended: boolean;
  rating?: number;
  students?: number;
  skillLevel?: string;
  certificate?: boolean;
  language?: string;
}

export const dummyCoursesList: CourseListItem[] = [
  {
    id: 1,
    title: "Agile Project Management Fundamentals",
    provider: "SAASA",
    duration: "4 weeks",
    price: "Free",
    description: "Learn the core principles and practices of Agile methodology.",
    aiRecommended: true,
    rating: 4.7,
    students: 1250,
    skillLevel: "Beginner",
    certificate: true,
    language: "English",
  },
  {
    id: 2,
    title: "Introduction to Data Science with Python",
    provider: "Udemy",
    duration: "8 weeks",
    price: "$99.99",
    description: "Master the basics of data science and Python.",
    aiRecommended: true,
    rating: 4.8,
    students: 3200,
    skillLevel: "Intermediate",
    certificate: true,
    language: "English",
  },
  {
    id: 3,
    title: "Advanced React Development",
    provider: "Udemy",
    duration: "12 hours",
    price: "$79.99",
    description: "Deep dive into React hooks, performance, and patterns.",
    aiRecommended: true,
    rating: 4.8,
    students: 2100,
    skillLevel: "Intermediate",
    certificate: true,
    language: "English",
  },
];

// =============================================================================
// COURSE DETAIL (courses/[id]/page.tsx)
// =============================================================================

export interface CourseDetailInstructor {
  name: string;
  title: string;
  bio: string;
  image?: string;
}

export interface CourseDetailModule {
  id: number;
  title: string;
  description: string;
}

export interface CourseDetailReview {
  id: number;
  name: string;
  rating: number;
  comment: string;
  image?: string;
}

export interface CourseDetail extends CourseListItem {
  originalPrice?: string;
  longDescription: string;
  instructor: CourseDetailInstructor;
  modules: CourseDetailModule[];
  learningObjectives: string[];
  reviews: CourseDetailReview[];
  reviewCount: number;
}

export const dummyCourseDetail: CourseDetail = {
  id: 1,
  title: "Advanced AI for Job Seekers",
  provider: "SAASA",
  duration: "12 Weeks",
  price: "$299",
  originalPrice: "$499",
  description: "Master AI tools for resume and interview prep.",
  longDescription: "In today's competitive job market, leveraging artificial intelligence can give you a significant edge. This comprehensive course covers resume optimization, prompt engineering, and AI-powered interview preparation.",
  aiRecommended: true,
  rating: 4.8,
  students: 1500,
  skillLevel: "Intermediate",
  certificate: true,
  language: "English",
  instructor: {
    name: "Dr. Evelyn Reed",
    title: "AI Strategy & Career Development",
    bio: "Dr. Reed is a renowned expert in AI strategy and career development with over 15 years of experience.",
    image: "/cv_main.jpg",
  },
  modules: [
    { id: 1, title: "Foundations of AI for Job Search", description: "Introduction to AI tools and prompt engineering." },
    { id: 2, title: "AI-Powered Resume Optimization", description: "Optimize your resume and cover letters using AI." },
    { id: 3, title: "Advanced Interview Preparation with AI", description: "Simulate interviews and get personalized feedback." },
  ],
  learningObjectives: [
    "Master prompt engineering for AI models",
    "Optimize resume and cover letters with AI",
    "Use AI for interview preparation and feedback",
  ],
  reviews: [
    { id: 1, name: "Jane Doe", rating: 5, comment: "Excellent course, very practical." },
    { id: 2, name: "John Smith", rating: 4, comment: "Great content and instructor." },
  ],
  reviewCount: 128,
};

// =============================================================================
// NOTIFICATIONS PAGE (notification/page.tsx)
// =============================================================================

export type NotificationType = "job" | "application" | "interview" | "course" | "system" | "saved-search";

export interface NotificationItem {
  id: number;
  type: NotificationType;
  icon: string;
  barColor: string;
  barColorValue: string;
  title: string;
  description: string;
  actionButton: string;
  actionPath: string;
  timestamp: string;
  isRead: boolean;
}

export const dummyNotificationsPage: NotificationItem[] = [
  {
    id: 1,
    type: "job",
    icon: "briefcase",
    barColor: "bg-blue-400",
    barColorValue: "#60A5FA",
    title: "3 new jobs match your profile!",
    description: 'AI recommendations for "Senior React Developer" roles in London.',
    actionButton: "View Jobs",
    actionPath: "/explore-jobs",
    timestamp: "2 hours ago",
    isRead: false,
  },
  {
    id: 2,
    type: "application",
    icon: "document",
    barColor: "bg-purple-500",
    barColorValue: "#A855F7",
    title: 'Application for "Product Manager" updated to "Under Review"',
    description: "Your application for Google has moved to the next stage.",
    actionButton: "Track Application",
    actionPath: "/applications/1",
    timestamp: "1 day ago",
    isRead: false,
  },
  {
    id: 3,
    type: "interview",
    icon: "calendar",
    barColor: "bg-green-500",
    barColorValue: "#22C55E",
    title: 'Interview scheduled with Tech Solutions for "Software Engineer"',
    description: "Date: Oct 26, 2023, 10:00 AM. Location: Virtual.",
    actionButton: "View Interview Details",
    actionPath: "/applications/1",
    timestamp: "2 days ago",
    isRead: false,
  },
];

// =============================================================================
// SUPER ADMIN (superadminpage/page.tsx, GET /candidates)
// =============================================================================

export interface Candidate {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  whatsappNumber: string;
  countryCode: string;
  isVerified: boolean;
  createdAt: string;
}

export interface CandidateDetail {
  id: string;
  personalInformation: Record<string, unknown>;
  education: unknown[];
  workExperience: unknown[];
  skills: unknown[];
  languages: unknown[];
  careerPreferences: unknown;
  resume: unknown;
  cvAnalysis: unknown;
  certifications: unknown[];
}

export interface CandidatesPagination {
  total: number;
  totalPages: number;
  page: number;
}

export const dummyCandidates: Candidate[] = [
  {
    id: "cand-1",
    fullName: "Alex Johnson",
    email: "alex.johnson@example.com",
    phoneNumber: "+1234567890",
    whatsappNumber: "+1234567890",
    countryCode: "+1",
    isVerified: true,
    createdAt: "2024-07-01T10:00:00Z",
  },
  {
    id: "cand-2",
    fullName: "Sam Williams",
    email: "sam.w@example.com",
    phoneNumber: "+1987654321",
    whatsappNumber: "+1987654321",
    countryCode: "+1",
    isVerified: false,
    createdAt: "2024-07-15T14:30:00Z",
  },
];

export const dummyCandidateDetail: CandidateDetail = {
  id: "cand-1",
  personalInformation: { firstName: "Alex", lastName: "Johnson", email: "alex.johnson@example.com" },
  education: [{ degree: "B.S. Computer Science", institution: "State University" }],
  workExperience: [{ title: "Software Engineer", company: "Tech Corp", years: 3 }],
  skills: ["React", "TypeScript", "Node.js"],
  languages: [{ language: "English", proficiency: "Native" }],
  careerPreferences: { preferredRoles: ["Frontend", "Full Stack"], workMode: "Remote" },
  resume: { url: "/resumes/sample.pdf" },
  cvAnalysis: { cv_score: 82, skills_level: "Intermediate" },
  certifications: [],
};

export const dummyCandidatesPagination: CandidatesPagination = {
  total: 2,
  totalPages: 1,
  page: 1,
};

// =============================================================================
// FILTER / DROPDOWN OPTIONS (used across explore-jobs, applications, etc.)
// =============================================================================

export const workModeOptions = [
  { value: "remote", label: "Remote" },
  { value: "hybrid", label: "Hybrid" },
  { value: "on-site", label: "On-site" },
];

export const salaryRangeOptions = [
  { value: "0-50k", label: "$0 - $50k" },
  { value: "50k-100k", label: "$50k - $100k" },
  { value: "100k-150k", label: "$100k - $150k" },
  { value: "150k+", label: "$150k+" },
];

export const industryOptions = [
  { value: "technology", label: "Technology" },
  { value: "healthcare", label: "Healthcare" },
  { value: "finance", label: "Finance" },
  { value: "education", label: "Education" },
];
