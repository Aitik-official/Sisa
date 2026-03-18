'use client';

import { useState } from 'react';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsSectionCard from '@/components/settings/SettingsSectionCard';
import SettingsToggleRow from '@/components/settings/SettingsToggleRow';
import SettingsActionRow from '@/components/settings/SettingsActionRow';

export default function SettingsPrivacyVisibilityPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [visibility, setVisibility] = useState('Only Companies I Apply To');
  const [resumeOpts, setResumeOpts] = useState({
    allowDownload: false,
    allowPreview: true,
    hideContactInfo: false,
    autoShare: true,
  });
  const [discoveryOpts, setDiscoveryOpts] = useState({
    allowSearch: true,
    allowInvites: true,
    allowBookmarks: true,
    showInRec: true,
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Privacy & Visibility settings saved!');
    }, 1000);
  };

  return (
    <div className="pb-8">
      <SettingsHeader
        title="Settings"
        subtitle="Manage platform preferences for your SAASA candidate account."
      />

      <div className="mb-6 font-medium text-gray-800" style={{ fontFamily: 'var(--font-primary)' }}>
        Manage privacy, visibility, and how your account appears within the platform.
      </div>

      <div className="p-4 mb-6 rounded-lg bg-blue-50 border border-blue-100 text-sm text-blue-800">
        <strong>Note:</strong> These settings control platform-level privacy only. Resume and profile content continues to be managed in the Profile section.
      </div>

      <SettingsSectionCard title="Profile Visibility" description="Control who can see your basic profile data.">
        <div className="space-y-3">
          {['Public to Recruiters', 'Only Companies I Apply To', 'Private'].map((opt) => (
            <label key={opt} className="flex items-start gap-3 cursor-pointer p-3 border rounded-lg hover:bg-gray-50 transition-colors border-gray-200">
              <input
                type="radio"
                name="profile-visibility"
                value={opt}
                checked={visibility === opt}
                onChange={(e) => setVisibility(e.target.value)}
                className="mt-1 w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <div>
                <p className="text-sm font-medium text-gray-900">{opt}</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {opt === 'Public to Recruiters' && 'Any recruiter on SAASA can view your profile and contact you.'}
                  {opt === 'Only Companies I Apply To' && 'Only companies where you submit an application can view your profile.'}
                  {opt === 'Private' && 'Your profile is completely hidden. You can apply, but won\'t be discovered.'}
                </p>
              </div>
            </label>
          ))}
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Resume Visibility" description="Control how your uploaded resume document is shared.">
        <div className="space-y-1">
          <SettingsToggleRow 
            label="Allow Resume Download" 
            description="Recruiters can download the original PDF/DOCX file."
            checked={resumeOpts.allowDownload}
            onChange={(c) => setResumeOpts({ ...resumeOpts, allowDownload: c })}
          />
          <SettingsToggleRow 
            label="Allow Resume Preview" 
            description="Recruiters can view an inline preview of your resume."
            checked={resumeOpts.allowPreview}
            onChange={(c) => setResumeOpts({ ...resumeOpts, allowPreview: c })}
          />
          <SettingsToggleRow 
            label="Hide Contact Information" 
            description="Mask phone and email on your resume when previewed by unapplied companies."
            checked={resumeOpts.hideContactInfo}
            onChange={(c) => setResumeOpts({ ...resumeOpts, hideContactInfo: c })}
          />
          <SettingsToggleRow 
            label="Auto-share Resume when applying" 
            description="Automatically attach your default resume to applications."
            checked={resumeOpts.autoShare}
            onChange={(c) => setResumeOpts({ ...resumeOpts, autoShare: c })}
          />
          <p className="text-xs text-gray-500 italic px-1 mt-2">Auto-share functionality will be fully implemented in the next phase.</p>
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Recruiter Discovery" description="Advanced controls for discovery and recruiter actions.">
        <div className="space-y-1">
          <SettingsToggleRow 
            label="Allow recruiters to find my profile in search" 
            checked={discoveryOpts.allowSearch}
            onChange={(c) => setDiscoveryOpts({ ...discoveryOpts, allowSearch: c })}
          />
          <SettingsToggleRow 
            label="Allow recruiters to send interview invites" 
            checked={discoveryOpts.allowInvites}
            onChange={(c) => setDiscoveryOpts({ ...discoveryOpts, allowInvites: c })}
          />
          <SettingsToggleRow 
            label="Allow companies to save/bookmark my profile" 
            checked={discoveryOpts.allowBookmarks}
            onChange={(c) => setDiscoveryOpts({ ...discoveryOpts, allowBookmarks: c })}
          />
          <SettingsToggleRow 
            label="Show profile in recommendations" 
            description="Allow AI to recommend your profile to hiring managers looking for similar talent."
            checked={discoveryOpts.showInRec}
            onChange={(c) => setDiscoveryOpts({ ...discoveryOpts, showInRec: c })}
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
