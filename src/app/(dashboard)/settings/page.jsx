'use client';

import { useState, useEffect } from 'react';
import Button from '@/components/Button';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    hospitalName: 'City General Hospital',
    address: '123 Healthcare Ave, Medical District',
    phone: '+1 234-567-8900',
    email: 'contact@citygeneralhospital.com',
    theme: 'light'
  });

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setSettings(prev => ({ ...prev, theme: savedTheme }));
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
  }, []);

  const handleThemeToggle = () => {
    const newTheme = settings.theme === 'light' ? 'dark' : 'light';
    setSettings({ ...settings, theme: newTheme });
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark');
  };

  const handleSave = (e) => {
    e.preventDefault();
    // In a real app, this would save to a backend
    toast.success('Settings saved successfully');
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
        Settings
      </h1>

      <div className="space-y-6">
        {/* Hospital Details */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Hospital Details
          </h2>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Hospital Name
              </label>
              <input
                type="text"
                value={settings.hospitalName}
                onChange={e => setSettings({ ...settings, hospitalName: e.target.value })}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Address
              </label>
              <textarea
                value={settings.address}
                onChange={e => setSettings({ ...settings, address: e.target.value })}
                rows={2}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Phone
              </label>
              <input
                type="tel"
                value={settings.phone}
                onChange={e => setSettings({ ...settings, phone: e.target.value })}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Email
              </label>
              <input
                type="email"
                value={settings.email}
                onChange={e => setSettings({ ...settings, email: e.target.value })}
                className="mt-1 block w-full rounded-md border dark:border-gray-700 shadow-sm p-2 dark:bg-gray-800"
              />
            </div>

            <Button type="submit">
              Save Changes
            </Button>
          </form>
        </div>

        {/* Theme Settings */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Theme Settings
          </h2>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-700 dark:text-gray-300">
              Dark Mode
            </span>
            <button
              onClick={handleThemeToggle}
              className={`
                relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent 
                transition-colors duration-200 ease-in-out focus:outline-none
                ${settings.theme === 'dark' ? 'bg-blue-600' : 'bg-gray-200'}
              `}
            >
              <span className="sr-only">Toggle theme</span>
              <span
                className={`
                  pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow
                  ring-0 transition duration-200 ease-in-out
                  ${settings.theme === 'dark' ? 'translate-x-5' : 'translate-x-0'}
                `}
              />
            </button>
          </div>
        </div>

        {/* User Management */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            User Management
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            User management features would go here in a full implementation.
          </p>
        </div>
      </div>
    </div>
  );
}
