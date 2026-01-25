'use client';

import { useState, useEffect } from 'react';
import { UserPlus, Users, BookOpen, Award, Mail, Phone, Calendar, Search, Filter, Check, X, MoreVertical, Edit2, Trash2, Clock, TrendingUp, GraduationCap, Globe, User, Briefcase, Star, Clock as ClockIcon, AlertCircle, Loader2, RefreshCw, ShieldOff, BarChart } from 'lucide-react';
import { api } from '@/services/api';

export default function TeachersManagement() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [selectedTeacherForProfile, setSelectedTeacherForProfile] = useState(null);
  
  // API state
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1
  });

  // Stats state
  const [stats, setStats] = useState({
    total_teachers: 0,
    active_teachers: 0,
    suspended_teachers: 0
  });
  const [statsLoading, setStatsLoading] = useState(true);

  // New teacher form
  const [newTeacher, setNewTeacher] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    specialization: '',
    experience: '1-3 Years'
  });

  // Course assignment form
  const [assignment, setAssignment] = useState({
    course: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    hoursPerWeek: 10
  });

  const specializations = ['Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'English Literature', 'History', 'Economics', 'Business', 'Art', 'Biology', 'Geography'];
  const experienceLevels = ['0-1 Years', '1-3 Years', '3-5 Years', '5-8 Years', '8-10 Years', '10+ Years'];
  const availableCourses = ['Web Development', 'Data Structures', 'Calculus', 'Linear Algebra', 'Creative Writing', 'Classical Mechanics', 'Organic Chemistry', 'Microeconomics', 'Digital Art'];

  // Fetch teacher stats from API
  const fetchTeacherStats = async () => {
    setStatsLoading(true);
    try {
      const response = await api.get('/teachers/stats');
      
      if (response.status === 200) {
        setStats(response.data || {
          total_teachers: 0,
          active_teachers: 0,
          suspended_teachers: 0
        });
      } else {
        console.error('Failed to fetch teacher stats:', response.message);
      }
    } catch (err) {
      console.error('Error fetching teacher stats:', err);
    } finally {
      setStatsLoading(false);
    }
  };

  // Fetch teachers from API
  const fetchTeachers = async () => {
    setLoading(true);
    setError('');
    try {
      // Fetch teachers and stats in parallel
      const [teachersResponse, statsResponse] = await Promise.all([
        api.get('/teachers'),
        api.get('/teachers/stats')
      ]);
      
      if (teachersResponse.status === 200) {
        setTeachers(teachersResponse.data.data || []);
        setPagination(teachersResponse.data.metadata || {
          total: 0,
          page: 1,
          limit: 10,
          pages: 1
        });
      } else {
        setError(teachersResponse.message || 'Failed to fetch teachers');
      }
      
      if (statsResponse.status === 200) {
        setStats(statsResponse.data || {
          total_teachers: 0,
          active_teachers: 0,
          suspended_teachers: 0
        });
      }
    } catch (err) {
      console.error('Error fetching data:', err);
      setError(err.message || 'Failed to load data. Please try again.');
    } finally {
      setLoading(false);
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  // Handle adding new teacher
  const handleAddTeacher = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    try {
      // Validate required fields
      if (!newTeacher.first_name || !newTeacher.last_name || !newTeacher.email) {
        setError('First name, last name, and email are required');
        return;
      }

      const response = await api.post('/teachers', newTeacher);
      
      if (response.status === 200 || response.status === 201) {
        setSuccess('Teacher added successfully!');
        setNewTeacher({
          first_name: '',
          last_name: '',
          email: '',
          phone: '',
          specialization: '',
          experience: '1-3 Years',
        });
        setShowAddModal(false);
        
        // Refresh both teachers list and stats
        fetchTeachers();
      } else {
        setError(response.message || 'Failed to add teacher');
      }
    } catch (err) {
      console.error('Error adding teacher:', err);
      setError(err.message || 'Failed to add teacher. Please try again.');
    }
  };

  const handleAssignCourse = (teacherId) => {
    setSelectedTeacher(teacherId);
    setShowAssignModal(true);
  };

  const handleViewProfile = (teacher) => {
    setSelectedTeacherForProfile(teacher);
    setShowProfileModal(true);
  };

  const confirmAssignment = () => {
    if (!assignment.course) {
      setError('Please select a course');
      return;
    }

    // Note: This is a frontend-only operation since the API doesn't have course assignment endpoint
    // In a real app, you would make an API call here
    setTeachers(teachers.map(teacher => {
      if (teacher._id === selectedTeacher) {
        return {
          ...teacher,
          courses: [...(teacher.courses || []), assignment.course]
        };
      }
      return teacher;
    }));

    setAssignment({
      course: '',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      hoursPerWeek: 10
    });
    setShowAssignModal(false);
    setSelectedTeacher(null);
    setSuccess('Course assigned successfully!');
  };

  const removeCourse = (teacherId, course) => {
    // Note: This is a frontend-only operation
    setTeachers(teachers.map(teacher => {
      if (teacher._id === teacherId) {
        return {
          ...teacher,
          courses: (teacher.courses || []).filter(c => c !== course)
        };
      }
      return teacher;
    }));
    setSuccess('Course removed successfully!');
  };

  // Delete teacher
  const handleDeleteTeacher = async (teacherId) => {
    if (!confirm('Are you sure you want to delete this teacher?')) {
      return;
    }

    try {
      const response = await api.delete(`/teachers/${teacherId}`);
      
      if (response.status === 200) {
        setSuccess('Teacher deleted successfully!');
        fetchTeachers(); // Refresh both list and stats
      } else {
        setError(response.message || 'Failed to delete teacher');
      }
    } catch (err) {
      console.error('Error deleting teacher:', err);
      setError(err.message || 'Failed to delete teacher. Please try again.');
    }
  };

  // Update teacher status
  const handleUpdateStatus = async (teacherId, newStatus) => {
    try {
      const response = await api.patch(`/teachers/${teacherId}`, {
        account_status: newStatus
      });
      
      if (response.status === 200) {
        setSuccess('Teacher status updated successfully!');
        fetchTeachers(); // Refresh both list and stats
      } else {
        setError(response.message || 'Failed to update teacher status');
      }
    } catch (err) {
      console.error('Error updating teacher:', err);
      setError(err.message || 'Failed to update teacher. Please try again.');
    }
  };

  const filteredTeachers = teachers.filter(teacher => {
    const fullName = `${teacher.first_name || ''} ${teacher.last_name || ''}`.toLowerCase();
    const matchesSearch = fullName.includes(searchQuery.toLowerCase()) ||
                         (teacher.specialization || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (teacher.email || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || teacher.account_status === activeTab;
    return matchesSearch && matchesTab;
  });

  const getStatusColor = (status) => {
    return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const getExperienceColor = (exp) => {
    if (!exp) return 'bg-gray-100 text-gray-800';
    if (exp.includes('10+')) return 'bg-primary-lighter text-purple-800';
    if (exp.includes('5-') || exp.includes('8-')) return 'bg-blue-100 text-blue-800';
    return 'bg-green-100 text-green-800';
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        size={16}
        className={`${index < Math.floor(rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
      />
    ));
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get avatar initials
  const getAvatarInitials = (firstName, lastName) => {
    const first = firstName?.[0] || '';
    const last = lastName?.[0] || '';
    return `${first}${last}`.toUpperCase();
  };

  // Calculate average experience from teachers array
  const calculateAverageExperience = () => {
    if (teachers.length === 0) return '0 years';
    
    const expNumbers = teachers.map(t => {
      const exp = t.experience || '0-1 Years';
      // Extract the first number from experience string (e.g., "1-3 Years" -> 1)
      const years = exp.split('-')[0].replace('+', '').replace('Years', '').trim();
      return parseInt(years) || 0;
    });
    
    const avg = expNumbers.reduce((a, b) => a + b, 0) / expNumbers.length;
    return `${avg.toFixed(1)} years`;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Error/Success Messages */}
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
            <AlertCircle className="text-red-500" size={20} />
            <p className="text-red-700">{error}</p>
            <button onClick={() => setError('')} className="ml-auto text-red-500 hover:text-red-700">
              <X size={18} />
            </button>
          </div>
        )}

        {success && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
            <Check className="text-green-500" size={20} />
            <p className="text-green-700">{success}</p>
            <button onClick={() => setSuccess('')} className="ml-auto text-green-500 hover:text-green-700">
              <X size={18} />
            </button>
          </div>
        )}

        {/* Header */}
        <div className="bg-gradient-to-r from-primary-dark to-primary rounded-2xl p-6 text-white mb-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">Teachers Management</h1>
              <p className="text-primary-lighter">Manage teachers and assign courses to them</p>
              {pagination.total > 0 && (
                <p className="text-primary-lighter text-sm mt-1">
                  Showing {filteredTeachers.length} of {pagination.total} teachers
                </p>
              )}
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="mt-4 md:mt-0 bg-white text-primary-dark px-6 py-3 rounded-lg hover:bg-primary-lighter transition-colors flex items-center gap-2 font-medium"
            >
              <UserPlus size={20} />
              Add New Teacher
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {/* Total Teachers */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Total Teachers</div>
                <div className="text-2xl font-bold text-gray-900">
                  {statsLoading ? (
                    <div className="h-8 flex items-center">
                      <Loader2 className="animate-spin text-primary-dark" size={20} />
                    </div>
                  ) : (
                    stats.total_teachers
                  )}
                </div>
              </div>
              <Users className="text-primary-dark" size={24} />
            </div>
          </div>

          {/* Active Teachers */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Active Teachers</div>
                <div className="text-2xl font-bold text-green-600">
                  {statsLoading ? (
                    <div className="h-8 flex items-center">
                      <Loader2 className="animate-spin text-green-600" size={20} />
                    </div>
                  ) : (
                    stats.active_teachers
                  )}
                </div>
              </div>
              <TrendingUp className="text-green-600" size={24} />
            </div>
          </div>

          {/* Suspended Teachers */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Suspended Teachers</div>
                <div className="text-2xl font-bold text-orange-600">
                  {statsLoading ? (
                    <div className="h-8 flex items-center">
                      <Loader2 className="animate-spin text-orange-600" size={20} />
                    </div>
                  ) : (
                    stats.suspended_teachers
                  )}
                </div>
              </div>
              <ShieldOff className="text-orange-600" size={24} />
            </div>
          </div>

          {/* Average Experience */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Average Experience</div>
                <div className="text-2xl font-bold text-blue-600">
                  {loading ? (
                    <div className="h-8 flex items-center">
                      <Loader2 className="animate-spin text-blue-600" size={20} />
                    </div>
                  ) : (
                    calculateAverageExperience()
                  )}
                </div>
              </div>
              <BarChart className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Tabs and Search */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'all' ? 'bg-primary-dark text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  All Teachers
                </button>
                <button
                  onClick={() => setActiveTab('active')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'active' ? 'bg-primary-dark text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  Active
                </button>
                <button
                  onClick={() => setActiveTab('inactive')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'inactive' ? 'bg-primary-dark text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  Inactive
                </button>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={fetchTeachers}
                  className="text-primary-dark hover:text-purple-800 flex items-center gap-2 text-sm"
                  disabled={loading}
                >
                  {loading ? <Loader2 className="animate-spin" size={16} /> : <RefreshCw size={16} />}
                  Refresh
                </button>

                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search teachers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Teachers Grid */}
          <div className="p-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="animate-spin text-primary-dark" size={32} />
                <span className="ml-3 text-gray-600">Loading teachers...</span>
              </div>
            ) : filteredTeachers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTeachers.map((teacher) => (
                  <div key={teacher._id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {teacher.photo ? (
                          <img
                            src={teacher.photo}
                            alt={`${teacher.first_name} ${teacher.last_name}`}
                            className="w-12 h-12 rounded-full object-cover"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = `https://ui-avatars.com/api/?name=${teacher.first_name}+${teacher.last_name}&background=primary&color=fff`;
                            }}
                          />
                        ) : (
                          <div className="w-12 h-12 bg-primary-lighter rounded-full flex items-center justify-center text-primary-dark font-semibold">
                            {getAvatarInitials(teacher.first_name, teacher.last_name)}
                          </div>
                        )}
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {teacher.first_name} {teacher.last_name}
                          </h3>
                          <p className="text-sm text-gray-600">{teacher.specialization || 'Not specified'}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(teacher.account_status)}`}>
                        {teacher.account_status || 'active'}
                      </span>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail size={14} />
                        <span className="truncate">{teacher.email}</span>
                      </div>
                      {teacher.phone && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Phone size={14} />
                          <span>{teacher.phone}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        {teacher.experience && (
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getExperienceColor(teacher.experience)}`}>
                            {teacher.experience} experience
                          </span>
                        )}
                        <span className="text-sm text-gray-600">Joined {formatDate(teacher.date)}</span>
                      </div>
                    </div>

                    {/* Rating and Students */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Award className="text-yellow-500" size={16} />
                        <span className="font-medium">{teacher.rating || 0}/5</span>
                        <span className="text-sm text-gray-600">rating</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="text-blue-500" size={16} />
                        <span className="font-medium">{teacher.students || 0}</span>
                        <span className="text-sm text-gray-600">students</span>
                      </div>
                    </div>

                    {/* Assigned Courses */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-medium text-gray-700">Assigned Courses</h4>
                        <button
                          onClick={() => handleAssignCourse(teacher._id)}
                          className="text-xs text-primary-dark hover:text-purple-800"
                        >
                          + Assign Course
                        </button>
                      </div>
                      <div className="space-y-1">
                        {teacher.courses && teacher.courses.length > 0 ? (
                          teacher.courses.map((course, index) => (
                            <div key={index} className="flex items-center justify-between text-sm">
                              <span className="text-gray-700 truncate">{course}</span>
                              <button
                                onClick={() => removeCourse(teacher._id, course)}
                                className="text-red-500 hover:text-red-700 text-xs flex-shrink-0 ml-2"
                              >
                                Remove
                              </button>
                            </div>
                          ))
                        ) : (
                          <p className="text-sm text-gray-500 italic">No courses assigned yet</p>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => handleViewProfile(teacher)}
                        className="flex-1 bg-primary-dark text-white px-3 py-2 rounded-lg text-sm hover:bg-primary transition-colors"
                      >
                        View Profile
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(teacher._id, teacher.account_status === 'active' ? 'inactive' : 'active')}
                        className={`px-3 py-2 rounded-lg text-sm ${teacher.account_status === 'active' ? 'bg-orange-100 text-orange-700 hover:bg-orange-200' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}
                      >
                        {teacher.account_status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        onClick={() => handleDeleteTeacher(teacher._id)}
                        className="px-3 py-2 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center">
                <Users className="mx-auto text-gray-400" size={48} />
                <h3 className="mt-4 text-lg font-medium text-gray-900">No teachers found</h3>
                <p className="mt-2 text-gray-600">
                  {searchQuery ? 'Try adjusting your search terms' : 'Add your first teacher to get started'}
                </p>
                {!searchQuery && (
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="mt-4 inline-flex items-center gap-2 bg-primary-dark text-white px-4 py-2 rounded-lg hover:bg-primary transition-colors"
                  >
                    <UserPlus size={18} />
                    Add New Teacher
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Teacher Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Add New Teacher</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleAddTeacher}>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                      <input
                        type="text"
                        required
                        value={newTeacher.first_name}
                        onChange={(e) => setNewTeacher({...newTeacher, first_name: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        placeholder="Enter first name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                      <input
                        type="text"
                        required
                        value={newTeacher.last_name}
                        onChange={(e) => setNewTeacher({...newTeacher, last_name: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        placeholder="Enter last name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={newTeacher.email}
                      onChange={(e) => setNewTeacher({...newTeacher, email: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Enter email address"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={newTeacher.phone}
                      onChange={(e) => setNewTeacher({...newTeacher, phone: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Enter phone number"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
                      <select
                        value={newTeacher.specialization}
                        onChange={(e) => setNewTeacher({...newTeacher, specialization: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      >
                        <option value="">Select Specialization</option>
                        {specializations.map(spec => (
                          <option key={spec} value={spec}>{spec}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                      <select
                        value={newTeacher.experience}
                        onChange={(e) => setNewTeacher({...newTeacher, experience: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      >
                        {experienceLevels.map(exp => (
                          <option key={exp} value={exp}>{exp}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-primary-dark text-white rounded-lg hover:bg-primary transition-colors flex items-center gap-2"
                  >
                    <UserPlus size={18} />
                    Add Teacher
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Assign Course Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Assign Course</h2>
                <button
                  onClick={() => setShowAssignModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Select Course</label>
                  <select
                    value={assignment.course}
                    onChange={(e) => setAssignment({...assignment, course: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  >
                    <option value="">Choose a course</option>
                    {availableCourses.map(course => (
                      <option key={course} value={course}>{course}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                    <input
                      type="date"
                      value={assignment.startDate}
                      onChange={(e) => setAssignment({...assignment, startDate: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                    <input
                      type="date"
                      value={assignment.endDate}
                      onChange={(e) => setAssignment({...assignment, endDate: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Hours per Week</label>
                  <input
                    type="number"
                    min="1"
                    max="40"
                    value={assignment.hoursPerWeek}
                    onChange={(e) => setAssignment({...assignment, hoursPerWeek: parseInt(e.target.value)})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setShowAssignModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmAssignment}
                  className="px-4 py-2 bg-primary-dark text-white rounded-lg hover:bg-primary transition-colors flex items-center gap-2"
                >
                  <BookOpen size={18} />
                  Assign Course
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Teacher Profile Modal */}
      {showProfileModal && selectedTeacherForProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Teacher Profile</h2>
                <button
                  onClick={() => {
                    setShowProfileModal(false);
                    setSelectedTeacherForProfile(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Profile Header */}
              <div className="bg-gradient-to-r from-primary-dark to-primary rounded-xl p-6 text-white mb-6">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-primary-dark text-3xl font-bold">
                    {getAvatarInitials(selectedTeacherForProfile.first_name, selectedTeacherForProfile.last_name)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">
                      {selectedTeacherForProfile.first_name} {selectedTeacherForProfile.last_name}
                    </h3>
                    <p className="text-primary-lighter text-lg mb-3">
                      {selectedTeacherForProfile.specialization || 'Not specified'}
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Award className="text-yellow-300" size={20} />
                        <span className="font-medium">{selectedTeacherForProfile.rating || 0}/5 Rating</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={20} />
                        <span className="font-medium">{selectedTeacherForProfile.students || 0} Students</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase size={20} />
                        <span className="font-medium">{selectedTeacherForProfile.experience || 'Not specified'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Personal Info */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Bio */}
                  <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <h4 className="font-semibold text-gray-900 mb-3">About</h4>
                    <p className="text-gray-600">{selectedTeacherForProfile.bio || 'No bio available'}</p>
                  </div>

                  {/* Courses */}
                  <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-gray-900">Assigned Courses</h4>
                      <span className="text-sm text-gray-600">{selectedTeacherForProfile.courses?.length || 0} courses</span>
                    </div>
                    <div className="space-y-3">
                      {selectedTeacherForProfile.courses && selectedTeacherForProfile.courses.length > 0 ? (
                        selectedTeacherForProfile.courses.map((course, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <BookOpen className="text-primary-dark" size={18} />
                              <span className="font-medium text-gray-900">{course}</span>
                            </div>
                            <span className="text-sm text-gray-600">Active</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-center py-4">No courses assigned yet</p>
                      )}
                    </div>
                  </div>

                  {/* Reviews */}
                  <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <h4 className="font-semibold text-gray-900 mb-4">Student Reviews</h4>
                    <div className="space-y-4">
                      {selectedTeacherForProfile.reviews && selectedTeacherForProfile.reviews.length > 0 ? (
                        selectedTeacherForProfile.reviews.map((review, index) => (
                          <div key={index} className="border-t border-gray-200 pt-4 first:border-0 first:pt-0">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-gray-900">{review.student}</span>
                              <div className="flex items-center gap-1">
                                {renderStars(review.rating)}
                              </div>
                            </div>
                            <p className="text-gray-600 text-sm">{review.comment}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500 text-center py-4">No reviews yet</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column - Contact & Stats */}
                <div className="space-y-6">
                  {/* Contact Info */}
                  <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <h4 className="font-semibold text-gray-900 mb-4">Contact Information</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Mail className="text-gray-400" size={18} />
                        <div>
                          <p className="text-sm text-gray-600">Email</p>
                          <p className="font-medium">{selectedTeacherForProfile.email}</p>
                        </div>
                      </div>
                      {selectedTeacherForProfile.phone && (
                        <div className="flex items-center gap-3">
                          <Phone className="text-gray-400" size={18} />
                          <div>
                            <p className="text-sm text-gray-600">Phone</p>
                            <p className="font-medium">{selectedTeacherForProfile.phone}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <h4 className="font-semibold text-gray-900 mb-4">Statistics</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Status</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedTeacherForProfile.account_status)}`}>
                          {selectedTeacherForProfile.account_status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Member Since</span>
                        <span className="font-medium">{formatDate(selectedTeacherForProfile.date)}</span>
                      </div>
                      {selectedTeacherForProfile.experience && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Experience</span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getExperienceColor(selectedTeacherForProfile.experience)}`}>
                            {selectedTeacherForProfile.experience}
                          </span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Courses Taught</span>
                        <span className="font-medium">{selectedTeacherForProfile.courses?.length || 0}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Total Students</span>
                        <span className="font-medium">{selectedTeacherForProfile.students || 0}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <div className="space-y-3">
                      <button
                        onClick={() => {
                          handleAssignCourse(selectedTeacherForProfile._id);
                          setShowProfileModal(false);
                        }}
                        className="w-full bg-primary-dark text-white py-2 rounded-lg hover:bg-primary transition-colors"
                      >
                        Assign New Course
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(selectedTeacherForProfile._id, selectedTeacherForProfile.account_status === 'active' ? 'inactive' : 'active')}
                        className={`w-full py-2 rounded-lg transition-colors ${selectedTeacherForProfile.account_status === 'active' ? 'bg-orange-100 text-orange-700 hover:bg-orange-200' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}
                      >
                        {selectedTeacherForProfile.account_status === 'active' ? 'Deactivate Account' : 'Activate Account'}
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this teacher?')) {
                            handleDeleteTeacher(selectedTeacherForProfile._id);
                            setShowProfileModal(false);
                          }
                        }}
                        className="w-full border border-red-300 text-red-700 py-2 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        Delete Teacher
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}