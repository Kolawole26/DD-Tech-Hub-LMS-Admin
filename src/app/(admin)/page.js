'use client';

import { BarChart3, Users, BookOpen, Award, TrendingUp, DollarSign, Clock, CheckCircle } from 'lucide-react';

export default function DashboardPage() {
  const stats = [
    { label: 'Total Students', value: '1,245', icon: Users, color: 'blue', change: '+12%' },
    { label: 'Active Courses', value: '42', icon: BookOpen, color: 'green', change: '+5%' },
    { label: 'Certificates Issued', value: '892', icon: Award, color: 'purple', change: '+18%' },
    { label: 'Revenue', value: '₦4,250,000', icon: DollarSign, color: 'orange', change: '+8%' },
  ];

  const recentActivities = [
    { id: 1, action: 'New course added', user: 'Web Development', time: '10 min ago' },
    { id: 2, action: 'Certificate generated', user: 'John Doe', time: '25 min ago' },
    { id: 3, action: 'Assessment graded', user: 'Data Science Quiz', time: '1 hour ago' },
    { id: 4, action: 'User registered', user: 'Sarah Johnson', time: '2 hours ago' },
    { id: 5, action: 'Class scheduled', user: 'React Masterclass', time: '3 hours ago' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-primary-dark to-primary rounded-2xl p-6 text-white">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-primary-lighter">Monitor key metrics and platform performance</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
                  <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'} mt-1`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                  <Icon className={`text-${stat.color}-600`} size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Platform Overview */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Platform Overview</h2>
            <select className="px-4 py-2 border border-gray-300 rounded-lg">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>

          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-600">Analytics chart would appear here</p>
              <p className="text-sm text-gray-500 mt-2">Showing user engagement and course completion trends</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-primary-dark">78%</div>
              <div className="text-sm text-gray-600 mt-1">Completion Rate</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-primary-dark">4.8</div>
              <div className="text-sm text-gray-600 mt-1">Avg. Rating</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-primary-dark">92%</div>
              <div className="text-sm text-gray-600 mt-1">Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="p-3 border border-gray-200 rounded-lg">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-primary-lighter rounded-lg">
                    <CheckCircle className="text-primary-dark" size={16} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.user}</p>
                    <div className="flex items-center space-x-1 text-xs text-gray-500 mt-1">
                      <Clock size={12} />
                      <span>{activity.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 p-3 border border-primary-dark text-primary-dark hover:bg-primary-lighter rounded-lg font-medium">
            View All Activities
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white p-6 rounded-xl flex flex-col items-center justify-center text-center transition-all">
            <BookOpen size={32} className="mb-3" />
            <span className="font-semibold text-lg">Manage Courses</span>
            <span className="text-sm opacity-90 mt-1">Add/Edit courses</span>
          </button>
          
          <button className="bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white p-6 rounded-xl flex flex-col items-center justify-center text-center transition-all">
            <Users size={32} className="mb-3" />
            <span className="font-semibold text-lg">User Management</span>
            <span className="text-sm opacity-90 mt-1">View all users</span>
          </button>
          
          <button className="bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white p-6 rounded-xl flex flex-col items-center justify-center text-center transition-all">
            <Award size={32} className="mb-3" />
            <span className="font-semibold text-lg">Certificates</span>
            <span className="text-sm opacity-90 mt-1">Generate certificates</span>
          </button>
          
          <button className="bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white p-6 rounded-xl flex flex-col items-center justify-center text-center transition-all">
            <TrendingUp size={32} className="mb-3" />
            <span className="font-semibold text-lg">Analytics</span>
            <span className="text-sm opacity-90 mt-1">View reports</span>
          </button>
        </div>
      </div>
    </div>
  );
}