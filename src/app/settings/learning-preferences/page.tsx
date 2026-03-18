'use client';

import { useState } from 'react';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsSectionCard from '@/components/settings/SettingsSectionCard';
import SettingsToggleRow from '@/components/settings/SettingsToggleRow';
import SettingsActionRow from '@/components/settings/SettingsActionRow';

export default function SettingsLearningPreferencesPage() {
  const [isSaving, setIsSaving] = useState(false);

  const [notifications, setNotifications] = useState({
    newCourse: true,
    skillGap: true,
    certification: false,
    weeklySummary: true,
  });

  const [interests, setInterests] = useState<Record<string, boolean>>({
    Programming: true,
    AI: true,
    'Data Science': false,
    Marketing: false,
    Finance: false,
    Leadership: true,
    Design: false,
    'Product Management': true,
  });

  const [reminderFreq, setReminderFreq] = useState('Weekly');

  const [recommendations, setRecommendations] = useState({
    basedOnApplied: true,
    basedOnRejected: true,
    basedOnSkillGaps: true,
    showOnDashboard: true,
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Learning preferences saved!');
    }, 1000);
  };

  const toggleInterest = (topic: string) => {
    setInterests({ ...interests, [topic]: !interests[topic] });
  };

  return (
    <div className="pb-8">
      <SettingsHeader
        title="Settings"
        subtitle="Manage platform preferences for your SAASA candidate account."
      />

      <div className="mb-6 font-medium text-gray-800" style={{ fontFamily: 'var(--font-primary)' }}>
        Control learning recommendations and course-related platform preferences.
      </div>

      <SettingsSectionCard title="Course Notifications" description="Updates about new learning opportunities.">
        <div className="space-y-1">
          <SettingsToggleRow 
            label="New Course Alerts" 
            checked={notifications.newCourse}
            onChange={(c) => setNotifications({ ...notifications, newCourse: c })}
          />
          <SettingsToggleRow 
            label="Skill Gap Recommendations" 
            description="Get notified when AI finds courses to bridge your skill gaps."
            checked={notifications.skillGap}
            onChange={(c) => setNotifications({ ...notifications, skillGap: c })}
          />
          <SettingsToggleRow 
            label="Certification Alerts" 
            checked={notifications.certification}
            onChange={(c) => setNotifications({ ...notifications, certification: c })}
          />
          <SettingsToggleRow 
            label="Weekly Learning Summary" 
            checked={notifications.weeklySummary}
            onChange={(c) => setNotifications({ ...notifications, weeklySummary: c })}
          />
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Learning Interests" description="Topics you want to explore further.">
        <div className="flex flex-wrap gap-3">
          {Object.keys(interests).map((topic) => (
            <button
              key={topic}
              onClick={() => toggleInterest(topic)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                interests[topic] 
                  ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                  : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Reminder Frequency" description="How often should we remind you to continue learning?">
        <div>
          <select
            title="Reminder Frequency"
            value={reminderFreq}
            onChange={(e) => setReminderFreq(e.target.value)}
            className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm"
          >
            <option>Daily</option>
            <option>Weekly</option>
            <option>Monthly</option>
            <option>Never</option>
          </select>
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Recommendation Controls" description="Tune the AI learning loop behavior.">
        <div className="space-y-1">
          <SettingsToggleRow 
            label="Personalize recommendations based on applied jobs" 
            checked={recommendations.basedOnApplied}
            onChange={(c) => setRecommendations({ ...recommendations, basedOnApplied: c })}
          />
          <SettingsToggleRow 
            label="Recommend courses based on rejected applications" 
            checked={recommendations.basedOnRejected}
            onChange={(c) => setRecommendations({ ...recommendations, basedOnRejected: c })}
          />
          <SettingsToggleRow 
            label="Recommend courses based on skill gaps" 
            checked={recommendations.basedOnSkillGaps}
            onChange={(c) => setRecommendations({ ...recommendations, basedOnSkillGaps: c })}
          />
          <SettingsToggleRow 
            label="Show learning suggestions on dashboard" 
            checked={recommendations.showOnDashboard}
            onChange={(c) => setRecommendations({ ...recommendations, showOnDashboard: c })}
          />
        </div>
      </SettingsSectionCard>

      <SettingsActionRow 
        onCancel={() => {}} 
        onSave={handleSave} 
        isSaving={isSaving} 
      />
    </div>
  );
}
