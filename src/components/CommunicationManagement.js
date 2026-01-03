'use client';

import { useState } from 'react';
import { Search, Filter, Clock, MessageSquare, User, CheckCircle, AlertCircle, Mail, Phone, FileText, HelpCircle, Send, MoreVertical, Tag, UserPlus, BookOpen, ThumbsUp, ThumbsDown, TrendingUp, Shield, Eye } from 'lucide-react';

export default function CommunicationManagement() {
  const [activeTab, setActiveTab] = useState('tickets');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [newTicket, setNewTicket] = useState({
    subject: '',
    message: '',
    priority: 'medium',
    category: 'technical',
  });
  const [quickResponse, setQuickResponse] = useState('');
  const [showNewTicketModal, setShowNewTicketModal] = useState(false);

  // Sample data
  const supportTickets = [
    { id: 'TKT-001', user: { name: 'Adeola Johnson', email: 'adeola@example.com', avatar: 'AJ' }, subject: 'Course access issue', message: 'I cannot access my enrolled courses after payment confirmation.', status: 'open', priority: 'high', channel: 'email', assignedTo: 'Admin 1', createdAt: '2024-01-10 14:30', updatedAt: '2024-01-10 15:45', category: 'technical', responseTime: 1.25 },
    { id: 'TKT-002', user: { name: 'Chinedu Okoro', email: 'chinedu@example.com', avatar: 'CO' }, subject: 'Payment refund request', message: 'Requesting refund for duplicate payment made yesterday.', status: 'in-progress', priority: 'urgent', channel: 'chat', assignedTo: 'Admin 2', createdAt: '2024-01-10 10:15', updatedAt: '2024-01-10 11:30', category: 'billing', responseTime: 0.5 },
    { id: 'TKT-003', user: { name: 'Bisi Adekunle', email: 'bisi@example.com', avatar: 'BA' }, subject: 'Certificate download', message: 'Unable to download course completion certificate.', status: 'resolved', priority: 'medium', channel: 'ticket', assignedTo: 'Admin 3', createdAt: '2024-01-09 09:45', updatedAt: '2024-01-10 16:20', category: 'certificates', responseTime: 2 },
    { id: 'TKT-004', user: { name: 'Emeka Nwosu', email: 'emeka@example.com', avatar: 'EN' }, subject: 'Course content question', message: 'Clarification needed on Module 3, Lecture 5 of React course.', status: 'closed', priority: 'low', channel: 'email', assignedTo: 'Admin 1', createdAt: '2024-01-08 13:20', updatedAt: '2024-01-09 10:15', category: 'course-content', responseTime: 4 },
    { id: 'TKT-005', user: { name: 'Fatima Bello', email: 'fatima@example.com', avatar: 'FB' }, subject: 'Account suspension', message: 'My account was suspended without explanation.', status: 'open', priority: 'high', channel: 'phone', assignedTo: 'Admin 2', createdAt: '2024-01-10 16:00', updatedAt: '2024-01-10 16:00', category: 'account', responseTime: 0.25 },
  ];

  const faqs = [
    { id: 'FAQ-001', question: 'How do I reset my password?', answer: 'Click "Forgot Password" on login page, enter your email, and follow the reset link sent to your inbox.', category: 'Account', views: 1245, helpful: 98, tags: ['password', 'security', 'login'] },
    { id: 'FAQ-002', question: 'How long does certificate processing take?', answer: 'Certificates are generated instantly upon course completion. Allow 24-48 hours for system updates if not immediately visible.', category: 'Certificates', views: 892, helpful: 87, tags: ['certificates', 'completion'] },
    { id: 'FAQ-003', question: 'What payment methods are accepted?', answer: 'We accept bank transfers, credit/debit cards (Visa, MasterCard), and payment through Flutterwave and Paystack.', category: 'Billing', views: 1567, helpful: 142, tags: ['payment', 'billing', 'pricing'] },
    { id: 'FAQ-004', question: 'Can I download course materials for offline use?', answer: 'Yes, most course materials can be downloaded. Look for the download icon next to each lecture video or resource.', category: 'Course Access', views: 743, helpful: 65, tags: ['download', 'offline', 'materials'] },
    { id: 'FAQ-005', question: 'How do I enroll in multiple courses?', answer: 'Browse courses, click "Enroll Now" on each course page, or use bulk enrollment from your dashboard.', category: 'Enrollment', views: 532, helpful: 49, tags: ['enrollment', 'courses'] },
  ];

  const knowledgeBaseArticles = [
    { id: 'KB-001', title: 'Complete Guide to Platform Navigation', description: 'Learn how to efficiently navigate through all platform features and tools.', category: 'Getting Started', author: 'Admin Team', lastUpdated: '2024-01-08', views: 2100, tags: ['navigation', 'guide', 'tutorial'] },
    { id: 'KB-002', title: 'Troubleshooting Common Technical Issues', description: 'Step-by-step solutions for frequent technical problems encountered by users.', category: 'Technical Support', author: 'Tech Team', lastUpdated: '2024-01-05', views: 1850, tags: ['technical', 'troubleshooting', 'issues'] },
    { id: 'KB-003', title: 'Course Completion and Certification Process', description: 'Detailed explanation of course completion requirements and certificate issuance.', category: 'Certificates', author: 'Academic Team', lastUpdated: '2024-01-03', views: 1560, tags: ['certification', 'completion', 'grading'] },
    { id: 'KB-004', title: 'Advanced Platform Features for Power Users', description: 'Discover hidden features and advanced functionality to enhance your learning experience.', category: 'Advanced Features', author: 'Product Team', lastUpdated: '2023-12-28', views: 890, tags: ['advanced', 'features', 'tips'] },
  ];

  const supportAgents = [
    { id: 'AG-001', name: 'Admin 1', email: 'admin1@edutech.com', role: 'Senior Support', ticketsAssigned: 42, avgResponseTime: 1.2, satisfactionRate: 96, status: 'online' },
    { id: 'AG-002', name: 'Admin 2', email: 'admin2@edutech.com', role: 'Billing Specialist', ticketsAssigned: 28, avgResponseTime: 0.8, satisfactionRate: 92, status: 'busy' },
    { id: 'AG-003', name: 'Admin 3', email: 'admin3@edutech.com', role: 'Technical Support', ticketsAssigned: 35, avgResponseTime: 2.1, satisfactionRate: 94, status: 'online' },
    { id: 'AG-004', name: 'Admin 4', email: 'admin4@edutech.com', role: 'General Support', ticketsAssigned: 19, avgResponseTime: 1.5, satisfactionRate: 89, status: 'offline' },
  ];

  const metrics = {
    totalTickets: 156,
    avgResponseTime: '1.8 hours',
    resolutionRate: '92%',
    satisfactionRate: '94%',
    openTickets: 23,
    inProgressTickets: 18,
    resolvedThisWeek: 42,
  };

  const quickResponses = [
    'Thank you for reaching out. We are looking into this and will get back to you shortly.',
    'Your payment has been confirmed. Course access should be granted within the next 15 minutes.',
    'Please clear your browser cache and try again. If issue persists, contact technical support.',
    'The certificate download feature is currently undergoing maintenance. Please try again in 2 hours.',
    'We have escalated your request to our billing department. You will receive an update within 24 hours.',
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'bg-red-100 text-red-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-blue-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const handleSendResponse = (ticketId) => {
    console.log('Sending response to ticket:', ticketId);
    alert(`Response sent to ${ticketId}`);
  };

  const handleAssignTicket = (ticketId, agentName) => {
    console.log(`Assigning ticket ${ticketId} to ${agentName}`);
    alert(`Ticket ${ticketId} assigned to ${agentName}`);
  };

  const handleCreateTicket = () => {
    console.log('Creating new ticket:', newTicket);
    alert('New ticket created successfully');
    setNewTicket({ subject: '', message: '', priority: 'medium', category: 'technical' });
    setShowNewTicketModal(false);
  };

  const filteredTickets = supportTickets.filter(ticket => {
    const matchesSearch = ticket.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ticket.user.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = selectedPriority === 'all' || ticket.priority === selectedPriority;
    const matchesStatus = selectedStatus === 'all' || ticket.status === selectedStatus;
    return matchesSearch && matchesPriority && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 bg-gradient-to-r from-primary-dark to-primary rounded-2xl p-6 text-white">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Communication & Support Management</h1>
              <p className="mt-2">Providing timely communication and support services to users</p>
            </div>
            <div className="flex items-center gap-3 mt-4 md:mt-0">
              <button
                onClick={() => setShowNewTicketModal(true)}
                className="flex items-center gap-2 bg-primary-dark text-white px-4 py-2 rounded-lg hover:bg-primary-light transition-colors"
              >
                <MessageSquare size={20} />
                New Ticket
              </button>
              <button className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                <Filter size={20} />
                Filters
              </button>
            </div>
          </div>

          {/* Metrics Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-sm text-gray-600">Total Tickets</div>
              <div className="text-2xl font-bold text-gray-900">{metrics.totalTickets}</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-sm text-gray-600">Avg Response Time</div>
              <div className="text-2xl font-bold text-blue-600">{metrics.avgResponseTime}</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-sm text-gray-600">Resolution Rate</div>
              <div className="text-2xl font-bold text-green-600">{metrics.resolutionRate}</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-sm text-gray-600">Satisfaction</div>
              <div className="text-2xl font-bold text-purple-600">{metrics.satisfactionRate}</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-sm text-gray-600">Open Tickets</div>
              <div className="text-2xl font-bold text-orange-600">{metrics.openTickets}</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-sm text-gray-600">Resolved This Week</div>
              <div className="text-2xl font-bold text-teal-600">{metrics.resolvedThisWeek}</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setActiveTab('tickets')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'tickets' ? 'bg-primary-dark text-white' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'}`}
            >
              <div className="flex items-center gap-2">
                <MessageSquare size={18} />
                Support Tickets
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full ml-2">
                  {metrics.openTickets + metrics.inProgressTickets}
                </span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('knowledge-base')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'knowledge-base' ? 'bg-primary-dark text-white' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'}`}
            >
              <div className="flex items-center gap-2">
                <BookOpen size={18} />
                Knowledge Base
              </div>
            </button>
            <button
              onClick={() => setActiveTab('agents')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'agents' ? 'bg-primary-dark text-white' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'}`}
            >
              <div className="flex items-center gap-2">
                <UserPlus size={18} />
                Support Agents
              </div>
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'analytics' ? 'bg-primary-dark text-white' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'}`}
            >
              <div className="flex items-center gap-2">
                <TrendingUp size={18} />
                Analytics
              </div>
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Search and Filters */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search tickets, users, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="flex flex-wrap gap-3">
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Priorities</option>
                  <option value="urgent">Urgent</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="open">Open</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </div>
          </div>

          {/* Content based on active tab */}
          <div className="p-6">
            {activeTab === 'tickets' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Support Tickets ({filteredTickets.length})</h2>
                  <div className="text-sm text-gray-600">
                    Showing {filteredTickets.length} of {supportTickets.length} tickets
                  </div>
                </div>

                {filteredTickets.map((ticket) => (
                  <div key={ticket.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${getPriorityColor(ticket.priority)}`} />
                            <span className="font-medium text-gray-900">{ticket.id}</span>
                          </div>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(ticket.status)}`}>
                            {ticket.status.toUpperCase()}
                          </span>
                          <span className="text-sm text-gray-600">via {ticket.channel}</span>
                        </div>
                        <h3 className="font-medium text-gray-900 mb-1">{ticket.subject}</h3>
                        <p className="text-sm text-gray-600 mb-3">{ticket.message}</p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <User size={14} />
                            <span>{ticket.user.name}</span>
                            <span className="text-gray-400">•</span>
                            <span>{ticket.user.email}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={14} />
                            <span>Created: {ticket.createdAt}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <AlertCircle size={14} />
                            <span>Response: {ticket.responseTime}h</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Tag size={14} />
                            <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded text-xs">{ticket.category}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <div className="text-sm text-gray-600 mb-1">Assigned to: {ticket.assignedTo}</div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleSendResponse(ticket.id)}
                            className="flex-1 bg-primary-dark text-white px-3 py-2 rounded-lg text-sm hover:bg-primary-light transition-colors flex items-center justify-center gap-1"
                          >
                            <Send size={14} />
                            Respond
                          </button>
                          <button
                            onClick={() => handleAssignTicket(ticket.id, 'Admin 1')}
                            className="flex-1 border border-gray-300 text-gray-700 px-3 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
                          >
                            Reassign
                          </button>
                          <button className="p-2 text-gray-400 hover:text-gray-700">
                            <MoreVertical size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'knowledge-base' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* FAQs Section */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-semibold text-gray-900">Frequently Asked Questions</h2>
                      <button className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1">
                        <HelpCircle size={16} />
                        Add New FAQ
                      </button>
                    </div>
                    <div className="space-y-4">
                      {faqs.map((faq) => (
                        <div key={faq.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-medium text-gray-900">{faq.question}</h3>
                            <span className="text-xs text-gray-500">{faq.category}</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">{faq.answer}</p>
                          <div className="flex flex-wrap items-center justify-between">
                            <div className="flex flex-wrap gap-1 mb-2">
                              {faq.tags.map((tag) => (
                                <span key={tag} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <Eye size={14} />
                                {faq.views}
                              </span>
                              <span className="flex items-center gap-1">
                                <ThumbsUp size={14} />
                                {faq.helpful} helpful
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Knowledge Base Articles */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-semibold text-gray-900">Knowledge Base Articles</h2>
                      <button className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1">
                        <FileText size={16} />
                        New Article
                      </button>
                    </div>
                    <div className="space-y-4">
                      {knowledgeBaseArticles.map((article) => (
                        <div key={article.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-medium text-gray-900">{article.title}</h3>
                            <span className="text-xs text-gray-500">{article.category}</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">{article.description}</p>
                          <div className="flex flex-wrap items-center justify-between">
                            <div className="flex flex-wrap gap-1 mb-2">
                              {article.tags.map((tag) => (
                                <span key={tag} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <div className="text-sm text-gray-600">
                              <div className="flex items-center gap-2">
                                <span>By {article.author}</span>
                                <span className="text-gray-400">•</span>
                                <span>Updated: {article.lastUpdated}</span>
                                <span className="text-gray-400">•</span>
                                <span className="flex items-center gap-1">
                                  <Eye size={14} />
                                  {article.views}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quick Response Templates */}
                <div className="border-t border-gray-200 pt-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Response Templates</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {quickResponses.map((response, index) => (
                      <button
                        key={index}
                        onClick={() => setQuickResponse(response)}
                        className="text-left border border-gray-200 rounded-lg p-4 hover:border-blue-500 hover:bg-blue-50 transition-colors"
                      >
                        <div className="text-sm text-gray-600">{response.substring(0, 100)}...</div>
                        <div className="text-xs text-gray-500 mt-2">Click to use</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'agents' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {supportAgents.map((agent) => (
                    <div key={agent.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${agent.status === 'online' ? 'bg-green-500' : agent.status === 'busy' ? 'bg-yellow-500' : 'bg-gray-400'}`}>
                            {agent.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{agent.name}</h3>
                            <p className="text-sm text-gray-600">{agent.role}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${agent.status === 'online' ? 'bg-green-100 text-green-800' : agent.status === 'busy' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
                          {agent.status}
                        </span>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Tickets Assigned</span>
                          <span className="font-medium">{agent.ticketsAssigned}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Avg Response Time</span>
                          <span className="font-medium text-blue-600">{agent.avgResponseTime}h</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Satisfaction Rate</span>
                          <span className="font-medium text-green-600">{agent.satisfactionRate}%</span>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <button className="flex-1 border border-gray-300 text-gray-700 px-3 py-2 rounded text-sm hover:bg-gray-50 transition-colors">
                          Message
                        </button>
                        <button className="flex-1 bg-primary-dark text-white px-3 py-2 rounded text-sm hover:bg-primary-light transition-colors">
                          Assign Ticket
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Agent Performance Metrics</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-medium text-gray-900 mb-2">Response Time Leaderboard</h3>
                      <div className="space-y-2">
                        {[...supportAgents].sort((a, b) => a.avgResponseTime - b.avgResponseTime).map((agent, index) => (
                          <div key={agent.id} className="flex items-center justify-between text-sm">
                            <span className="text-gray-700">{index + 1}. {agent.name}</span>
                            <span className="font-medium">{agent.avgResponseTime}h</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-medium text-gray-900 mb-2">Satisfaction Ranking</h3>
                      <div className="space-y-2">
                        {[...supportAgents].sort((a, b) => b.satisfactionRate - a.satisfactionRate).map((agent, index) => (
                          <div key={agent.id} className="flex items-center justify-between text-sm">
                            <span className="text-gray-700">{index + 1}. {agent.name}</span>
                            <span className="font-medium text-green-600">{agent.satisfactionRate}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="font-medium text-gray-900 mb-2">Ticket Volume</h3>
                      <div className="space-y-2">
                        {[...supportAgents].sort((a, b) => b.ticketsAssigned - a.ticketsAssigned).map((agent, index) => (
                          <div key={agent.id} className="flex items-center justify-between text-sm">
                            <span className="text-gray-700">{index + 1}. {agent.name}</span>
                            <span className="font-medium">{agent.ticketsAssigned}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Total Conversations</h3>
                        <p className="text-2xl font-bold mt-2">1,245</p>
                      </div>
                      <MessageSquare className="text-blue-600" size={24} />
                    </div>
                    <p className="text-sm text-gray-600 mt-2">+12% from last month</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">First Response Time</h3>
                        <p className="text-2xl font-bold mt-2">32 min</p>
                      </div>
                      <Clock className="text-green-600" size={24} />
                    </div>
                    <p className="text-sm text-gray-600 mt-2">-5% improvement</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Resolution Rate</h3>
                        <p className="text-2xl font-bold mt-2">94%</p>
                      </div>
                      <CheckCircle className="text-purple-600" size={24} />
                    </div>
                    <p className="text-sm text-gray-600 mt-2">+3% from last quarter</p>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Satisfaction Score</h3>
                        <p className="text-2xl font-bold mt-2">4.8/5</p>
                      </div>
                      <ThumbsUp className="text-orange-600" size={24} />
                    </div>
                    <p className="text-sm text-gray-600 mt-2">Based on 842 reviews</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-4">Channel Distribution</h3>
                    <div className="space-y-3">
                      {[
                        { channel: 'Email', percentage: 45, color: 'bg-blue-500' },
                        { channel: 'Live Chat', percentage: 30, color: 'bg-green-500' },
                        { channel: 'Phone', percentage: 15, color: 'bg-purple-500' },
                        { channel: 'Ticket System', percentage: 10, color: 'bg-orange-500' },
                      ].map((item) => (
                        <div key={item.channel} className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-700">{item.channel}</span>
                            <span className="font-medium">{item.percentage}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-full ${item.color} rounded-full`}
                              style={{ width: `${item.percentage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-4">Ticket Categories</h3>
                    <div className="space-y-3">
                      {[
                        { category: 'Technical Issues', count: 42, trend: '+8%' },
                        { category: 'Billing & Payments', count: 38, trend: '+12%' },
                        { category: 'Course Content', count: 28, trend: '+5%' },
                        { category: 'Account Issues', count: 22, trend: '+15%' },
                        { category: 'Certificates', count: 18, trend: '+3%' },
                      ].map((item) => (
                        <div key={item.category} className="flex items-center justify-between text-sm">
                          <span className="text-gray-700">{item.category}</span>
                          <div className="flex items-center gap-3">
                            <span className="font-medium">{item.count}</span>
                            <span className="text-green-600">{item.trend}</span>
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

        {/* Communication Channels */}
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Communication Channels</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Mail className="text-blue-600" size={20} />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Email Support</h3>
                  <p className="text-sm text-gray-600">support@edutech.com</p>
                </div>
              </div>
              <div className="text-sm text-gray-600">Average response: 2 hours</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 hover:border-green-500 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <MessageSquare className="text-green-600" size={20} />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Live Chat</h3>
                  <p className="text-sm text-gray-600">Available 9am - 6pm WAT</p>
                </div>
              </div>
              <div className="text-sm text-gray-600">Average response: 5 minutes</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-4 hover:border-purple-500 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Phone className="text-purple-600" size={20} />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Phone Support</h3>
                  <p className="text-sm text-gray-600">+234 800 123 4567</p>
                </div>
              </div>
              <div className="text-sm text-gray-600">Average response: Immediate</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Support Dashboard • Providing timely communication and support services to users</p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
            <span className="flex items-center gap-1">
              <Shield size={14} />
              100% Secure Communication
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle size={14} />
              SLA: 24-hour response guarantee
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} />
              Operating Hours: 24/7
            </span>
          </div>
        </div>
      </div>

      {/* New Ticket Modal */}
      {showNewTicketModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Create New Support Ticket</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <input
                    type="text"
                    value={newTicket.subject}
                    onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Brief description of the issue"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    value={newTicket.message}
                    onChange={(e) => setNewTicket({ ...newTicket, message: e.target.value })}
                    rows={4}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Detailed description of the issue..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                    <select
                      value={newTicket.priority}
                      onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select
                      value={newTicket.category}
                      onChange={(e) => setNewTicket({ ...newTicket, category: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="technical">Technical</option>
                      <option value="billing">Billing</option>
                      <option value="account">Account</option>
                      <option value="course-content">Course Content</option>
                      <option value="certificates">Certificates</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowNewTicketModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateTicket}
                  className="px-4 py-2 bg-primary-dark text-white rounded-lg hover:bg-primary-light transition-colors"
                >
                  Create Ticket
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}