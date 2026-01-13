'use client';

import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  CreditCard, 
  Wallet, 
  Receipt, 
  Download, 
  Filter, 
  Calendar,
  Users,
  BookOpen,
  BarChart3,
  PieChart,
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  ExternalLink,
  MoreVertical,
  Eye,
  FileText,
  Share2,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Sparkles,
  LineChart,
  Activity,
  Shield,
  Lock
} from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function FinancialPage() {
  const [timeRange, setTimeRange] = useState('month');
  const [selectedView, setSelectedView] = useState('overview');
  
  // Main Stats
  const mainStats = [
    { 
      label: 'Total Revenue', 
      value: '₦4,250,000', 
      icon: DollarSign, 
      color: 'green', 
      change: '+8.5%',
      trend: 'up',
      description: 'This month\'s revenue' 
    },
    { 
      label: 'Total Expenses', 
      value: '₦1,850,000', 
      icon: Receipt, 
      color: 'red', 
      change: '+3.2%',
      trend: 'up',
      description: 'Operating costs' 
    },
    { 
      label: 'Net Profit', 
      value: '₦2,400,000', 
      icon: TrendingUp, 
      color: 'blue', 
      change: '+12.3%',
      trend: 'up',
      description: 'After expenses' 
    },
    { 
      label: 'Active Subscriptions', 
      value: '892', 
      icon: Users, 
      color: 'purple', 
      change: '+15%',
      trend: 'up',
      description: 'Monthly recurring' 
    },
  ];

  // Financial Overview
  const financialOverview = {
    revenueSources: [
      { name: 'Course Sales', amount: '₦2,850,000', percentage: 67, color: 'bg-green-500' },
      { name: 'Subscriptions', amount: '₦980,000', percentage: 23, color: 'bg-blue-500' },
      { name: 'Certifications', amount: '₦320,000', percentage: 8, color: 'bg-purple-500' },
      { name: 'Other', amount: '₦100,000', percentage: 2, color: 'bg-gray-400' },
    ],
    expenseBreakdown: [
      { category: 'Staff Salaries', amount: '₦850,000', percentage: 46 },
      { category: 'Platform Hosting', amount: '₦320,000', percentage: 17 },
      { category: 'Marketing', amount: '₦280,000', percentage: 15 },
      { category: 'Course Development', amount: '₦250,000', percentage: 14 },
      { category: 'Miscellaneous', amount: '₦150,000', percentage: 8 },
    ],
    topCourses: [
      { name: 'Web Development Bootcamp', revenue: '₦850,000', students: 245, growth: '+25%' },
      { name: 'Data Science Masterclass', revenue: '₦620,000', students: 189, growth: '+18%' },
      { name: 'Mobile App Development', revenue: '₦480,000', students: 156, growth: '+12%' },
      { name: 'UI/UX Design Pro', revenue: '₦320,000', students: 112, growth: '+8%' },
    ]
  };

  // Recent Transactions
  const recentTransactions = [
    {
      id: 1,
      type: 'income',
      description: 'Web Development Course Purchase',
      amount: '₦45,000',
      date: 'Dec 13, 2025',
      status: 'completed',
      user: 'John Doe',
      method: 'card'
    },
    {
      id: 2,
      type: 'expense',
      description: 'AWS Hosting Fee',
      amount: '₦320,000',
      date: 'Dec 12, 2025',
      status: 'completed',
      user: 'System',
      method: 'bank_transfer'
    },
    {
      id: 3,
      type: 'income',
      description: 'Annual Subscription Renewal',
      amount: '₦120,000',
      date: 'Dec 11, 2025',
      status: 'pending',
      user: 'Sarah Johnson',
      method: 'paypal'
    },
    {
      id: 4,
      type: 'income',
      description: 'Bulk Course Purchase',
      amount: '₦250,000',
      date: 'Dec 10, 2025',
      status: 'completed',
      user: 'Tech Corp Ltd',
      method: 'bank_transfer'
    },
    {
      id: 5,
      type: 'expense',
      description: 'Marketing Campaign',
      amount: '₦85,000',
      date: 'Dec 9, 2025',
      status: 'completed',
      user: 'Marketing Team',
      method: 'card'
    },
  ];

  // Upcoming Payments
  const upcomingPayments = [
    { id: 1, description: 'Server Renewal', amount: '₦150,000', dueDate: 'Dec 15, 2025', status: 'due_soon' },
    { id: 2, description: 'Staff Salaries', amount: '₦850,000', dueDate: 'Dec 20, 2025', status: 'scheduled' },
    { id: 3, description: 'Software Licenses', amount: '₦45,000', dueDate: 'Dec 25, 2025', status: 'scheduled' },
    { id: 4, description: 'Tax Payment', amount: '₦320,000', dueDate: 'Jan 5, 2026', status: 'upcoming' },
  ];

  // Financial Goals
  const financialGoals = [
    { goal: 'Q4 Revenue Target', target: '₦5,000,000', current: '₦4,250,000', progress: 85 },
    { goal: 'Expense Reduction', target: '-15%', current: '-8%', progress: 53 },
    { goal: 'New Subscriptions', target: '1,000', current: '892', progress: 89 },
  ];

  const handleExportReport = () => {
    alert('Exporting financial report...');
    // In real app, this would generate and download PDF/Excel
  };

  const handleRefreshData = () => {
    alert('Refreshing financial data...');
  };

  const handleGenerateInvoice = () => {
    alert('Generating invoice...');
  };

  const handleViewTransaction = (transaction) => {
    alert(`Viewing transaction: ${transaction.description}\nAmount: ${transaction.amount}\nDate: ${transaction.date}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-dark to-primary rounded-2xl p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Financial Management</h1>
            <p className="text-primary-lighter">Monitor revenue, expenses, and platform financial health</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-3">
            <button
              onClick={handleExportReport}
              className="px-4 py-2 bg-white text-primary-dark hover:bg-gray-100 font-semibold rounded-lg flex items-center space-x-2"
            >
              <Download size={20} />
              <span>Export Report</span>
            </button>
            <button
              onClick={handleGenerateInvoice}
              className="px-4 py-2 border-2 border-white text-white hover:bg-white/10 font-semibold rounded-lg flex items-center space-x-2"
            >
              <Receipt size={20} />
              <span>Generate Invoice</span>
            </button>
          </div>
        </div>
      </div>

      {/* Time Range & View Selector */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="flex items-center space-x-2">
              <Calendar className="text-gray-500" size={20} />
              <span className="text-sm font-medium text-gray-700">Time Range:</span>
            </div>
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              {['week', 'month', 'quarter', 'year'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                    timeRange === range
                      ? 'bg-white text-primary-dark shadow-sm'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  {range.charAt(0).toUpperCase() + range.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">View:</span>
            </div>
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              {['overview', 'revenue', 'expenses', 'reports'].map((view) => (
                <button
                  key={view}
                  onClick={() => setSelectedView(view)}
                  className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                    selectedView === view
                      ? 'bg-white text-primary-dark shadow-sm'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  {view.charAt(0).toUpperCase() + view.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {mainStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      {stat.trend === 'up' ? (
                        <ArrowUpRight className="text-green-500 mr-1" size={16} />
                      ) : (
                        <ArrowDownRight className="text-red-500 mr-1" size={16} />
                      )}
                      <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.change}
                      </span>
                      <span className="text-sm text-gray-500 ml-2">vs last {timeRange}</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg ${
                    stat.color === 'green' ? 'bg-green-100' :
                    stat.color === 'red' ? 'bg-red-100' :
                    stat.color === 'blue' ? 'bg-blue-100' :
                    'bg-purple-100'
                  }`}>
                    <Icon className={
                      stat.color === 'green' ? 'text-green-600' :
                      stat.color === 'red' ? 'text-red-600' :
                      stat.color === 'blue' ? 'text-blue-600' :
                      'text-purple-600'
                    } size={24} />
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-3">{stat.description}</p>
              </div>
            );
          })}
        </div>

        {/* Financial Goals Progress */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Financial Goals Progress</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {financialGoals.map((goal, index) => (
              <div key={index} className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-800">{goal.goal}</span>
                  <span className="text-sm font-semibold text-primary-dark">{goal.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    className="bg-primary-dark h-2 rounded-full transition-all duration-300"
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Current: {goal.current}</span>
                  <span>Target: {goal.target}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts and Detailed Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Sources */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Revenue Sources</h2>
            <button
              onClick={handleRefreshData}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Refresh Data"
            >
              <RefreshCw size={20} className="text-gray-500" />
            </button>
          </div>

          <div className="space-y-4">
            {financialOverview.revenueSources.map((source, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${source.color}`}></div>
                    <span className="font-medium text-gray-800">{source.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-800">{source.amount}</p>
                    <p className="text-sm text-gray-600">{source.percentage}% of total</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`${source.color} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${source.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Revenue Chart Placeholder */}
          <div className="mt-6">
            <div className="h-48 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <LineChart className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600">Revenue trend chart</p>
                <p className="text-sm text-gray-500 mt-2">Showing revenue distribution over time</p>
              </div>
            </div>
          </div>
        </div>

        {/* Top Performing Courses */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Top Performing Courses</h2>
            <Sparkles className="text-yellow-500" size={20} />
          </div>

          <div className="space-y-4">
            {financialOverview.topCourses.map((course, index) => (
              <div key={index} className="p-3 border border-gray-200 rounded-lg hover:border-primary-light transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-800">{course.name}</h4>
                  <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">{course.growth}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <Users size={14} className="text-gray-400" />
                    <span className="text-gray-600">{course.students} students</span>
                  </div>
                  <div className="font-bold text-primary-dark">{course.revenue}</div>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-4 p-3 border border-primary-dark text-primary-dark hover:bg-primary-lighter rounded-lg font-medium flex items-center justify-center space-x-2">
            <BarChart3 size={16} />
            <span>View All Courses Analytics</span>
          </button>
        </div>
      </div>

      {/* Transactions and Payments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Recent Transactions</h2>
            <Filter className="text-gray-500" size={20} />
          </div>

          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${
                      transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {transaction.type === 'income' ? (
                        <ArrowUpRight className="text-green-600" size={16} />
                      ) : (
                        <ArrowDownRight className="text-red-600" size={16} />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{transaction.description}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-600 mt-1">
                        <span>{transaction.user}</span>
                        <span>•</span>
                        <span>{transaction.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.type === 'income' ? '+' : '-'}{transaction.amount}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        transaction.status === 'completed' ? 'bg-green-100 text-green-800' :
                        transaction.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {transaction.status}
                      </span>
                      <button
                        onClick={() => handleViewTransaction(transaction)}
                        className="p-1 hover:bg-gray-200 rounded"
                        title="View Details"
                      >
                        <Eye size={14} className="text-gray-500" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-4 p-3 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg font-medium">
            View All Transactions
          </button>
        </div>

        {/* Upcoming Payments & Expense Breakdown */}
        <div className="space-y-6">
          {/* Upcoming Payments */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Upcoming Payments</h2>
              <AlertCircle className="text-yellow-500" size={20} />
            </div>

            <div className="space-y-3">
              {upcomingPayments.map((payment) => (
                <div key={payment.id} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-800">{payment.description}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-600 mt-1">
                        <Calendar size={14} />
                        <span>Due: {payment.dueDate}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-800">{payment.amount}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        payment.status === 'due_soon' ? 'bg-red-100 text-red-800' :
                        payment.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {payment.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Expense Breakdown */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Expense Breakdown</h2>
              <PieChart className="text-primary-dark" size={20} />
            </div>

            <div className="space-y-3">
              {financialOverview.expenseBreakdown.map((expense, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{expense.category}</span>
                    <span className="text-sm font-medium text-gray-800">{expense.amount}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-primary-dark h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${expense.percentage}%` }}
                    />
                  </div>
                  <div className="flex justify-end">
                    <span className="text-xs text-gray-500">{expense.percentage}% of expenses</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Financial Actions */}
      {/* <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Quick Financial Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/admin/financial/reports" className="bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white p-5 rounded-xl flex flex-col items-center justify-center text-center transition-all">
            <FileText size={28} className="mb-3" />
            <span className="font-semibold">Financial Reports</span>
            <span className="text-sm opacity-90 mt-1">Generate & view reports</span>
          </Link>
          
          <Link href="/admin/financial/invoices" className="bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white p-5 rounded-xl flex flex-col items-center justify-center text-center transition-all">
            <Receipt size={28} className="mb-3" />
            <span className="font-semibold">Invoice Management</span>
            <span className="text-sm opacity-90 mt-1">Create & track invoices</span>
          </Link>
          
          <Link href="/admin/financial/taxes" className="bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white p-5 rounded-xl flex flex-col items-center justify-center text-center transition-all">
            <Shield size={28} className="mb-3" />
            <span className="font-semibold">Tax Management</span>
            <span className="text-sm opacity-90 mt-1">Tax calculations & filings</span>
          </Link>
          
          <Link href="/admin/financial/settings" className="bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white p-5 rounded-xl flex flex-col items-center justify-center text-center transition-all">
            <Settings size={28} className="mb-3" />
            <span className="font-semibold">Payment Settings</span>
            <span className="text-sm opacity-90 mt-1">Configure payment methods</span>
          </Link>
        </div>
      </div> */}
    </div>
  );
}

// Settings icon component for the payment settings link
const Settings = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);