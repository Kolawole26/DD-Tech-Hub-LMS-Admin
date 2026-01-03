'use client';

import { useState } from 'react';
import { BarChart3, TrendingUp, Users, DollarSign, Calendar, Download, Filter, PieChart, Activity, Eye, ChevronDown, MoreVertical, Target, Globe, TrendingDown } from 'lucide-react';

export default function AnalyticsDashboard() {
  const [dateRange, setDateRange] = useState('30days');
  const [activeMetric, setActiveMetric] = useState('engagement');

  const metrics = [
    { label: 'Total Students', value: '1,245', change: '+12%', icon: Users, color: 'blue', trend: 'up' },
    { label: 'Active Courses', value: '42', change: '+5%', icon: TrendingUp, color: 'green', trend: 'up' },
    { label: 'Completion Rate', value: '78%', change: '+8%', icon: PieChart, color: 'purple', trend: 'up' },
    { label: 'Revenue', value: '₦4.2M', change: '+18%', icon: DollarSign, color: 'orange', trend: 'up' },
  ];

  const engagementData = [
    { month: 'Jan', students: 850, engagement: 65 },
    { month: 'Feb', students: 920, engagement: 68 },
    { month: 'Mar', students: 980, engagement: 72 },
    { month: 'Apr', students: 1050, engagement: 75 },
    { month: 'May', students: 1120, engagement: 78 },
    { month: 'Jun', students: 1245, engagement: 82 },
  ];

  const coursePerformance = [
    { course: 'Web App Dev', students: 45, completion: 92, rating: 4.8, color: 'bg-primary-dark' },
    { course: 'Data Science', students: 32, completion: 85, rating: 4.6, color: 'bg-green-500' },
    { course: 'React Masterclass', students: 28, completion: 88, rating: 4.9, color: 'bg-purple-500' },
    { course: 'JavaScript Basics', students: 56, completion: 79, rating: 4.4, color: 'bg-orange-500' },
    { course: 'Advanced CSS', students: 24, completion: 91, rating: 4.7, color: 'bg-pink-500' },
  ];

  const geographicData = [
    { region: 'Lagos', students: 420, growth: '+15%', color: 'bg-primary-dark' },
    { region: 'Abuja', students: 280, growth: '+12%', color: 'bg-green-500' },
    { region: 'Port Harcourt', students: 195, growth: '+8%', color: 'bg-purple-500' },
    { region: 'Ibadan', students: 165, growth: '+10%', color: 'bg-orange-500' },
    { region: 'Kano', students: 125, growth: '+6%', color: 'bg-red-500' },
  ];

  const handleExportReport = () => {
    // Simulate report download
    const content = 'Analytics Report\n\nPlatform Metrics\nTotal Students: 1,245\nActive Courses: 42\nCompletion Rate: 78%\nRevenue: ₦4,250,000\n\nGenerated on: ' + new Date().toLocaleDateString();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'analytics-report-' + new Date().toISOString().split('T')[0] + '.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    // Show success message (you could use toast notification here)
    alert('Report downloaded successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 bg-gradient-to-r from-primary-dark to-primary rounded-2xl p-6 text-white">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Analytics Dashboard</h1>
            <p className="mt-2">Monitor your platform performance and student engagement</p>
          </div>
          <div className="flex items-center gap-3 mt-4 md:mt-0">
            <div className="relative">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-primary-dark"
              >
                <option value="7days">Last 7 days</option>
                <option value="30days">Last 30 days</option>
                <option value="90days">Last 90 days</option>
                <option value="1year">Last year</option>
              </select>
              <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
            </div>
            <button
              onClick={handleExportReport}
              className="flex items-center gap-2 bg-primary-dark text-white px-4 py-2 rounded-lg hover:bg-primary-light transition-colors"
            >
              <Download size={20} />
              Export Report
            </button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric) => (
            <div key={metric.label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg bg-${metric.color}-100`}>
                  <metric.icon className={`text-${metric.color}-600`} size={24} />
                </div>
                <div className="flex items-center gap-1">
                  {metric.trend === 'up' ? (
                    <TrendingUp className="text-green-500" size={16} />
                  ) : (
                    <TrendingDown className="text-red-500" size={16} />
                  )}
                  <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.change}
                  </span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{metric.value}</h3>
              <p className="text-gray-600 text-sm mt-1">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Engagement Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Engagement Overview</h2>
                <p className="text-gray-600 text-sm">Student activity over time</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <Filter size={20} className="text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <Eye size={20} className="text-gray-600" />
                </button>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">Engagement Rate</div>
                <div className="text-sm font-medium text-green-600">82% (+8%)</div>
              </div>
              <div className="h-64 flex items-end justify-between gap-2">
                {engagementData.map((item) => (
                  <div key={item.month} className="flex flex-col items-center flex-1">
                    <div className="text-xs text-gray-500 mb-2">{item.month}</div>
                    <div className="relative w-full flex justify-center">
                      <div
                        className="w-3/4 bg-primary-dark rounded-t-lg"
                        style={{ height: `${item.engagement * 2}px` }}
                      />
                    </div>
                    <div className="text-xs text-gray-600 mt-2">{item.students}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Course Performance */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Top Courses</h2>
              <MoreVertical className="text-gray-400" size={20} />
            </div>
            <div className="space-y-4">
              {coursePerformance.map((course) => (
                <div key={course.course} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 ${course.color} rounded-full`} />
                    <div>
                      <h3 className="font-medium text-gray-900">{course.course}</h3>
                      <p className="text-sm text-gray-600">{course.students} students</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-gray-900">{course.completion}%</div>
                    <div className="text-sm text-gray-600">★ {course.rating}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Geographic Distribution */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Globe className="text-gray-700" size={24} />
                <h2 className="text-xl font-semibold text-gray-900">Geographic Distribution</h2>
              </div>
              <MoreVertical className="text-gray-400" size={20} />
            </div>
            <div className="space-y-4">
              {geographicData.map((region) => (
                <div key={region.region} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">{region.region}</span>
                    <span className="text-sm text-gray-600">{region.students} students</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-full ${region.color} rounded-full`}
                      style={{ width: `${(region.students / 420) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{Math.round((region.students / 1245) * 100)}% of total</span>
                    <span className="text-green-600">{region.growth}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-primary-dark hover:bg-blue-50 transition-colors">
                <Activity className="text-blue-600 mb-2" size={24} />
                <span className="font-medium text-gray-900">Live Analytics</span>
                <span className="text-sm text-gray-600">Real-time tracking</span>
              </button>
              <button className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-green-500 hover:bg-green-50 transition-colors">
                <Target className="text-green-600 mb-2" size={24} />
                <span className="font-medium text-gray-900">Set Goals</span>
                <span className="text-sm text-gray-600">Performance targets</span>
              </button>
              <button className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-colors">
                <BarChart3 className="text-purple-600 mb-2" size={24} />
                <span className="font-medium text-gray-900">Compare Periods</span>
                <span className="text-sm text-gray-600">Historical data</span>
              </button>
              <button 
                onClick={handleExportReport}
                className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-orange-500 hover:bg-orange-50 transition-colors"
              >
                <Download className="text-orange-600 mb-2" size={24} />
                <span className="font-medium text-gray-900">Export Data</span>
                <span className="text-sm text-gray-600">CSV/PDF reports</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Data updates every 15 minutes • Last updated: Today, 10:30 AM</p>
        </div>
      </div>
    </div>
  );
}