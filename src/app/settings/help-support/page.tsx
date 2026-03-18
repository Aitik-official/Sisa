'use client';

import { useState } from 'react';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsSectionCard from '@/components/settings/SettingsSectionCard';
import Button from '@/components/ui/Button';

export default function SettingsHelpSupportPage() {
  const [feedback, setFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitFeedback = () => {
    if (!feedback.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFeedback('');
      alert('Thank you for your feedback!');
    }, 1000);
  };

  return (
    <div className="pb-8">
      <SettingsHeader
        title="Settings"
        subtitle="Manage platform preferences for your SAASA candidate account."
      />

      <div className="mb-6 font-medium text-gray-800" style={{ fontFamily: 'var(--font-primary)' }}>
        Get help, find answers, and learn how to use SAASA more effectively.
      </div>

      <SettingsSectionCard title="Contact Support" description="Need direct assistance? Get in touch with our team.">
        <div className="flex flex-col sm:flex-row gap-4">
          <Button className="flex-1 bg-white border border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-2">
            <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
            </svg>
            Raise Support Ticket
          </Button>
          <Button className="flex-1 bg-white border border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-2">
            <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Start Live Chat
          </Button>
          <Button className="flex-1 bg-white border border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-2">
            <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Email Support
          </Button>
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Help Resources" description="Guides, tutorials, and frequently asked questions.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: 'User Guide', desc: 'Comprehensive platform documentation' },
            { title: 'Video Tutorials', desc: 'Step-by-step video walkthroughs' },
            { title: 'FAQ', desc: 'Answers to common questions' },
            { title: 'Platform Walkthrough', desc: 'Interactive guided tour of features' },
            { title: 'Candidate Best Practices', desc: 'Tips for standing out to recruiters' }
          ].map((resource) => (
            <button key={resource.title} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-left group">
              <div>
                <p className="font-medium text-gray-900 group-hover:text-blue-700">{resource.title}</p>
                <p className="text-sm text-gray-500">{resource.desc}</p>
              </div>
              <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="System Info" description="Details about your SAASA Candidate App instance.">
        <div className="bg-gray-50 rounded-lg p-4 space-y-3 border border-gray-100">
          <div className="flex justify-between items-center pb-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-700">App Version</span>
            <span className="text-sm text-gray-500 font-mono">v1.12.4 (Build 8932)</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b border-gray-200">
            <span className="text-sm font-medium text-gray-700">Last Update</span>
            <span className="text-sm text-gray-500">March 14, 2026</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700">Platform Status</span>
            <a href="#" className="text-sm text-green-600 hover:text-green-700 font-medium flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              All Systems Operational
            </a>
          </div>
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Feedback" description="Help us improve the candidate experience.">
        <div className="space-y-4">
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Share your thoughts, report bugs, or request features..."
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder:text-[#9095A1]"
          ></textarea>
          <div className="flex justify-end">
            <Button 
              onClick={handleSubmitFeedback}
              disabled={!feedback.trim() || isSubmitting}
              className="bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 min-w-32 flex justify-center"
            >
              {isSubmitting ? (
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : 'Submit Feedback'}
            </Button>
          </div>
        </div>
      </SettingsSectionCard>
    </div>
  );
}
