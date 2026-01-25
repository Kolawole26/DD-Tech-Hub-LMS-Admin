'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, School, Calendar, Save, X, Loader2, AlertCircle, Check, Building, Users, GraduationCap } from 'lucide-react';
import { api } from '@/services/api';

export default function SchoolManagement() {
  // API state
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
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // New school form
  const [newSchool, setNewSchool] = useState({
    title: ''
  });

  // Fetch schools from API
  const fetchSchools = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/schools');
      
      if (response.status === 200) {
        setSchools(response.data.data || []);
        setPagination(response.data.metadata || {
          total: 0,
          page: 1,
          limit: 10,
          pages: 1
        });
      } else {
        setError(response.message || 'Failed to fetch schools');
      }
    } catch (err) {
      console.error('Error fetching schools:', err);
      setError(err.message || 'Failed to load schools. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchools();
  }, []);

  // Handle adding new school
  const handleAddSchool = async () => {
    setError('');
    setSuccess('');
    
    // Validate required fields
    if (!newSchool.title.trim()) {
      setError('School title is required');
      return;
    }

    try {
      const payload = {
        title: newSchool.title.trim()
      };

      const response = await api.post('/schools', payload);
      
      if (response.status === 200 || response.status === 201) {
        setSuccess('School added successfully!');
        setShowAddModal(false);
        resetNewSchool();
        fetchSchools(); // Refresh the schools list
      } else {
        setError(response.message || 'Failed to add school');
      }
    } catch (err) {
      console.error('Error adding school:', err);
      setError(err.message || 'Failed to add school. Please try again.');
    }
  };

  // Handle editing school
  const handleEditSchool = async () => {
    if (!selectedSchool) return;
    
    setError('');
    setSuccess('');
    
    if (!selectedSchool.title.trim()) {
      setError('School title is required');
      return;
    }

    try {
      const payload = {
        title: selectedSchool.title.trim()
      };

      const response = await api.patch(`/schools/${selectedSchool._id}`, payload);
      
      if (response.status === 200) {
        setSuccess('School updated successfully!');
        setShowEditModal(false);
        setSelectedSchool(null);
        fetchSchools(); // Refresh the schools list
      } else {
        setError(response.message || 'Failed to update school');
      }
    } catch (err) {
      console.error('Error updating school:', err);
      setError(err.message || 'Failed to update school. Please try again.');
    }
  };

  // Handle deleting school
  const handleDeleteSchool = async (schoolId) => {
    if (!confirm('Are you sure you want to delete this school? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await api.delete(`/schools/${schoolId}`);
      
      if (response.status === 200) {
        setSuccess('School deleted successfully!');
        fetchSchools(); // Refresh the schools list
      } else {
        setError(response.message || 'Failed to delete school');
      }
    } catch (err) {
      console.error('Error deleting school:', err);
      setError(err.message || 'Failed to delete school. Please try again.');
    }
  };

  const handleEditClick = (school) => {
    setSelectedSchool({ ...school });
    setShowEditModal(true);
  };

  const resetNewSchool = () => {
    setNewSchool({
      title: ''
    });
  };

  const filteredSchools = schools.filter(school => {
    const searchLower = searchTerm.toLowerCase();
    return (
      school.title?.toLowerCase().includes(searchLower)
    );
  });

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

  // Get relative time (e.g., "2 days ago")
  const getRelativeTime = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
      if (diffHours === 0) {
        const diffMinutes = Math.floor(diffTime / (1000 * 60));
        return `${diffMinutes} minute${diffMinutes !== 1 ? 's' : ''} ago`;
      }
      return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else if (diffDays < 30) {
      const diffWeeks = Math.floor(diffDays / 7);
      return `${diffWeeks} week${diffWeeks !== 1 ? 's' : ''} ago`;
    } else {
      return formatDate(dateString);
    }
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
            <h1 className="text-2xl md:text-3xl font-bold mb-2">School Management</h1>
            <p className="text-primary-lighter">Create, edit, and manage schools for course categorization</p>
            {pagination.total > 0 && (
              <p className="text-primary-lighter text-sm mt-1">
                Showing {filteredSchools.length} of {pagination.total} schools
              </p>
            )}
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <Building size={32} className="text-primary-lighter" />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600">Total Schools</div>
              <div className="text-2xl font-bold text-gray-900">{pagination.total}</div>
            </div>
            <Building className="text-primary-dark" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600">Active Schools</div>
              <div className="text-2xl font-bold text-green-600">{pagination.total}</div>
            </div>
            <GraduationCap className="text-green-600" size={24} />
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600">Latest Addition</div>
              <div className="text-lg font-bold text-blue-600">
                {schools.length > 0 ? formatDate(schools[0].date) : 'N/A'}
              </div>
            </div>
            <Calendar className="text-blue-600" size={24} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">All Schools</h2>
            <p className="text-gray-600">Manage school listings and details</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <div className="relative">
              <input
                type="text"
                placeholder="Search schools..."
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
              <span>Add School</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="animate-spin text-primary-dark" size={32} />
            <span className="ml-3 text-gray-600">Loading schools...</span>
          </div>
        ) : filteredSchools.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">School</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Created Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSchools.map((school) => (
                  <tr key={school._id} className="border-b hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-lighter rounded-lg flex items-center justify-center">
                          <School size={20} className="text-primary-dark" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{school.title}</p>
                          <p className="text-sm text-gray-500">Added {getRelativeTime(school.date)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <Calendar size={14} className="text-gray-400" />
                        <span className="text-sm">{formatDate(school.date)}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded inline-block">
                        {school._id.substring(0, 8)}...
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEditClick(school)}
                          className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
                          title="Edit school"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteSchool(school._id)}
                          className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                          title="Delete school"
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
            <Building className="mx-auto text-gray-400" size={48} />
            <h3 className="mt-4 text-lg font-medium text-gray-900">No schools found</h3>
            <p className="mt-2 text-gray-600">
              {searchTerm ? 'Try adjusting your search terms' : 'Add your first school to get started'}
            </p>
            {!searchTerm && (
              <button
                onClick={() => setShowAddModal(true)}
                className="mt-4 inline-flex items-center gap-2 bg-primary-dark text-white px-4 py-2 rounded-lg hover:bg-primary transition-colors"
              >
                <Plus size={18} />
                Add New School
              </button>
            )}
          </div>
        )}
      </div>

      {/* Add School Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Add New School</h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  resetNewSchool();
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  School Title *
                </label>
                <input
                  type="text"
                  value={newSchool.title}
                  onChange={(e) => setNewSchool({...newSchool, title: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="e.g., School of Computing"
                  required
                  autoFocus
                />
                <p className="text-xs text-gray-500 mt-1">
                  Enter the full name of the school
                </p>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  resetNewSchool();
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleAddSchool}
                className="px-4 py-2 bg-primary-dark hover:bg-primary text-white font-semibold rounded-lg flex items-center space-x-2"
              >
                <Save size={16} />
                <span>Add School</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit School Modal */}
      {showEditModal && selectedSchool && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Edit School</h3>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedSchool(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  School Title *
                </label>
                <input
                  type="text"
                  value={selectedSchool.title}
                  onChange={(e) => setSelectedSchool({...selectedSchool, title: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  required
                  autoFocus
                />
                <p className="text-xs text-gray-500 mt-1">
                  Enter the full name of the school
                </p>
              </div>
              
              <div className="bg-gray-50 p-3 rounded-lg">
                <div className="text-sm text-gray-600">
                  <div className="font-medium mb-1">School Information:</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-gray-500">ID:</span>
                      <div className="font-mono truncate">{selectedSchool._id}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Created:</span>
                      <div>{formatDate(selectedSchool.date)}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedSchool(null);
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleEditSchool}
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