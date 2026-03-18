'use client';

import { useState } from 'react';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsSectionCard from '@/components/settings/SettingsSectionCard';
import SettingsToggleRow from '@/components/settings/SettingsToggleRow';
import SettingsActionRow from '@/components/settings/SettingsActionRow';

export default function SettingsInterviewPreferencesPage() {
  const [isSaving, setIsSaving] = useState(false);

  const [reminders, setReminders] = useState({
    before24h: true,
    before1h: true,
    before10m: false,
  });

  const [mode, setMode] = useState('Video');
  
  const [availability, setAvailability] = useState({
    morning: true,
    afternoon: true,
    evening: false,
  });

  const [calendarOpts, setCalendarOpts] = useState({
    timezone: 'Asia/Kolkata',
    calendar: 'Google Calendar',
  });

  const [readiness, setReadiness] = useState({
    checklist: true,
    testReminder: true,
    localNotes: false,
    autoOpen: true,
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Interview preferences saved!');
    }, 1000);
  };

  type AvailabilityKey = keyof typeof availability;
  const toggleAvailability = (key: AvailabilityKey) => {
    setAvailability({ ...availability, [key]: !availability[key] });
  };

  return (
    <div className="pb-8">
      <SettingsHeader
        title="Settings"
        subtitle="Manage platform preferences for your SAASA candidate account."
      />

      <div className="mb-6 font-medium text-gray-800" style={{ fontFamily: 'var(--font-primary)' }}>
        Configure reminders and scheduling preferences for interviews.
      </div>

      <SettingsSectionCard title="Reminder Settings" description="When should we remind you about upcoming interviews?">
        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={reminders.before24h}
              onChange={() => setReminders({ ...reminders, before24h: !reminders.before24h })}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">24 hours before</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={reminders.before1h}
              onChange={() => setReminders({ ...reminders, before1h: !reminders.before1h })}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">1 hour before</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={reminders.before10m}
              onChange={() => setReminders({ ...reminders, before10m: !reminders.before10m })}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">10 minutes before</span>
          </label>
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Preferred Interview Mode" description="Your preferred method for conducting interviews.">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {['Video', 'Phone', 'In Person', 'Any'].map((m) => (
            <label key={m} className={`flex items-center justify-center p-3 border rounded-lg cursor-pointer transition-colors ${mode === m ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium' : 'border-gray-200 hover:bg-gray-50 text-gray-700'}`}>
              <input
                type="radio"
                name="interview-mode"
                value={m}
                checked={mode === m}
                onChange={(e) => setMode(e.target.value)}
                className="sr-only"
              />
              <span className="text-sm">{m}</span>
            </label>
          ))}
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Availability Window" description="When are you generally available for interviews?">
        <div className="flex flex-wrap gap-4">
          <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
            <input
              type="checkbox"
              checked={availability.morning}
              onChange={() => toggleAvailability('morning')}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Morning (8am - 12pm)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
            <input
              type="checkbox"
              checked={availability.afternoon}
              onChange={() => toggleAvailability('afternoon')}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Afternoon (12pm - 5pm)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
            <input
              type="checkbox"
              checked={availability.evening}
              onChange={() => toggleAvailability('evening')}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Evening (5pm - 8pm)</span>
          </label>
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Default Timezone & Calendar" description="For generating invites and scheduling links.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Interview Timezone</label>
            <select
              title="Interview Timezone"
              value={calendarOpts.timezone}
              onChange={(e) => setCalendarOpts({ ...calendarOpts, timezone: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm"
            >
              <option>Asia/Kolkata</option>
              <option>America/New_York</option>
              <option>Europe/London</option>
              <option>Pacific/Auckland</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Calendar</label>
            <select
              title="Preferred Calendar"
              value={calendarOpts.calendar}
              onChange={(e) => setCalendarOpts({ ...calendarOpts, calendar: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm"
            >
              <option>Google Calendar</option>
              <option>Outlook</option>
              <option>None</option>
            </select>
          </div>
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Interview Readiness Preferences" description="AI assistance and preparation tools.">
        <div className="space-y-1">
          <SettingsToggleRow 
            label="Show interview prep checklist before sessions" 
            checked={readiness.checklist}
            onChange={(c) => setReadiness({ ...readiness, checklist: c })}
          />
          <SettingsToggleRow 
            label="Run pre-join audio/video test reminder" 
            checked={readiness.testReminder}
            onChange={(c) => setReadiness({ ...readiness, testReminder: c })}
          />
          <SettingsToggleRow 
            label="Save interview notes locally" 
            checked={readiness.localNotes}
            onChange={(c) => setReadiness({ ...readiness, localNotes: c })}
          />
          <SettingsToggleRow 
            label="Auto-open interview detail page before start time" 
            checked={readiness.autoOpen}
            onChange={(c) => setReadiness({ ...readiness, autoOpen: c })}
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
