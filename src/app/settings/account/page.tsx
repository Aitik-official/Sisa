'use client';

import { useState } from 'react';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsSectionCard from '@/components/settings/SettingsSectionCard';
import SettingsActionRow from '@/components/settings/SettingsActionRow';
import EditText from '@/components/ui/EditText';
import Button from '@/components/ui/Button';

export default function SettingsAccountPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    fullName: 'Vedant Trivedi',
    email: 'vedant@example.com',
    whatsappNumber: '+91 9876543210',
    language: 'English',
    timezone: 'Asia/Kolkata',
    country: 'India',
    theme: 'System',
    fontSize: 'Medium',
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Account settings saved successfully!'); // Mock toast
    }, 1000);
  };

  return (
    <div className="pb-8">
      <SettingsHeader
        title="Settings"
        subtitle="Manage platform preferences for your SAASA candidate account."
      />

      <div className="mb-6 font-medium text-gray-800" style={{ fontFamily: 'var(--font-primary)' }}>
        Manage your personal account details and platform display preferences.
      </div>

      <SettingsSectionCard title="Basic Account" description="Update your essential account information.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <EditText 
              value={formData.fullName} 
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} 
              className="bg-gray-50 bg-opacity-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Primary Email</label>
            <EditText 
              value={formData.email} 
              onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
            <EditText 
              value={formData.whatsappNumber} 
              onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })} 
            />
            <p className="text-xs text-gray-500 mt-1">Verification changes will be supported in the next phase.</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
            <select
              title="Language"
              value={formData.language}
              onChange={(e) => setFormData({ ...formData, language: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            >
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>Hindi</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
            <select
              title="Timezone"
              value={formData.timezone}
              onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            >
              <option>Asia/Kolkata</option>
              <option>America/New_York</option>
              <option>Europe/London</option>
              <option>Pacific/Auckland</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
            <select
              title="Country"
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
            >
              <option>India</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Australia</option>
            </select>
          </div>
        </div>
      </SettingsSectionCard>

      {/* Display preferences hidden for now */}
      {false && (
        <SettingsSectionCard title="Display Preferences" description="Customize how SAASA looks and feels.">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
              <div className="flex bg-gray-100 p-1 rounded-lg">
                {['Light', 'Dark', 'System'].map((theme) => (
                  <button
                    key={theme}
                    onClick={() => setFormData({ ...formData, theme })}
                    className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${
                      formData.theme === theme ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Font Size</label>
              <div className="flex bg-gray-100 p-1 rounded-lg">
                {['Small', 'Medium', 'Large'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setFormData({ ...formData, fontSize: size })}
                    className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${
                      formData.fontSize === size ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </SettingsSectionCard>
      )}

      <SettingsSectionCard title="Account Actions" description="Data management and irreversible account actions.">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3 border-b border-gray-100">
            <div>
              <p className="text-sm font-medium text-gray-900">Download My Data</p>
              <p className="text-xs text-gray-500 mt-0.5">Get a copy of your platform data and profile info.</p>
            </div>
            <Button className="border border-gray-300 bg-white hover:bg-gray-50">Download Data</Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3 border-b border-gray-100">
            <div>
              <p className="text-sm font-medium text-gray-900">Deactivate Account</p>
              <p className="text-xs text-gray-500 mt-0.5">Temporarily hide your profile from recruiters.</p>
            </div>
            <Button className="border border-gray-300 bg-white hover:bg-gray-50">Deactivate</Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3">
            <div>
              <p className="text-sm font-medium text-red-600">Delete Account</p>
              <p className="text-xs text-gray-500 mt-0.5">Permanently delete your account and all associated data.</p>
            </div>
            <Button className="bg-red-50 text-red-600 border border-red-200 hover:bg-red-100">Delete Account</Button>
          </div>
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
