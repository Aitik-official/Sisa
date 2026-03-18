'use client';

import { useState } from 'react';
import SettingsHeader from '@/components/settings/SettingsHeader';
import SettingsSectionCard from '@/components/settings/SettingsSectionCard';
import SettingsToggleRow from '@/components/settings/SettingsToggleRow';
import SettingsActionRow from '@/components/settings/SettingsActionRow';
import EditText from '@/components/ui/EditText';
import Button from '@/components/ui/Button';

export default function SettingsSecurityPage() {
  const [isSaving, setIsSaving] = useState(false);
  
  const [passwords, setPasswords] = useState({
    current: '',
    newPass: '',
    confirm: '',
  });

  const [twoFactor, setTwoFactor] = useState({
    sms: true,
    email: false,
    app: false,
  });

  const [alerts, setAlerts] = useState({
    newDevice: true,
    suspicious: true,
    passwordChange: true,
    sessionExpiry: false,
  });

  // Mock sessions
  const sessions = [
    { id: 1, device: 'MacBook Pro', browser: 'Chrome', location: 'New York, US', lastActive: 'Current Session' },
    { id: 2, device: 'iPhone 13', browser: 'Safari', location: 'New York, US', lastActive: '2 days ago' },
    { id: 3, device: 'Windows PC', browser: 'Edge', location: 'London, UK', lastActive: '1 week ago' },
  ];

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Security settings saved!');
    }, 1000);
  };

  const handleTwoFactorToggle = (method: 'sms' | 'email' | 'app') => {
    // Only one primary 2FA method if needed, but allowing multiple for now.
    setTwoFactor({ ...twoFactor, [method]: !twoFactor[method] });
  };

  return (
    <div className="pb-8">
      <SettingsHeader
        title="Settings"
        subtitle="Manage platform preferences for your SAASA candidate account."
      />

      <div className="mb-6 font-medium text-gray-800" style={{ fontFamily: 'var(--font-primary)' }}>
        Manage login, sessions, and security-related preferences.
      </div>

      <div className="p-4 mb-6 rounded-lg bg-orange-50 border border-orange-100 text-sm text-orange-800">
        Password-based security controls will be enabled once authentication APIs are extended. Current login relies on WhatsApp OTP.
      </div>

      <SettingsSectionCard title="Change Password" description="Update your account password securely.">
        <div className="space-y-4 max-w-lg">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
            <EditText 
              value={passwords.current} 
              onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} 
              placeholder="••••••••"
              className="bg-gray-50 bg-opacity-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
            <EditText 
              value={passwords.newPass} 
              onChange={(e) => setPasswords({ ...passwords, newPass: e.target.value })} 
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
            <EditText 
              value={passwords.confirm} 
              onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} 
              placeholder="••••••••"
            />
          </div>
          <Button className="w-full sm:w-auto bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50" disabled={true}>
            Update Password
          </Button>
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Two-Factor Authentication" description="Add an extra layer of security to your account.">
        <div className="space-y-1">
          <SettingsToggleRow 
            label="SMS OTP" 
            description="Receive a code via text message."
            checked={twoFactor.sms}
            onChange={() => handleTwoFactorToggle('sms')}
          />
          <SettingsToggleRow 
            label="Email OTP" 
            description="Receive a code via email."
            checked={twoFactor.email}
            onChange={() => handleTwoFactorToggle('email')}
          />
          <SettingsToggleRow 
            label="Authenticator App" 
            description="Use Google Authenticator or Authy."
            checked={twoFactor.app}
            onChange={() => handleTwoFactorToggle('app')}
          />
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Login Alerts" description="Get notified about important security events.">
        <div className="space-y-1">
          <SettingsToggleRow 
            label="Notify on new device login" 
            checked={alerts.newDevice}
            onChange={(c) => setAlerts({ ...alerts, newDevice: c })}
          />
          <SettingsToggleRow 
            label="Notify on suspicious login" 
            description="We'll notify you if we detect unusual login behavior."
            checked={alerts.suspicious}
            onChange={(c) => setAlerts({ ...alerts, suspicious: c })}
          />
          <SettingsToggleRow 
            label="Notify on password change" 
            checked={alerts.passwordChange}
            onChange={(c) => setAlerts({ ...alerts, passwordChange: c })}
          />
          <SettingsToggleRow 
            label="Notify on session expiry" 
            checked={alerts.sessionExpiry}
            onChange={(c) => setAlerts({ ...alerts, sessionExpiry: c })}
          />
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Active Sessions" description="Manage where you are currently logged in.">
        <div className="flex justify-end mb-4">
          <Button className="text-sm bg-white border border-gray-300 text-gray-700 hover:bg-gray-50">
            Log out of all devices
          </Button>
        </div>
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 font-medium">Device</th>
                <th className="px-4 py-3 font-medium">Browser</th>
                <th className="px-4 py-3 font-medium">Location</th>
                <th className="px-4 py-3 font-medium">Last Active</th>
                <th className="px-4 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sessions.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-3 text-gray-900 font-medium">{s.device}</td>
                  <td className="px-4 py-3 text-gray-500">{s.browser}</td>
                  <td className="px-4 py-3 text-gray-500">{s.location}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${s.lastActive === 'Current Session' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {s.lastActive}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {s.lastActive !== 'Current Session' && (
                      <button className="text-red-600 hover:text-red-800 font-medium transition-colors">
                        Logout
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SettingsSectionCard>

      <SettingsSectionCard title="Danger Zone" description="Irreversible security actions." danger>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3 border-b border-red-100">
            <div>
              <p className="text-sm font-medium text-red-700">Log out from all devices</p>
              <p className="text-xs text-red-500 mt-0.5">Force logout everywhere immediately.</p>
            </div>
            <Button className="border border-red-200 bg-white text-red-600 hover:bg-red-50">Log Out All</Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3 border-b border-red-100">
            <div>
              <p className="text-sm font-medium text-red-700">Deactivate Account</p>
              <p className="text-xs text-red-500 mt-0.5">Temporarily disable access.</p>
            </div>
            <Button className="border border-red-200 bg-white text-red-600 hover:bg-red-50">Deactivate</Button>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3">
            <div>
              <p className="text-sm font-medium text-red-700">Delete Account</p>
              <p className="text-xs text-red-500 mt-0.5">Permanently delete your account and all associated data.</p>
            </div>
            <Button className="bg-red-600 text-white hover:bg-red-700">Delete Account</Button>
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
