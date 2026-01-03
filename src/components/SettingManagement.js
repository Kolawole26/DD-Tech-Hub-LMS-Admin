'use client';

import { useState } from 'react';
import { User, Mail, Phone, MapPin, Lock, Eye, EyeOff, Check, Upload, Shield, Bell, Globe, CreditCard } from 'lucide-react';

export default function SettingManagement() {
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // User profile data
  const [profile, setProfile] = useState({
    name: 'Adebayo Johnson',
    email: 'adebayo.johnson@example.com',
    phone: '+234 812 345 6789',
    location: 'Lagos, Nigeria',
    bio: 'Passionate educator and lifelong learner. Currently focusing on React development and UI/UX design.',
    avatar: 'AJ'
  });

  // Password change form
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Notification settings
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    courseUpdates: true,
    marketingEmails: false,
    weeklyDigest: true,
  });

  // Privacy settings
  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showOnlineStatus: true,
    allowMessages: 'anyone',
    showActivity: true,
  });

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    console.log('Updating profile:', profile);
    alert('Profile updated successfully!');
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('New passwords do not match!');
      return;
    }
    console.log('Changing password...');
    alert('Password changed successfully!');
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      console.log('Uploading file:', file.name);
      // Simulate file upload
      setTimeout(() => {
        alert('Profile picture updated successfully!');
      }, 1000);
    }
  };

  const handleNotificationToggle = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handlePrivacyChange = (key, value) => {
    setPrivacy(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className=" bg-gray-50 p-4 md:p-6">
      <div className="">
        {/* Header */}
              <div className="bg-gradient-to-r from-primary-dark to-primary rounded-2xl p-6 text-white mb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Account Settings</h1>
            <p className="text-primary-lighter">Manage your account information and preferences</p>
          </div>
          <div className="mt-4 md:mt-0">
            {/* <button
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-3 bg-white text-gray-800 hover:bg-gray-100 font-semibold rounded-lg disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button> */}
          </div>
        </div>
      </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary-dark rounded-full flex items-center justify-center text-white font-semibold">
                  {profile.avatar}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{profile.name}</h3>
                  <p className="text-sm text-gray-600">Admin Account</p>
                </div>
              </div>

              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${activeTab === 'profile' ? 'bg-primary-lighter text-primary-dark border border-primary-lighter' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <User size={18} />
                  Profile Information
                </button>
                <button
                  onClick={() => setActiveTab('password')}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${activeTab === 'password' ? 'bg-primary-lighter text-primary-dark border border-primary-lighter' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <Lock size={18} />
                  Password & Security
                </button>
                {/* <button
                  onClick={() => setActiveTab('notifications')}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${activeTab === 'notifications' ? 'bg-primary-lighter text-primary-dark border border-primary-lighter' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <Bell size={18} />
                  Notifications
                </button>
                <button
                  onClick={() => setActiveTab('privacy')}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${activeTab === 'privacy' ? 'bg-primary-lighter text-primary-dark border border-primary-lighter' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <Shield size={18} />
                  Privacy & Safety
                </button>
                <button
                  onClick={() => setActiveTab('billing')}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${activeTab === 'billing' ? 'bg-primary-lighter text-primary-dark border border-primary-lighter' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <CreditCard size={18} />
                  Billing
                </button> */}
              </nav>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="text-sm text-gray-600">Account Status</div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-green-700">Active</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Profile Information */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Profile Information</h2>
                
                <form onSubmit={handleProfileUpdate}>
                  <div className="space-y-6">
                    {/* Profile Picture */}
                    <div className="flex flex-col items-center mb-6">
                      <div className="relative">
                        <div className="w-24 h-24 bg-primary-lighter rounded-full flex items-center justify-center text-primary-dark text-2xl font-semibold mb-4">
                          {profile.avatar}
                        </div>
                        <label className="absolute bottom-4 right-0 bg-primary-dark text-white p-2 rounded-full cursor-pointer hover:bg-primary-light">
                          <Upload size={16} />
                          <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileUpload}
                          />
                        </label>
                      </div>
                      <p className="text-sm text-gray-600">Click the icon to upload a new photo</p>
                    </div>

                    {/* Form Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center gap-2">
                            <User size={16} />
                            Full Name
                          </div>
                        </label>
                        <input
                          type="text"
                          value={profile.name}
                          onChange={(e) => setProfile({...profile, name: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light"
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center gap-2">
                            <Mail size={16} />
                            Email Address
                          </div>
                        </label>
                        <input
                          type="email"
                          value={profile.email}
                          onChange={(e) => setProfile({...profile, email: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light"
                          placeholder="Enter your email"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center gap-2">
                            <Phone size={16} />
                            Phone Number
                          </div>
                        </label>
                        <input
                          type="tel"
                          value={profile.phone}
                          onChange={(e) => setProfile({...profile, phone: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light"
                          placeholder="Enter your phone number"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <div className="flex items-center gap-2">
                            <MapPin size={16} />
                            Location
                          </div>
                        </label>
                        <input
                          type="text"
                          value={profile.location}
                          onChange={(e) => setProfile({...profile, location: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light"
                          placeholder="Enter your location"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bio
                      </label>
                      <textarea
                        value={profile.bio}
                        onChange={(e) => setProfile({...profile, bio: e.target.value})}
                        rows={4}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light"
                        placeholder="Tell us about yourself..."
                      />
                    </div>

                    <div className="flex justify-end pt-4 border-t border-gray-200">
                      <button
                        type="submit"
                        className="bg-primary-dark text-white px-6 py-2 rounded-lg hover:bg-primary-light transition-colors flex items-center gap-2"
                      >
                        <Check size={18} />
                        Save Changes
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}

            {/* Password & Security */}
            {activeTab === 'password' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Password & Security</h2>
                
                <form onSubmit={handlePasswordChange}>
                  <div className="space-y-6">
                    <div className="bg-blue-50 p-4 rounded-lg mb-6">
                      <div className="flex items-start gap-3">
                        <Shield className="text-blue-600 mt-0.5" size={20} />
                        <div>
                          <h3 className="font-medium text-gray-900">Security Tips</h3>
                          <ul className="text-sm text-gray-600 mt-2 space-y-1">
                            <li>• Use a strong password with at least 8 characters</li>
                            <li>• Include numbers, letters, and special characters</li>
                            <li>• Don't reuse passwords from other sites</li>
                            <li>• Change your password regularly</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={passwordForm.currentPassword}
                          onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light"
                          placeholder="Enter current password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          New Password
                        </label>
                        <div className="relative">
                          <input
                            type={showNewPassword ? "text" : "password"}
                            value={passwordForm.newPassword}
                            onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light"
                            placeholder="Enter new password"
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                          >
                            {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Confirm New Password
                        </label>
                        <div className="relative">
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            value={passwordForm.confirmPassword}
                            onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light"
                            placeholder="Confirm new password"
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                          >
                            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Password Strength Indicator */}
                    {passwordForm.newPassword && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Password Strength:</span>
                          <span className="font-medium text-green-600">Strong</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="w-4/5 bg-green-500 h-2 rounded-full"></div>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end pt-4 border-t border-gray-200">
                      <button
                        type="submit"
                        className="bg-primary-dark text-white px-6 py-2 rounded-lg hover:bg-primary-light transition-colors"
                      >
                        Change Password
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}

            {/* Notifications */}
            {activeTab === 'notifications' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Notification Preferences</h2>
                
                <div className="space-y-6">
                  {Object.entries(notifications).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between py-3 border-b border-gray-200 last:border-0">
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {key.split(/(?=[A-Z])/).join(' ').replace(/^\w/, c => c.toUpperCase())}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {key === 'emailNotifications' && 'Receive notifications via email'}
                          {key === 'pushNotifications' && 'Receive push notifications'}
                          {key === 'courseUpdates' && 'Get updates about your courses'}
                          {key === 'marketingEmails' && 'Receive promotional emails'}
                          {key === 'weeklyDigest' && 'Weekly summary of your activity'}
                        </p>
                      </div>
                      <button
                        onClick={() => handleNotificationToggle(key)}
                        className={`w-12 h-6 rounded-full transition-colors ${value ? 'bg-primary-dark' : 'bg-gray-300'}`}
                      >
                        <div className={`w-5 h-5 rounded-full bg-white transform transition-transform ${value ? 'translate-x-7' : 'translate-x-1'}`}></div>
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end pt-6 border-t border-gray-200 mt-6">
                  <button
                    onClick={() => console.log('Saving notification preferences:', notifications)}
                    className="bg-primary-dark text-white px-6 py-2 rounded-lg hover:bg-primary-light transition-colors"
                  >
                    Save Preferences
                  </button>
                </div>
              </div>
            )}

            {/* Privacy & Safety */}
            {activeTab === 'privacy' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Privacy & Safety</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Profile Visibility</h3>
                    <div className="space-y-2">
                      {['public', 'private', 'connections-only'].map((option) => (
                        <label key={option} className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="visibility"
                            checked={privacy.profileVisibility === option}
                            onChange={() => handlePrivacyChange('profileVisibility', option)}
                            className="text-blue-600"
                          />
                          <span className="text-gray-700">
                            {option === 'public' && 'Public (Anyone can see your profile)'}
                            {option === 'private' && 'Private (Only you can see your profile)'}
                            {option === 'connections-only' && 'Connections Only (Only your connections can see your profile)'}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Show Online Status</h3>
                        <p className="text-sm text-gray-600">Let others see when you're online</p>
                      </div>
                      <button
                        onClick={() => handlePrivacyChange('showOnlineStatus', !privacy.showOnlineStatus)}
                        className={`w-12 h-6 rounded-full transition-colors ${privacy.showOnlineStatus ? 'bg-primary-dark' : 'bg-gray-300'}`}
                      >
                        <div className={`w-5 h-5 rounded-full bg-white transform transition-transform ${privacy.showOnlineStatus ? 'translate-x-7' : 'translate-x-1'}`}></div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Show Activity</h3>
                        <p className="text-sm text-gray-600">Share your learning activity</p>
                      </div>
                      <button
                        onClick={() => handlePrivacyChange('showActivity', !privacy.showActivity)}
                        className={`w-12 h-6 rounded-full transition-colors ${privacy.showActivity ? 'bg-primary-dark' : 'bg-gray-300'}`}
                      >
                        <div className={`w-5 h-5 rounded-full bg-white transform transition-transform ${privacy.showActivity ? 'translate-x-7' : 'translate-x-1'}`}></div>
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Who can message you?</h3>
                    <select
                      value={privacy.allowMessages}
                      onChange={(e) => handlePrivacyChange('allowMessages', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light"
                    >
                      <option value="anyone">Anyone</option>
                      <option value="connections">Connections Only</option>
                      <option value="nobody">Nobody</option>
                    </select>
                  </div>

                  <div className="flex justify-end pt-6 border-t border-gray-200">
                    <button
                      onClick={() => console.log('Saving privacy settings:', privacy)}
                      className="bg-primary-dark text-white px-6 py-2 rounded-lg hover:bg-primary-light transition-colors"
                    >
                      Save Privacy Settings
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Billing */}
            {activeTab === 'billing' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Billing Information</h2>
                
                <div className="space-y-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Current Plan</h3>
                        <p className="text-2xl font-bold text-gray-900 mt-1">Premium Plan</p>
                        <p className="text-sm text-gray-600 mt-1">₦15,000/month</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Next Billing Date</div>
                        <div className="font-medium text-gray-900">Feb 15, 2024</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900 mb-4">Payment Methods</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-6 bg-primary-dark rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">VISA</span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">**** **** **** 4242</p>
                            <p className="text-sm text-gray-600">Expires 12/25</p>
                          </div>
                        </div>
                        <button className="text-blue-600 hover:text-blue-800 text-sm">
                          Remove
                        </button>
                      </div>

                      <button className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-500 hover:bg-blue-50 transition-colors">
                        <CreditCard className="inline-block mr-2 text-gray-400" size={18} />
                        <span className="text-gray-700">Add New Payment Method</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900 mb-4">Billing History</h3>
                    <div className="space-y-3">
                      {[
                        { date: 'Jan 15, 2024', amount: '₦15,000', status: 'Paid' },
                        { date: 'Dec 15, 2023', amount: '₦15,000', status: 'Paid' },
                        { date: 'Nov 15, 2023', amount: '₦15,000', status: 'Paid' },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-900">{item.date}</p>
                            <p className="text-sm text-gray-600">Monthly Subscription</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-gray-900">{item.amount}</p>
                            <span className="text-sm px-2 py-1 bg-green-100 text-green-800 rounded-full">
                              {item.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Need help? Contact our support team at support@edutech.com</p>
        </div>
      </div>
    </div>
  );
}