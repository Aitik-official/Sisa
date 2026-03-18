'use client';

import { useState } from 'react';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsSectionCard from '@/components/settings/SettingsSectionCard';
import SettingsToggleRow from '@/components/settings/SettingsToggleRow';
import SettingsActionRow from '@/components/settings/SettingsActionRow';
import EditText from '@/components/ui/EditText';

export default function SettingsJobPreferencesPage() {
  const [isSaving, setIsSaving] = useState(false);

  const [alerts, setAlerts] = useState({
    enabled: true,
    frequency: 'Instant',
  });

  const [jobTypes, setJobTypes] = useState({
    fullTime: true,
    partTime: false,
    contract: true,
    internship: false,
    remote: true,
    hybrid: true,
    onsite: false,
  });

  const [salary, setSalary] = useState({
    min: '100000',
    max: '200000',
    currency: 'USD',
  });

  const [location, setLocation] = useState({
    remoteOnly: false,
    relocate: true,
  });

  // Simple array for mock display of multi-select
  const [cities, setCities] = useState<string[]>(['San Francisco', 'New York', 'London']);
  const [newCity, setNewCity] = useState('');

  const [searchBehavior, setSearchBehavior] = useState({
    autoSave: true,
    recommendBasedOnSearch: true,
    showSimilar: true,
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Job preferences saved!');
    }, 1000);
  };

  const handleAddCity = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newCity.trim() && !cities.includes(newCity.trim())) {
      setCities([...cities, newCity.trim()]);
      setNewCity('');
    }
  };

  const removeCity = (city: string) => {
    setCities(cities.filter(c => c !== city));
  };

  type JobTypeKey = keyof typeof jobTypes;

  const toggleJobType = (key: JobTypeKey) => {
    setJobTypes({ ...jobTypes, [key]: !jobTypes[key] });
  };

  return (
    <div className="pb-8">
      <SettingsHeader
        title="Settings"
        subtitle="Manage platform preferences for your SAASA candidate account."
      />

      <div className="mb-6 font-medium text-gray-800" style={{ fontFamily: 'var(--font-primary)' }}>
        Tune platform-level preferences that influence job recommendations and alerts.
      </div>

      <div className="p-4 mb-6 rounded-lg bg-blue-50 border border-blue-100 text-sm text-blue-800">
        <strong>Note:</strong> This page is for platform-level job behavior. Detailed career preferences and skills should be edited in your Profile.
      </div>

      <SettingsSectionCard title="Job Alerts" description="Receive notifications when matching jobs are posted.">
        <div className="space-y-4">
          <SettingsToggleRow 
            label="Enable Job Alerts" 
            checked={alerts.enabled}
            onChange={(c) => setAlerts({ ...alerts, enabled: c })}
          />
          <div className="pt-2 border-t border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-1">Alert Frequency</label>
            <select
              title="Alert Frequency"
              value={alerts.frequency}
              onChange={(e) => setAlerts({ ...alerts, frequency: e.target.value })}
              className="w-full sm:w-64 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              disabled={!alerts.enabled}
            >
              <option>Instant</option>
              <option>Daily</option>
              <option>Weekly</option>
            </select>
          </div>
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Preferred Job Types" description="What kinds of roles are you looking for?">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {(Object.keys(jobTypes) as JobTypeKey[]).map((key) => (
            <label key={key} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={jobTypes[key]}
                onChange={() => toggleJobType(key)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </span>
            </label>
          ))}
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Salary Preferences" description="Define your acceptable compensation range.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Salary</label>
            <EditText 
              value={salary.min} 
              onChange={(e) => setSalary({ ...salary, min: e.target.value })} 
              placeholder="e.g. 80000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Salary</label>
            <EditText 
              value={salary.max} 
              onChange={(e) => setSalary({ ...salary, max: e.target.value })} 
              placeholder="e.g. 150000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
            <select
              title="Currency"
              value={salary.currency}
              onChange={(e) => setSalary({ ...salary, currency: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 bg-white h-[42px]"
            >
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
              <option>INR</option>
            </select>
          </div>
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Location Preferences" description="Where are you willing to work?">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Cities</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {cities.map((city) => (
                <span key={city} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {city}
                  <button onClick={() => removeCity(city)} className="text-blue-600 hover:text-blue-900 focus:outline-none">
                    &times;
                  </button>
                </span>
              ))}
            </div>
            <EditText 
              value={newCity} 
              onChange={(e) => setNewCity(e.target.value)} 
              onKeyDown={handleAddCity}
              placeholder="Type a city and press Enter..."
            />
          </div>
          <div className="pt-2 border-t border-gray-100 space-y-1">
            <SettingsToggleRow 
              label="Remote Only" 
              checked={location.remoteOnly}
              onChange={(c) => setLocation({ ...location, remoteOnly: c })}
            />
            <SettingsToggleRow 
              label="Open to Relocation" 
              checked={location.relocate}
              onChange={(c) => setLocation({ ...location, relocate: c })}
              disabled={location.remoteOnly}
            />
          </div>
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Saved Search Behavior" description="How the platform learns from your activity.">
        <div className="space-y-1">
          <SettingsToggleRow 
            label="Auto-save recent job searches" 
            checked={searchBehavior.autoSave}
            onChange={(c) => setSearchBehavior({ ...searchBehavior, autoSave: c })}
          />
          <SettingsToggleRow 
            label="Recommend jobs based on recent search behavior" 
            checked={searchBehavior.recommendBasedOnSearch}
            onChange={(c) => setSearchBehavior({ ...searchBehavior, recommendBasedOnSearch: c })}
          />
          <SettingsToggleRow 
            label="Show similar jobs on application pages" 
            checked={searchBehavior.showSimilar}
            onChange={(c) => setSearchBehavior({ ...searchBehavior, showSimilar: c })}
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
