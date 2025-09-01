import React, { useState } from 'react';
import { User, Shield, Bell, Palette } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import { clsx } from 'clsx';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

type Tab = 'profile' | 'security' | 'notifications' | 'appearance';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const { user } = useSelector((state: RootState) => state.auth);

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'appearance', name: 'Appearance', icon: Palette },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Profile Information</h3>
            <Input label="Full Name" defaultValue={user?.name} />
            <Input label="Email Address" type="email" defaultValue={user?.email} disabled />
            <Input label="Role" defaultValue={user?.role} disabled />
            <Button>Save Changes</Button>
          </div>
        );
      case 'security':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Change Password</h3>
            <Input label="Current Password" type="password" />
            <Input label="New Password" type="password" />
            <Input label="Confirm New Password" type="password" />
            <Button>Update Password</Button>
          </div>
        );
      case 'notifications':
        return (
            <div className="space-y-4">
                <h3 className="text-lg font-medium">Notification Preferences</h3>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                    <label htmlFor="email-notif">Email Notifications</label>
                    <input type="checkbox" id="email-notif" className="toggle" defaultChecked />
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                    <label htmlFor="sms-notif">SMS Notifications</label>
                    <input type="checkbox" id="sms-notif" className="toggle" />
                </div>
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
      
      <div className="flex flex-col lg:flex-row lg:space-x-8">
        <aside className="lg:w-1/4 mb-6 lg:mb-0">
          <nav className="space-y-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={clsx(
                  'w-full flex items-center px-3 py-2 text-sm font-medium rounded-md',
                  activeTab === tab.id
                    ? 'bg-blue-100 text-blue-700 dark:bg-gray-800 dark:text-blue-400'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                )}
              >
                <tab.icon className="h-5 w-5 mr-3" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="lg:w-3/4">
          <Card>
            {renderContent()}
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Settings;
