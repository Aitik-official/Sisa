'use client';

import { useState } from 'react';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsSectionCard from '@/components/settings/SettingsSectionCard';
import SettingsToggleRow from '@/components/settings/SettingsToggleRow';
import SettingsActionRow from '@/components/settings/SettingsActionRow';

export default function SettingsNotificationPreferencesPage() {
  const [isSaving, setIsSaving] = useState(false);
  
  // Matrix state
  const [matrix, setMatrix] = useState({
    jobMatches: { inApp: true, email: true, whatsapp: false, sms: false },
    applicationUpdates: { inApp: true, email: true, whatsapp: true, sms: false },
    interviewReminders: { inApp: true, email: true, whatsapp: true, sms: true },
    courseRecommendations: { inApp: true, email: false, whatsapp: false, sms: false },
    platformAnnouncements: { inApp: true, email: true, whatsapp: false, sms: false },
    marketingUpdates: { inApp: false, email: false, whatsapp: false, sms: false },
  });

  const [timing, setTiming] = useState({
    frequency: 'Instant',
    quietHoursStart: '22:00',
    quietHoursEnd: '08:00',
    pauseAll: false,
  });

  const [interviewDefaults, setInterviewDefaults] = useState({
    before24h: true,
    before1h: true,
    before10m: false,
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Notification preferences saved!');
    }, 1000);
  };

  const categories = [
    { id: 'jobMatches', label: 'Job Matches', desc: 'Alerts when your profile matches a new job.' },
    { id: 'applicationUpdates', label: 'Application Updates', desc: 'Status changes on your job applications.' },
    { id: 'interviewReminders', label: 'Interview Reminders', desc: 'Before scheduled interviews.' },
    { id: 'courseRecommendations', label: 'Course Recommendations', desc: 'When AI finds a learning opportunity.' },
    { id: 'platformAnnouncements', label: 'Platform Announcements', desc: 'Major SAASA system updates.' },
    { id: 'marketingUpdates', label: 'Marketing Updates', desc: 'Newsletters and promotions.' },
  ];

  const channels = [
    { id: 'inApp', label: 'In-App' },
    { id: 'email', label: 'Email' },
    { id: 'whatsapp', label: 'WhatsApp' },
    { id: 'sms', label: 'SMS' },
  ];

  type CategoryType = keyof typeof matrix;
  type ChannelType = keyof typeof matrix[CategoryType];

  const toggleMatrix = (cat: CategoryType, channel: ChannelType) => {
    setMatrix((prev) => ({
      ...prev,
      [cat]: {
        ...prev[cat],
        [channel]: !prev[cat][channel],
      },
    }));
  };

  return (
    <div className="pb-8">
      <SettingsHeader
        title="Settings"
        subtitle="Manage platform preferences for your SAASA candidate account."
      />

      <div className="mb-6 font-medium text-gray-800" style={{ fontFamily: 'var(--font-primary)' }}>
        Control how and when you receive alerts and updates across the platform.
      </div>

      <SettingsSectionCard title="Notification Timing" description="Set global rules for when notifications can reach you.">
        <div className="space-y-4">
          <SettingsToggleRow 
            label="Pause All Notifications" 
            description="Temporarily mute all non-critical alerts."
            checked={timing.pauseAll}
            onChange={(c) => setTiming({ ...timing, pauseAll: c })}
          />
          <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gray-100">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notification Frequency</label>
              <select
                title="Frequency"
                value={timing.frequency}
                onChange={(e) => setTiming({ ...timing, frequency: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                disabled={timing.pauseAll}
              >
                <option>Instant</option>
                <option>Daily Digest</option>
                <option>Weekly Digest</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quiet Hours Start</label>
              <input
                type="time"
                title="Quiet Hours Start"
                value={timing.quietHoursStart}
                onChange={(e) => setTiming({ ...timing, quietHoursStart: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                disabled={timing.pauseAll}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quiet Hours End</label>
              <input
                type="time"
                title="Quiet Hours End"
                value={timing.quietHoursEnd}
                onChange={(e) => setTiming({ ...timing, quietHoursEnd: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                disabled={timing.pauseAll}
              />
            </div>
          </div>
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Notification Channels Matrix" description="Choose where you want to receive specific types of alerts.">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-3 px-2 text-sm font-semibold text-gray-700 w-1/3">Category</th>
                {channels.map((ch) => (
                  <th key={ch.id} className="py-3 px-2 text-sm font-semibold text-gray-700 text-center w-1/6">
                    {ch.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-2">
                    <p className="text-sm font-medium text-gray-900">{cat.label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{cat.desc}</p>
                  </td>
                  {channels.map((ch) => {
                    const cType = cat.id as CategoryType;
                    const chType = ch.id as ChannelType;
                    const isChecked = matrix[cType][chType];
                    return (
                      <td key={ch.id} className="py-3 px-2 text-center align-middle">
                        <label className="inline-flex cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="sr-only peer" 
                            checked={isChecked}
                            onChange={() => toggleMatrix(cType, chType)}
                            disabled={timing.pauseAll}
                          />
                          <div className={`relative w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer ${isChecked ? 'peer-checked:after:translate-x-full peer-checked:after:border-white peer-checked:bg-blue-600' : ''} after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all ${timing.pauseAll ? 'opacity-50' : ''}`}></div>
                        </label>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Interview Reminder Defaults" description="Default alert frequency for scheduled interviews.">
        <div className="space-y-1">
          <SettingsToggleRow 
            label="24 Hours Before" 
            checked={interviewDefaults.before24h}
            onChange={(c) => setInterviewDefaults({ ...interviewDefaults, before24h: c })}
          />
          <SettingsToggleRow 
            label="1 Hour Before" 
            checked={interviewDefaults.before1h}
            onChange={(c) => setInterviewDefaults({ ...interviewDefaults, before1h: c })}
          />
          <SettingsToggleRow 
            label="10 Minutes Before" 
            checked={interviewDefaults.before10m}
            onChange={(c) => setInterviewDefaults({ ...interviewDefaults, before10m: c })}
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
