'use client';

import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import Navbar from '@/components/navbar/Navbar';
import ProfileDrawer from '@/components/layout/ProfileDrawer';

const API_BASE_URL = "http://localhost:5000/api";

const navItems = [
    { label: 'Dashboard', path: '/candidate-dashboard' },
    { label: 'Jobs', path: '/explore-jobs' },
    { label: 'Applications', path: '/applications' },
    { label: 'Courses', path: '/courses' },
    { label: 'Profile', path: '/profile' },
];

export default function Header({ showNav = true }: { showNav?: boolean }) {
  const router = useRouter();
    const pathname = usePathname();
    const [isNotificationsModalOpen, setIsNotificationsModalOpen] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [profilePhotoUrl, setProfilePhotoUrl] = useState<string | null>(null);
    const [userName, setUserName] = useState<string>('');
    const [userEmail, setUserEmail] = useState<string>('');

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [notificationFilter, setNotificationFilter] = useState<'all' | 'jobs' | 'applications' | 'interviews' | 'courses' | 'system'>('all');

    // Fetch profile data (photo, name, email)
    useEffect(() => {
        const fetchProfileData = async () => {
            const candidateId = sessionStorage.getItem("candidateId");
            if (!candidateId) return;

            try {
                const response = await fetch(`${API_BASE_URL}/cv/dashboard/${candidateId}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });

                if (response.ok) {
                    const result = await response.json();
                    if (result.success && result.data?.profile) {
                        const profile = result.data.profile;
                        
                        // Set user name and email
                        if (profile.fullName) {
                            // Show only first name
                            const firstName = profile.fullName.split(' ')[0];
                            setUserName(firstName);
                        }
                        if (profile.email) {
                            setUserEmail(profile.email);
                        }
                        
                        // Handle profile photo
                        if (profile.profilePhotoUrl) {
                            const photoUrl = profile.profilePhotoUrl;
                            
                            if (photoUrl && photoUrl.trim() !== '') {
                                let imageSrc: string;
                                
                                // Handle data URLs (base64 images) - use directly without modification
                                if (photoUrl.startsWith('data:')) {
                                    imageSrc = photoUrl;
                                    setProfilePhotoUrl(imageSrc);
                                } else if (photoUrl.startsWith('http://') || photoUrl.startsWith('https://')) {
                                    imageSrc = photoUrl;
                                    setProfilePhotoUrl(imageSrc);
                                } else {
                                    // Construct full URL for relative paths
                                    const baseUrl = API_BASE_URL.replace('/api', '');
                                    const cleanPath = photoUrl.startsWith('/') ? photoUrl : `/${photoUrl}`;
                                    imageSrc = `${baseUrl}${cleanPath}`;
                                    
                                    // Validate URL before setting (skip validation for data URLs)
                                    try {
                                        new URL(imageSrc);
                                        setProfilePhotoUrl(imageSrc);
                                    } catch (e) {
                                        console.error('Invalid profile photo URL:', imageSrc, e);
                                        setProfilePhotoUrl(null);
                                    }
                                }
                            }
                        }
                    }
                }
            } catch (error) {
                console.error("Error fetching profile data:", error);
            }
        };

        fetchProfileData();
    }, []);

    // Close modals when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest('.notification-modal') && !target.closest('.notification-button')) {
                setIsNotificationsModalOpen(false);
            }
            if (!target.closest('.mobile-menu') && !target.closest('.hamburger-button')) {
                setIsMobileMenuOpen(false);
            }
        };

        if (isNotificationsModalOpen || isMobileMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isNotificationsModalOpen, isMobileMenuOpen]);

    // Determine active page (used by mobile menu)
    const isActive = (path: string) => {
        if (path === '/candidate-dashboard') {
            return pathname === path || pathname === '/';
        }
        return pathname?.startsWith(path);
    };

    return (
        <header className="bg-transparent px-4 sm:px-6 py-5">
            <div className="mx-auto flex max-w-7xl items-center justify-between">
                {/* Left: Logo and Hamburger */}
                <div className="flex items-center gap-4">
                    {/* Hamburger Button - Mobile only */}
                    <button
                        type="button"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="hamburger-button p-2 text-slate-600 hover:text-slate-800 lg:hidden transition-colors"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            {isMobileMenuOpen ? (
                                <path d="M18 6L6 18M6 6l12 12" />
                            ) : (
                                <path d="M4 12h16M4 6h16M4 18h16" />
                            )}
                        </svg>
                    </button>

                    <Image
                        src="/SAASA%20Logo.png"
                        alt="SAASA B2E"
                        width={110}
                        height={32}
                        className="h-8 w-auto cursor-pointer"
                        onClick={() => router.push('/candidate-dashboard')}
                    />
                </div>

                {/* Navigation Container - Desktop only (includes Jobs search mode) */}
                {showNav && <Navbar />}

                {/* Mobile Menu Overlay */}
                {isMobileMenuOpen && (
                    <div className="mobile-menu fixed inset-0 z-10002 lg:hidden">
                        {/* Backdrop */}
                        <div
                            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                            onClick={() => setIsMobileMenuOpen(false)}
                        />

                        {/* Menu Content */}
                        <nav className="absolute left-0 top-0 h-full w-64 bg-white shadow-2xl p-6 flex flex-col gap-4 animate-in slide-in-from-left duration-300">
                            <div className="flex items-center justify-between mb-8">
                                <Image
                                    src="/SAASA%20Logo.png"
                                    alt="SAASA B2E"
                                    width={100}
                                    height={28}
                                    className="h-6 w-auto"
                                />
                                <button
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="p-1 text-slate-400 hover:text-slate-600"
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M18 6L6 18M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="flex flex-col gap-2">
                                {navItems.map((item) => {
                                    const active = isActive(item.path);
                                    return (
                                        <button
                                            key={item.path}
                                            onClick={() => {
                                                router.push(item.path);
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className={`flex items-center px-4 py-3 rounded-full text-sm font-semibold transition-all duration-200 ${active
                                                ? 'bg-[#28A8DF] text-white shadow-md'
                                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                                                }`}
                                        >
                                            {item.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </nav>
                    </div>
                )}

                {/* Right side icons - Settings, Notifications, Profile */}
                <div className="flex items-center gap-3">

                    {/* Notifications Icon with Modal */}
                    <div className="relative notification-button">
                        <button
                            type="button"
                            onClick={() => {
                                setIsNotificationsModalOpen(!isNotificationsModalOpen);
                                setIsProfileModalOpen(false);
                            }}
                            className="relative p-2 text-slate-600 hover:text-slate-800 transition-colors"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                        </button>

                        {/* Notifications Drawer - slides in from right */}
                        {isNotificationsModalOpen && (
                            <>
                                <div
                                    className="fixed inset-0 bg-black/30 z-[10000] transition-opacity duration-300"
                                    onClick={() => setIsNotificationsModalOpen(false)}
                                    aria-hidden="true"
                                />
                                <div
                                    className="notification-modal fixed top-0 right-0 bottom-0 w-full max-w-[460px] bg-white shadow-2xl z-[10001] flex flex-col overflow-hidden animate-slide-in-right rounded-l-2xl"
                                    style={{ fontFamily: "Inter, sans-serif" }}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {/* Header - Figma design */}
                                    <div className="px-5 pt-5 pb-3 border-b border-gray-100 shrink-0">
                                        <div className="flex items-start justify-between gap-3">
                                            <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
                                            <div className="flex items-center gap-2 shrink-0">
                                                <button type="button" className="text-[#28A8DF] hover:underline text-sm font-medium">
                                                    Mark all as read
                                                </button>
                                                <button
                                                    onClick={() => setIsNotificationsModalOpen(false)}
                                                    className="p-1.5 rounded-full text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                                                    aria-label="Close notifications"
                                                >
                                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                        {/* Filter tabs - compact so all fit on one line */}
                                        <div className="flex flex-nowrap gap-1 mt-3 overflow-x-auto scrollbar-hide">
                                            {(['all', 'jobs', 'applications', 'interviews', 'courses', 'system'] as const).map((tab) => (
                                                <button
                                                    key={tab}
                                                    type="button"
                                                    onClick={() => setNotificationFilter(tab)}
                                                    className={`shrink-0 px-2 py-1 rounded-md text-xs font-medium capitalize transition-colors ${notificationFilter === tab ? 'text-[#28A8DF] bg-blue-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`}
                                                >
                                                    {tab === 'all' ? 'All' : tab}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                {/* Notifications list - card style with left border + icon */}
                                <div className="flex-1 overflow-y-auto min-h-0">
                                    <div className="px-4 py-3 space-y-3">
                                        {/* Jobs - blue */}
                                        {(notificationFilter === 'all' || notificationFilter === 'jobs') && (
                                            <>
                                                <div className="rounded-xl border border-gray-100 bg-gray-50/50 overflow-hidden flex">
                                                    <div className="w-1 bg-[#28A8DF] shrink-0" />
                                                    <div className="p-3 flex-1 min-w-0 flex gap-3">
                                                        <div className="h-9 w-9 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                                                            <svg className="text-[#28A8DF] w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="font-medium text-gray-900 text-sm mb-0.5">3 new jobs match your profile!</p>
                                                            <p className="text-gray-500 text-xs mb-2">AI recommendations for &apos;Senior React Developer&apos; roles in London.</p>
                                                            <button type="button" className="text-[#28A8DF] bg-white border border-[#28A8DF] hover:bg-[#28A8DF] hover:text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors">View Jobs</button>
                                                        </div>
                                                        <span className="text-gray-400 text-xs shrink-0 self-start">2 hours ago</span>
                                                    </div>
                                                </div>
                                                <div className="rounded-xl border border-gray-100 bg-gray-50/50 overflow-hidden flex">
                                                    <div className="w-1 bg-[#28A8DF] shrink-0" />
                                                    <div className="p-3 flex-1 min-w-0 flex gap-3">
                                                        <div className="h-9 w-9 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                                                            <svg className="text-[#28A8DF] w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="font-medium text-gray-900 text-sm mb-0.5">Your saved search &apos;Data Scientist&apos; has 5 new openings!</p>
                                                            <p className="text-gray-500 text-xs mb-2">New matches in Bengaluru and Hyderabad.</p>
                                                            <button type="button" className="text-[#28A8DF] bg-white border border-[#28A8DF] hover:bg-[#28A8DF] hover:text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors">View Jobs</button>
                                                        </div>
                                                        <span className="text-gray-400 text-xs shrink-0 self-start">1 week ago</span>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                        {/* Applications - purple */}
                                        {(notificationFilter === 'all' || notificationFilter === 'applications') && (
                                            <>
                                                <div className="rounded-xl border border-gray-100 bg-gray-50/50 overflow-hidden flex">
                                                    <div className="w-1 bg-purple-500 shrink-0" />
                                                    <div className="p-3 flex-1 min-w-0 flex gap-3">
                                                        <div className="h-9 w-9 rounded-lg bg-purple-100 flex items-center justify-center shrink-0">
                                                            <svg className="text-purple-600 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="font-medium text-gray-900 text-sm mb-0.5">Application for &apos;Product Manager&apos; updated to &apos;Under Review&apos;</p>
                                                            <p className="text-gray-500 text-xs mb-2">The company has started reviewing your application.</p>
                                                            <button type="button" className="text-[#28A8DF] bg-white border border-[#28A8DF] hover:bg-[#28A8DF] hover:text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors">Track Application</button>
                                                        </div>
                                                        <span className="text-gray-400 text-xs shrink-0 self-start">1 day ago</span>
                                                    </div>
                                                </div>
                                                <div className="rounded-xl border border-gray-100 bg-gray-50/50 overflow-hidden flex">
                                                    <div className="w-1 bg-purple-500 shrink-0" />
                                                    <div className="p-3 flex-1 min-w-0 flex gap-3">
                                                        <div className="h-9 w-9 rounded-lg bg-purple-100 flex items-center justify-center shrink-0">
                                                            <svg className="text-purple-600 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="font-medium text-gray-900 text-sm mb-0.5">Follow-up needed for &apos;Marketing Specialist&apos; application</p>
                                                            <p className="text-gray-500 text-xs mb-2">Submit additional documents to complete your application.</p>
                                                            <button type="button" className="text-[#28A8DF] bg-white border border-[#28A8DF] hover:bg-[#28A8DF] hover:text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors">Track Application</button>
                                                        </div>
                                                        <span className="text-gray-400 text-xs shrink-0 self-start">1 week ago</span>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                        {/* Interviews - green */}
                                        {(notificationFilter === 'all' || notificationFilter === 'interviews') && (
                                            <div className="rounded-xl border border-gray-100 bg-gray-50/50 overflow-hidden flex">
                                                <div className="w-1 bg-emerald-500 shrink-0" />
                                                <div className="p-3 flex-1 min-w-0 flex gap-3">
                                                    <div className="h-9 w-9 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                                                        <svg className="text-emerald-600 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-medium text-gray-900 text-sm mb-0.5">Interview scheduled with Tech Solutions for &apos;Software Engineer&apos;</p>
                                                        <p className="text-gray-500 text-xs mb-2">Round 1: Technical interview on Friday, 10:00 AM.</p>
                                                        <button type="button" className="text-[#28A8DF] bg-white border border-[#28A8DF] hover:bg-[#28A8DF] hover:text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors">View Interview Details</button>
                                                    </div>
                                                    <span className="text-gray-400 text-xs shrink-0 self-start">2 days ago</span>
                                                </div>
                                            </div>
                                        )}
                                        {/* Courses - orange */}
                                        {(notificationFilter === 'all' || notificationFilter === 'courses') && (
                                            <div className="rounded-xl border border-gray-100 bg-gray-50/50 overflow-hidden flex">
                                                <div className="w-1 bg-amber-500 shrink-0" />
                                                <div className="p-3 flex-1 min-w-0 flex gap-3">
                                                    <div className="h-9 w-9 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
                                                        <svg className="text-amber-600 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /><line x1="8" y1="6" x2="16" y2="6" /><line x1="8" y1="10" x2="16" y2="10" /></svg>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-medium text-gray-900 text-sm mb-0.5">New course &apos;Advanced TypeScript&apos; available!</p>
                                                        <p className="text-gray-500 text-xs mb-2">Level up your skills with our latest course recommendation.</p>
                                                        <button type="button" className="text-[#28A8DF] bg-white border border-[#28A8DF] hover:bg-[#28A8DF] hover:text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors">View Course</button>
                                                    </div>
                                                    <span className="text-gray-400 text-xs shrink-0 self-start">3 days ago</span>
                                                </div>
                                            </div>
                                        )}
                                        {/* System - grey */}
                                        {(notificationFilter === 'all' || notificationFilter === 'system') && (
                                            <div className="rounded-xl border border-gray-100 bg-gray-50/50 overflow-hidden flex">
                                                <div className="w-1 bg-gray-500 shrink-0" />
                                                <div className="p-3 flex-1 min-w-0 flex gap-3">
                                                    <div className="h-9 w-9 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                                                        <svg className="text-gray-600 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-medium text-gray-900 text-sm mb-0.5">Platform update: New AI matching algorithm deployed</p>
                                                        <p className="text-gray-500 text-xs mb-2">Your job recommendations will now be even more accurate.</p>
                                                        <button type="button" className="text-[#28A8DF] bg-white border border-[#28A8DF] hover:bg-[#28A8DF] hover:text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors">Learn More</button>
                                                    </div>
                                                    <span className="text-gray-400 text-xs shrink-0 self-start">4 days ago</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Footer - Load More */}
                                <div className="px-5 py-4 border-t border-gray-100 shrink-0">
                                    <button
                                        type="button"
                                        onClick={() => { router.push('/notification'); setIsNotificationsModalOpen(false); }}
                                        className="w-full py-2.5 rounded-lg bg-[#28A8DF] text-white font-medium text-sm hover:bg-[#2394c7] transition-colors"
                                    >
                                        Load More
                                    </button>
                                </div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Profile Icon with Modal */}
                    <div className="relative profile-button">
                        <button
                            type="button"
                            onClick={() => {
                                setDrawerOpen(true);
                                setIsNotificationsModalOpen(false);
                            }}
                            className="profile-button flex items-center gap-1"
                            aria-label="Open profile menu"
                        >
                            <span className="h-8 w-8 overflow-hidden rounded-full bg-slate-300 cursor-pointer inline-flex">
                                {(() => {
                                    if (!profilePhotoUrl) {
                                        return (
                                            <Image
                                                src="/Gemini_Generated_Image_xxo7twxxo7twxxo7.png"
                                                alt="User avatar"
                                                width={32}
                                                height={32}
                                                className="h-8 w-8 object-cover"
                                            />
                                        );
                                    }
                                    if (profilePhotoUrl.startsWith('data:')) {
                                        return (
                                            <Image
                                                src={profilePhotoUrl}
                                                alt="User avatar"
                                                width={32}
                                                height={32}
                                                className="h-8 w-8 object-contain"
                                                unoptimized
                                            />
                                        );
                                    }
                                    try {
                                        new URL(profilePhotoUrl);
                                        return (
                                            <Image
                                                src={profilePhotoUrl}
                                                alt="User avatar"
                                                width={32}
                                                height={32}
                                                className="h-8 w-8 object-contain"
                                                unoptimized
                                            />
                                        );
                                    } catch (e) {
                                        console.error('Invalid profile photo URL:', profilePhotoUrl, e);
                                        return (
                                            <Image
                                                src="/Gemini_Generated_Image_xxo7twxxo7twxxo7.png"
                                                alt="User avatar"
                                                width={32}
                                                height={32}
                                                className="h-8 w-8 object-contain"
                                            />
                                        );
                                    }
                                })()}
                            </span>
                            {/* Arrow indicator */}
                            <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-slate-500"
                            >
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <ProfileDrawer
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                pathname={pathname}
                userName={userName || 'User'}
                userEmail={userEmail || 'No email'}
                profilePhotoUrl={profilePhotoUrl}
                onNavigate={(href) => router.push(href)}
            />
        </header>
    );
}