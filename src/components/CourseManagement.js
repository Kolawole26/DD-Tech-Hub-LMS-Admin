'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, School, Mail, Phone, Users, BookOpen, CheckCircle, XCircle, Save, X, Award, Clock, Calendar, Tag, FileText, Loader2, AlertCircle, Check } from 'lucide-react';
import { api } from '@/services/api';

export default function CourseManagement() {
  // API state
  const [courses, setCourses] = useState([]);
  const [schools, setSchools] = useState([]);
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
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // New course form (updated to match API payload)
  const [newCourse, setNewCourse] = useState({
    title: '',
    school: '', // This should store _id
    description: '',
    amount: 0,
    duration: '',
    training: 'Online',
    status: 'active',
    features: [''],
    next_class: ''
  });

  // Helper function to get school name by ID
  const getSchoolName = (schoolId) => {
    if (!schoolId) return 'Unknown School';
    const school = schools.find(s => s._id === schoolId);
    return school ? school.title : 'Unknown School';
  };

  // Fetch courses and schools from API
  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      // Fetch courses and schools in parallel
      const [coursesResponse, schoolsResponse] = await Promise.all([
        api.get('/courses'),
        api.get('/schools')
      ]);
      
      if (coursesResponse.status === 200) {
        setCourses(coursesResponse.data.data || []);
        setPagination(coursesResponse.data.metadata || {
          total: 0,
          page: 1,
          limit: 10,
          pages: 1
        });
      } else {
        setError(coursesResponse.message || 'Failed to fetch courses');
      }
      
      if (schoolsResponse.status === 200) {
        setSchools(schoolsResponse.data.data || []);
      } else {
        console.error('Failed to fetch schools:', schoolsResponse.message);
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

  // Handle adding new course
  const handleAddCourse = async () => {
    setError('');
    setSuccess('');
    
    // Validate required fields
    if (!newCourse.title || !newCourse.school || !newCourse.amount || !newCourse.duration) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      // Format features array (remove empty strings)
      const formattedFeatures = newCourse.features.filter(feature => feature.trim() !== '');
      
      // Prepare payload matching API expectations
      const payload = {
        title: newCourse.title,
        school_id: newCourse.school, // This should be _id
        description: newCourse.description || '',
        amount: parseFloat(newCourse.amount),
        duration: newCourse.duration,
        training: newCourse.training,
        status: newCourse.status,
        features: formattedFeatures,
        next_class: newCourse.next_class || new Date().toISOString()
      };

      const response = await api.post('/courses', payload);
      
      if (response.status === 200 || response.status === 201) {
        setSuccess('Course added successfully!');
        setShowAddModal(false);
        resetNewCourse();
        fetchData(); // Refresh the courses list
      } else {
        setError(response.message || 'Failed to add course');
      }
    } catch (err) {
      console.error('Error adding course:', err);
      setError(err.message || 'Failed to add course. Please try again.');
    }
  };

  // Handle editing course
  const handleEditCourse = async () => {
    if (!selectedCourse) return;
    
    setError('');
    setSuccess('');
    
    if (!selectedCourse.title || !selectedCourse.school || !selectedCourse.amount || !selectedCourse.duration) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      // Format features array
      const formattedFeatures = selectedCourse.features 
        ? selectedCourse.features.filter(feature => feature && feature.trim() !== '')
        : [];
      
      const payload = {
        title: selectedCourse.title,
        school_id: selectedCourse.school, // This should be _id
        description: selectedCourse.description || '',
        amount: parseFloat(selectedCourse.amount),
        duration: selectedCourse.duration,
        training: selectedCourse.training || 'Online',
        status: selectedCourse.status || 'active',
        features: formattedFeatures,
        next_class: selectedCourse.next_class || new Date().toISOString()
      };

      const response = await api.patch(`/courses/${selectedCourse._id}`, payload);
      
      if (response.status === 200) {
        setSuccess('Course updated successfully!');
        setShowEditModal(false);
        setSelectedCourse(null);
        fetchData(); // Refresh the courses list
      } else {
        setError(response.message || 'Failed to update course');
      }
    } catch (err) {
      console.error('Error updating course:', err);
      setError(err.message || 'Failed to update course. Please try again.');
    }
  };

  // Handle deleting course
  const handleDeleteCourse = async (courseId) => {
    if (!confirm('Are you sure you want to delete this course?')) {
      return;
    }

    try {
      const response = await api.delete(`/courses/${courseId}`);
      
      if (response.status === 200) {
        setSuccess('Course deleted successfully!');
        fetchData(); // Refresh the courses list
      } else {
        setError(response.message || 'Failed to delete course');
      }
    } catch (err) {
      console.error('Error deleting course:', err);
      setError(err.message || 'Failed to delete course. Please try again.');
    }
  };

  const handleEditClick = (course) => {
    setSelectedCourse({
      ...course,
      features: course.features && course.features.length > 0 ? [...course.features] : ['']
      // Note: course.school should already be the _id from the API
    });
    setShowEditModal(true);
  };

  const resetNewCourse = () => {
    setNewCourse({
      title: '',
      school: '', // Reset to empty string
      description: '',
      amount: 0,
      duration: '',
      training: 'Online',
      status: 'active',
      features: [''],
      next_class: ''
    });
  };

  // Helper functions
  const addFeatureField = () => {
    setNewCourse({
      ...newCourse,
      features: [...newCourse.features, '']
    });
  };

  const removeFeatureField = (index) => {
    const newFeatures = [...newCourse.features];
    newFeatures.splice(index, 1);
    setNewCourse({
      ...newCourse,
      features: newFeatures.length > 0 ? newFeatures : ['']
    });
  };

  const updateFeature = (index, value) => {
    const newFeatures = [...newCourse.features];
    newFeatures[index] = value;
    setNewCourse({
      ...newCourse,
      features: newFeatures
    });
  };

  // For edit modal
  const addEditFeatureField = () => {
    if (!selectedCourse) return;
    setSelectedCourse({
      ...selectedCourse,
      features: [...(selectedCourse.features || ['']), '']
    });
  };

  const removeEditFeatureField = (index) => {
    if (!selectedCourse || !selectedCourse.features) return;
    const newFeatures = [...selectedCourse.features];
    newFeatures.splice(index, 1);
    setSelectedCourse({
      ...selectedCourse,
      features: newFeatures.length > 0 ? newFeatures : ['']
    });
  };

  const updateEditFeature = (index, value) => {
    if (!selectedCourse || !selectedCourse.features) return;
    const newFeatures = [...selectedCourse.features];
    newFeatures[index] = value;
    setSelectedCourse({
      ...selectedCourse,
      features: newFeatures
    });
  };

  const filteredCourses = courses.filter(course => {
    const searchLower = searchTerm.toLowerCase();
    const schoolName = getSchoolName(course.school).toLowerCase();
    
    return (
      course.title?.toLowerCase().includes(searchLower) ||
      schoolName.includes(searchLower) ||
      course.description?.toLowerCase().includes(searchLower) ||
      course.training?.toLowerCase().includes(searchLower)
    );
  });

  // Format currency
  const formatCurrency = (amount) => {
    if (!amount) return '₦0';
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'Not scheduled';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'inactive':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Get status text
  const getStatusText = (status) => {
    return status?.charAt(0).toUpperCase() + status?.slice(1) || 'Unknown';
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
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Course Management</h1>
        <p className="text-primary-lighter">Create, edit, and manage courses with school categorization</p>
        {pagination.total > 0 && (
          <p className="text-primary-lighter text-sm mt-1">
            Showing {filteredCourses.length} of {pagination.total} courses
          </p>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">All Courses</h2>
            <p className="text-gray-600">Manage course offerings and details</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <div className="relative">
              <input
                type="text"
                placeholder="Search courses..."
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
              <span>Add Course</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="animate-spin text-primary-dark" size={32} />
            <span className="ml-3 text-gray-600">Loading courses...</span>
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Course</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">School</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Details</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCourses.map((course) => (
                  <tr key={course._id} className="border-b hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-gray-800">{course.title}</p>
                        <p className="text-sm text-gray-600 line-clamp-2">{course.description}</p>
                        {course.features && course.features.length > 0 && (
                          <div className="mt-2">
                            <div className="flex flex-wrap gap-1">
                              {course.features.slice(0, 2).map((feature, index) => (
                                <span key={index} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                                  {feature}
                                </span>
                              ))}
                              {course.features.length > 2 && (
                                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                  +{course.features.length - 2} more
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <School size={16} className="text-gray-400" />
                        <span>{course.school}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Tag size={14} className="text-gray-400" />
                          <span className="text-sm font-medium">{formatCurrency(course.amount)}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock size={14} className="text-gray-400" />
                          <span className="text-sm">{course.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar size={14} className="text-gray-400" />
                          <span className="text-sm">{formatDate(course.next_class)}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <BookOpen size={14} className="text-gray-400" />
                          <span className="text-sm">{course.training}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(course.status)}`}>
                        {getStatusText(course.status)}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEditClick(course)}
                          className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
                          title="Edit course"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteCourse(course._id)}
                          className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                          title="Delete course"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <BookOpen className="mx-auto text-gray-400" size={48} />
            <h3 className="mt-4 text-lg font-medium text-gray-900">No courses found</h3>
            <p className="mt-2 text-gray-600">
              {searchTerm ? 'Try adjusting your search terms' : 'Add your first course to get started'}
            </p>
            {!searchTerm && (
              <button
                onClick={() => setShowAddModal(true)}
                className="mt-4 inline-flex items-center gap-2 bg-primary-dark text-white px-4 py-2 rounded-lg hover:bg-primary transition-colors"
              >
                <Plus size={18} />
                Add New Course
              </button>
            )}
          </div>
        )}
      </div>

      {/* Add Course Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Add New Course</h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  resetNewCourse();
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Course Title *
                  </label>
                  <input
                    type="text"
                    value={newCourse.title}
                    onChange={(e) => setNewCourse({...newCourse, title: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    placeholder="Enter course title"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    School *
                  </label>
                  <select
                    value={newCourse.school}
                    onChange={(e) => setNewCourse({...newCourse, school: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                  >
                    <option value="">Select a school</option>
                    {schools.map((school) => (
                      <option key={school._id} value={school._id}>{school.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount (₦) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={newCourse.amount}
                    onChange={(e) => setNewCourse({...newCourse, amount: parseFloat(e.target.value) || 0})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    placeholder="Enter course fee"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration *
                  </label>
                  <input
                    type="text"
                    value={newCourse.duration}
                    onChange={(e) => setNewCourse({...newCourse, duration: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    placeholder="e.g., 12 Weeks, 6 Months"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={newCourse.description}
                  onChange={(e) => setNewCourse({...newCourse, description: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  rows="3"
                  placeholder="Enter course description"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Training Mode
                  </label>
                  <select
                    value={newCourse.training}
                    onChange={(e) => setNewCourse({...newCourse, training: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  >
                    <option value="Online">Online</option>
                    <option value="Physical">Physical</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Next Class Date
                  </label>
                  <input
                    type="date"
                    value={newCourse.next_class}
                    onChange={(e) => setNewCourse({...newCourse, next_class: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={newCourse.status}
                  onChange={(e) => setNewCourse({...newCourse, status: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                >
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Features
                  </label>
                  <button
                    type="button"
                    onClick={addFeatureField}
                    className="text-sm text-primary-dark hover:text-primary"
                  >
                    + Add Feature
                  </button>
                </div>
                <div className="space-y-2">
                  {newCourse.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={feature}
                        onChange={(e) => updateFeature(index, e.target.value)}
                        className="flex-1 p-3 border border-gray-300 rounded-lg"
                        placeholder="Enter a course feature"
                      />
                      {newCourse.features.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeFeatureField(index)}
                          className="p-3 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  resetNewCourse();
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCourse}
                className="px-4 py-2 bg-primary-dark hover:bg-primary text-white font-semibold rounded-lg flex items-center space-x-2"
              >
                <Save size={16} />
                <span>Add Course</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Course Modal */}
      {showEditModal && selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Edit Course</h3>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedCourse(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Course Title *
                  </label>
                  <input
                    type="text"
                    value={selectedCourse.title}
                    onChange={(e) => setSelectedCourse({...selectedCourse, title: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    School *
                  </label>
                  <select
                    value={selectedCourse.school}
                    onChange={(e) => setSelectedCourse({...selectedCourse, school: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                  >
                    <option value="">Select a school</option>
                    {schools.map((school) => (
                      <option key={school._id} value={school._id}>{school.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount (₦) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={selectedCourse.amount}
                    onChange={(e) => setSelectedCourse({...selectedCourse, amount: parseFloat(e.target.value) || 0})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration *
                  </label>
                  <input
                    type="text"
                    value={selectedCourse.duration}
                    onChange={(e) => setSelectedCourse({...selectedCourse, duration: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    placeholder="e.g., 12 Weeks, 6 Months"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={selectedCourse.description}
                  onChange={(e) => setSelectedCourse({...selectedCourse, description: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  rows="3"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Training Mode
                  </label>
                  <select
                    value={selectedCourse.training || 'Online'}
                    onChange={(e) => setSelectedCourse({...selectedCourse, training: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  >
                    <option value="Online">Online</option>
                    <option value="Physical">Physical</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Next Class Date
                  </label>
                  <input
                    type="date"
                    value={selectedCourse.next_class ? selectedCourse.next_class.split('T')[0] : ''}
                    onChange={(e) => setSelectedCourse({...selectedCourse, next_class: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={selectedCourse.status || 'active'}
                  onChange={(e) => setSelectedCourse({...selectedCourse, status: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                >
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Features
                  </label>
                  <button
                    type="button"
                    onClick={addEditFeatureField}
                    className="text-sm text-primary-dark hover:text-primary"
                  >
                    + Add Feature
                  </button>
                </div>
                <div className="space-y-2">
                  {selectedCourse.features && selectedCourse.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={feature}
                        onChange={(e) => updateEditFeature(index, e.target.value)}
                        className="flex-1 p-3 border border-gray-300 rounded-lg"
                        placeholder="Enter a course feature"
                      />
                      {selectedCourse.features.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeEditFeatureField(index)}
                          className="p-3 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedCourse(null);
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleEditCourse}
                className="px-4 py-2 bg-primary-dark hover:bg-primary text-white font-semibold rounded-lg flex items-center space-x-2"
              >
                <Save size={16} />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}