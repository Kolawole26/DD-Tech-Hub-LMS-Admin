'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, Calendar, Users, Video, MapPin, Clock, Mail, Save, X, Bell, Wifi, Building, Loader2, AlertCircle, Check, User } from 'lucide-react';
import { api } from '@/services/api';

export default function SchedulingManagement() {
  // API state
  const [schedules, setSchedules] = useState([]);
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

  // UI state
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [scheduleToDelete, setScheduleToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // New schedule form (updated to match API payload)
  const [newSchedule, setNewSchedule] = useState({
    title: '',
    description: '',
    type: 'Online',
    teacher_id: '',
    duration: '2 hours',
    start_date: ''
  });

  // Fetch schedules and teachers from API
  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      // Fetch schedules and teachers in parallel
      const [schedulesResponse, teachersResponse] = await Promise.all([
        api.get('/schedules'),
        api.get('/teachers')
      ]);
      
      if (schedulesResponse.status === 200) {
        setSchedules(schedulesResponse.data.data || []);
        setPagination(schedulesResponse.data.metadata || {
          total: 0,
          page: 1,
          limit: 10,
          pages: 1
        });
      } else {
        setError(schedulesResponse.message || 'Failed to fetch schedules');
      }
      
      if (teachersResponse.status === 200) {
        setTeachers(teachersResponse.data.data || []);
      } else {
        console.error('Failed to fetch teachers:', teachersResponse.message);
      }
    } catch (err) {
      console.error('Error fetching data:', err);
      setError(err.message || 'Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle adding new schedule
  const handleAddSchedule = async () => {
    setError('');
    setSuccess('');
    
    // Validate required fields
    if (!newSchedule.title || !newSchedule.teacher_id || !newSchedule.start_date || !newSchedule.duration) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      // Format start_date to ISO string
      const formattedDate = new Date(newSchedule.start_date).toISOString();
      
      // Prepare payload matching API expectations
      const payload = {
        title: newSchedule.title,
        description: newSchedule.description || '',
        type: newSchedule.type,
        teacher_id: newSchedule.teacher_id,
        duration: newSchedule.duration,
        start_date: formattedDate
      };

      const response = await api.post('/schedules', payload);
      
      if (response.status === 200 || response.status === 201) {
        setSuccess('Schedule added successfully!');
        setShowAddModal(false);
        resetNewSchedule();
        fetchData(); // Refresh the schedules list
      } else {
        setError(response.message || 'Failed to add schedule');
      }
    } catch (err) {
      console.error('Error adding schedule:', err);
      setError(err.message || 'Failed to add schedule. Please try again.');
    }
  };

  // Handle editing schedule
  const handleEditSchedule = async () => {
    if (!selectedSchedule) return;
    
    setError('');
    setSuccess('');
    
    if (!selectedSchedule.title || !selectedSchedule.teacher_id || !selectedSchedule.start_date || !selectedSchedule.duration) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      // Format start_date to ISO string
      const formattedDate = new Date(selectedSchedule.start_date).toISOString();
      
      const payload = {
        title: selectedSchedule.title,
        description: selectedSchedule.description || '',
        type: selectedSchedule.type || 'Online',
        teacher_id: selectedSchedule.teacher_id,
        duration: selectedSchedule.duration,
        start_date: formattedDate
      };

      const response = await api.patch(`/schedules/${selectedSchedule._id}`, payload);
      
      if (response.status === 200) {
        setSuccess('Schedule updated successfully!');
        setShowEditModal(false);
        setSelectedSchedule(null);
        fetchData(); // Refresh the schedules list
      } else {
        setError(response.message || 'Failed to update schedule');
      }
    } catch (err) {
      console.error('Error updating schedule:', err);
      setError(err.message || 'Failed to update schedule. Please try again.');
    }
  };

  // Handle delete confirmation
  const handleDeleteClick = (schedule) => {
    setScheduleToDelete(schedule);
    setShowDeleteModal(true);
  };

  // Handle deleting schedule
  const handleDeleteSchedule = async () => {
    if (!scheduleToDelete) return;

    try {
      const response = await api.delete(`/schedules/${scheduleToDelete._id}`);
      
      if (response.status === 200) {
        setSuccess('Schedule deleted successfully!');
        setShowDeleteModal(false);
        setScheduleToDelete(null);
        fetchData(); // Refresh the schedules list
      } else {
        setError(response.message || 'Failed to delete schedule');
        setShowDeleteModal(false);
        setScheduleToDelete(null);
      }
    } catch (err) {
      console.error('Error deleting schedule:', err);
      setError(err.message || 'Failed to delete schedule. Please try again.');
      setShowDeleteModal(false);
      setScheduleToDelete(null);
    }
  };

  // Format date for datetime-local input
  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
      return '';
    }
    
    // Format to YYYY-MM-DDTHH:mm (datetime-local format)
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  const handleEditClick = (schedule) => {
    // Extract teacher_id from schedule (check both teacher and teacher_id fields)
    let teacherId = schedule.teacher_id;
    
    // If teacher_id is not directly available, try to find it from teachers list
    if (!teacherId && schedule.teacher) {
      // Try to find teacher by name if teacher_id is not available
      const teacher = teachers.find(t => 
        `${t.first_name} ${t.last_name}` === schedule.teacher
      );
      if (teacher) {
        teacherId = teacher._id;
      }
    }
    
    setSelectedSchedule({
      ...schedule,
      start_date: formatDateForInput(schedule.start_date),
      teacher_id: teacherId || ''
    });
    setShowEditModal(true);
  };

  const resetNewSchedule = () => {
    setNewSchedule({
      title: '',
      description: '',
      type: 'Online',
      teacher_id: '',
      duration: '2 hours',
      start_date: ''
    });
  };

  // Helper function to get teacher name by ID
  const getTeacherName = (teacherId) => {
    if (!teacherId) return 'Unknown Teacher';
    const teacher = teachers.find(t => t._id === teacherId);
    return teacher ? `${teacher.first_name} ${teacher.last_name}` : 'Unknown Teacher';
  };

  // Helper function to get teacher object by ID
  const getTeacherById = (teacherId) => {
    if (!teacherId) return null;
    return teachers.find(t => t._id === teacherId);
  };

  const filteredSchedules = schedules.filter(schedule => {
    const searchLower = searchTerm.toLowerCase();
    const teacherId = schedule.teacher_id || (getTeacherById(schedule.teacher_id)?._id);
    const teacherName = getTeacherName(teacherId).toLowerCase();
    
    return (
      schedule.title?.toLowerCase().includes(searchLower) ||
      teacherName.includes(searchLower) ||
      schedule.type?.toLowerCase().includes(searchLower) ||
      schedule.description?.toLowerCase().includes(searchLower)
    );
  });

  // Format date and time
  const formatDateTime = (dateString) => {
    if (!dateString) return 'Not scheduled';
    const date = new Date(dateString);
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
      return 'Invalid date';
    }
    
    return date.toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Format date only
  const formatDateOnly = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
      return 'Invalid date';
    }
    
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Format time only
  const formatTimeOnly = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
      return 'Invalid time';
    }
    
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get type color
  const getTypeColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'online':
        return 'bg-blue-100 text-blue-800';
      case 'onsite':
      case 'physical':
        return 'bg-green-100 text-green-800';
      case 'hybrid':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Get type text
  const getTypeText = (type) => {
    return type?.charAt(0).toUpperCase() + type?.slice(1) || 'Unknown';
  };

  return (
    <div className="space-y-6">
      {/* Error/Success Messages */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
          <AlertCircle className="text-red-500" size={20} />
          <p className="text-red-700">{error}</p>
          <button onClick={() => setError('')} className="ml-auto text-red-500 hover:text-red-700">
            <X size={18} />
          </button>
        </div>
      )}

      {success && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
          <Check className="text-green-500" size={20} />
          <p className="text-green-700">{success}</p>
          <button onClick={() => setSuccess('')} className="ml-auto text-green-500 hover:text-green-700">
            <X size={18} />
          </button>
        </div>
      )}

      <div className="bg-gradient-to-r from-primary-dark to-primary rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Class Scheduling</h1>
            <p className="text-primary-lighter">Schedule classes, assign instructors, and notify users</p>
            {pagination.total > 0 && (
              <p className="text-primary-lighter text-sm mt-1">
                Showing {filteredSchedules.length} of {pagination.total} schedules
              </p>
            )}
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <Calendar size={32} className="text-primary-lighter" />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600">Total Schedules</div>
              <div className="text-2xl font-bold text-gray-900">{pagination.total}</div>
            </div>
            <Calendar className="text-primary-dark" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600">Online Classes</div>
              <div className="text-2xl font-bold text-blue-600">
                {schedules.filter(s => s.type?.toLowerCase() === 'online').length}
              </div>
            </div>
            <Video className="text-blue-600" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600">Upcoming Classes</div>
              <div className="text-2xl font-bold text-green-600">
                {schedules.filter(s => {
                  if (!s.start_date) return false;
                  const startDate = new Date(s.start_date);
                  return !isNaN(startDate.getTime()) && startDate > new Date();
                }).length}
              </div>
            </div>
            <Clock className="text-green-600" size={24} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Class Schedules</h2>
            <p className="text-gray-600">Manage online and onsite class sessions</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <div className="relative">
              <input
                type="text"
                placeholder="Search schedules..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full md:w-64"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-primary-dark hover:bg-primary text-white font-semibold px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <Plus size={16} />
              <span>Schedule Class</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="animate-spin text-primary-dark" size={32} />
            <span className="ml-3 text-gray-600">Loading schedules...</span>
          </div>
        ) : filteredSchedules.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSchedules.map((schedule) => (
              <div key={schedule._id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-bold text-gray-800">{schedule.title}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${getTypeColor(schedule.type)}`}>
                        {getTypeText(schedule.type)}
                      </span>
                    </div>
                    {schedule.description && (
                      <p className="text-gray-600 text-sm mb-2">{schedule.description}</p>
                    )}
                    <p className="text-gray-700">
                      <User size={14} className="inline mr-1" />
                      Instructor: {schedule.teacher || getTeacherName(schedule.teacher_id)}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} className="text-gray-400" />
                    <span>{formatDateTime(schedule.start_date)}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock size={16} className="text-gray-400" />
                    <span>Duration: {schedule.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {schedule.type?.toLowerCase() === 'online' ? (
                      <Wifi size={16} className="text-blue-500" />
                    ) : (
                      <Building size={16} className="text-green-500" />
                    )}
                    <span>{getTypeText(schedule.type)} Class</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} className="text-gray-400" />
                    <span>Created: {formatDateOnly(schedule.date)}</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditClick(schedule)}
                    className="flex-1 px-3 py-2 border border-blue-500 text-blue-600 hover:bg-blue-50 rounded-lg text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteClick(schedule)}
                    className="px-3 py-2 border border-red-300 text-red-600 hover:bg-red-50 rounded-lg text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Calendar className="mx-auto text-gray-400" size={48} />
            <h3 className="mt-4 text-lg font-medium text-gray-900">No schedules found</h3>
            <p className="mt-2 text-gray-600">
              {searchTerm ? 'Try adjusting your search terms' : 'Schedule your first class to get started'}
            </p>
            {!searchTerm && (
              <button
                onClick={() => setShowAddModal(true)}
                className="mt-4 inline-flex items-center gap-2 bg-primary-dark text-white px-4 py-2 rounded-lg hover:bg-primary transition-colors"
              >
                <Plus size={18} />
                Schedule New Class
              </button>
            )}
          </div>
        )}
      </div>

      {/* Add Schedule Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Schedule New Class</h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  resetNewSchedule();
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Class Title *
                </label>
                <input
                  type="text"
                  value={newSchedule.title}
                  onChange={(e) => setNewSchedule({...newSchedule, title: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="Enter class title"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={newSchedule.description}
                  onChange={(e) => setNewSchedule({...newSchedule, description: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  rows="3"
                  placeholder="Enter class description"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Class Type *
                  </label>
                  <select
                    value={newSchedule.type}
                    onChange={(e) => setNewSchedule({...newSchedule, type: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                  >
                    <option value="Online">Online</option>
                    <option value="Physical">Physical (Onsite)</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Instructor (Teacher) *
                  </label>
                  <select
                    value={newSchedule.teacher_id}
                    onChange={(e) => setNewSchedule({...newSchedule, teacher_id: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                  >
                    <option value="">Select instructor</option>
                    {teachers.map((teacher) => (
                      <option key={teacher._id} value={teacher._id}>
                        {teacher.first_name} {teacher.last_name} ({teacher.specialization || 'Teacher'})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date & Time *
                  </label>
                  <input
                    type="datetime-local"
                    value={newSchedule.start_date}
                    onChange={(e) => setNewSchedule({...newSchedule, start_date: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration *
                  </label>
                  <select
                    value={newSchedule.duration}
                    onChange={(e) => setNewSchedule({...newSchedule, duration: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                  >
                    <option value="1 hour">1 hour</option>
                    <option value="1.5 hours">1.5 hours</option>
                    <option value="2 hours">2 hours</option>
                    <option value="3 hours">3 hours</option>
                    <option value="4 hours">4 hours</option>
                    <option value="Full day">Full day</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  resetNewSchedule();
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleAddSchedule}
                className="px-4 py-2 bg-primary-dark hover:bg-primary text-white font-semibold rounded-lg flex items-center space-x-2"
              >
                <Save size={16} />
                <span>Schedule Class</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Schedule Modal */}
      {showEditModal && selectedSchedule && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Edit Class Schedule</h3>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedSchedule(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Class Title *
                </label>
                <input
                  type="text"
                  value={selectedSchedule.title || ''}
                  onChange={(e) => setSelectedSchedule({...selectedSchedule, title: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={selectedSchedule.description || ''}
                  onChange={(e) => setSelectedSchedule({...selectedSchedule, description: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  rows="3"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Class Type *
                  </label>
                  <select
                    value={selectedSchedule.type || 'Online'}
                    onChange={(e) => setSelectedSchedule({...selectedSchedule, type: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                  >
                    <option value="Online">Online</option>
                    <option value="Physical">Physical (Onsite)</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Instructor (Teacher) *
                  </label>
                  <select
                    value={selectedSchedule.teacher_id || ''}
                    onChange={(e) => setSelectedSchedule({...selectedSchedule, teacher_id: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                  >
                    <option value="">Select instructor</option>
                    {teachers.map((teacher) => (
                      <option key={teacher._id} value={teacher._id}>
                        {teacher.first_name} {teacher.last_name} ({teacher.specialization || 'Teacher'})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date & Time *
                  </label>
                  <input
                    type="datetime-local"
                    value={selectedSchedule.start_date || ''}
                    onChange={(e) => setSelectedSchedule({...selectedSchedule, start_date: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration *
                  </label>
                  <select
                    value={selectedSchedule.duration || '2 hours'}
                    onChange={(e) => setSelectedSchedule({...selectedSchedule, duration: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                  >
                    <option value="1 hour">1 hour</option>
                    <option value="1.5 hours">1.5 hours</option>
                    <option value="2 hours">2 hours</option>
                    <option value="3 hours">3 hours</option>
                    <option value="4 hours">4 hours</option>
                    <option value="Full day">Full day</option>
                  </select>
                </div>
              </div>
              
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="text-sm text-gray-600">
                  <div className="font-medium mb-1">Schedule Information:</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-gray-500">ID:</span>
                      <div className="font-mono truncate">{selectedSchedule._id}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Created:</span>
                      <div>{formatDateOnly(selectedSchedule.date)}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedSchedule(null);
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleEditSchedule}
                className="px-4 py-2 bg-primary-dark hover:bg-primary text-white font-semibold rounded-lg flex items-center space-x-2"
              >
                <Save size={16} />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && scheduleToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Confirm Deletion</h3>
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setScheduleToDelete(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <AlertCircle className="text-red-500" size={24} />
                  <div>
                    <h4 className="font-semibold text-red-800">Warning: This action cannot be undone</h4>
                    <p className="text-red-700 text-sm mt-1">This will permanently delete the schedule.</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-800 mb-2">Schedule Details:</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Title:</span>
                    <span className="font-medium">{scheduleToDelete.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Instructor:</span>
                    <span className="font-medium">
                      {scheduleToDelete.teacher || getTeacherName(scheduleToDelete.teacher_id)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium">{formatDateTime(scheduleToDelete.start_date)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className={`px-2 py-1 text-xs rounded-full ${getTypeColor(scheduleToDelete.type)}`}>
                      {getTypeText(scheduleToDelete.type)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-center text-gray-600 text-sm">
                <p>Are you sure you want to delete this schedule?</p>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setScheduleToDelete(null);
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteSchedule}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg flex items-center space-x-2"
              >
                <Trash2 size={16} />
                <span>Delete Schedule</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}