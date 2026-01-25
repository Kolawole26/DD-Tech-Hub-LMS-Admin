'use client';

import { useState, useEffect } from 'react';
import { UserPlus, Users, Mail, Phone, Briefcase, Search, Filter, Check, X, MoreVertical, Edit2, Trash2, Shield, Eye, User, Globe, Calendar, Loader2, AlertCircle } from 'lucide-react';
import { api } from '@/services/api';

export default function TeamsManagement() {
  // API state
  const [teamMembers, setTeamMembers] = useState([]);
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
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [editingMember, setEditingMember] = useState(null);

  // New member form
  const [newMember, setNewMember] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    role: 'Admin'
  });

  const departments = ['Management', 'Support', 'Technical', 'Content', 'Sales', 'Marketing', 'Academic'];
  const roles = ['Super Admin', 'Admin', 'Moderator', 'Member'];

  // Fetch team members from API
  const fetchTeamMembers = async (page = 1) => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/teams', {
        params: { page, limit: pagination.limit }
      });
      
      if (response.status === 200) {
        setTeamMembers(response.data.data || []);
        setPagination(response.data.metadata || {
          total: 0,
          page: 1,
          limit: 10,
          pages: 1
        });
      } else {
        setError(response.message || 'Failed to fetch team members');
      }
    } catch (err) {
      console.error('Error fetching team members:', err);
      setError(err.message || 'Failed to load team members. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  // Handle adding new team member
  const handleAddMember = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    // Validate required fields
    if (!newMember.first_name || !newMember.last_name || !newMember.email || !newMember.role) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      const payload = {
        first_name: newMember.first_name,
        last_name: newMember.last_name,
        email: newMember.email,
        role: newMember.role,
        phone: newMember.phone || ''
      };

      const response = await api.post('/teams', payload);
      
      if (response.status === 200 || response.status === 201) {
        setSuccess('Team member added successfully!');
        setShowAddModal(false);
        setNewMember({
          first_name: '',
          last_name: '',
          email: '',
          phone: '',
          role: 'Admin'
        });
        fetchTeamMembers(pagination.page); // Refresh the list
      } else {
        setError(response.message || 'Failed to add team member');
      }
    } catch (err) {
      console.error('Error adding team member:', err);
      setError(err.message || 'Failed to add team member. Please try again.');
    }
  };

  // Handle editing team member
  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingMember) return;
    
    setError('');
    setSuccess('');
    
    if (!editingMember.first_name || !editingMember.last_name) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      // Convert status string to boolean if needed
      const statusValue = typeof editingMember.status === 'string' 
        ? editingMember.status === 'true' 
        : Boolean(editingMember.status);

      const payload = {
        first_name: editingMember.first_name,
        last_name: editingMember.last_name,
        phone: editingMember.phone || '',
        status: statusValue
      };

      console.log('Sending payload:', payload); // Debug log

      const response = await api.patch(`/teams/${editingMember._id}`, payload);
      
      if (response.status === 200) {
        setSuccess('Team member updated successfully!');
        setShowEditModal(false);
        setEditingMember(null);
        fetchTeamMembers(pagination.page); // Refresh the list
      } else {
        setError(response.message || 'Failed to update team member');
      }
    } catch (err) {
      console.error('Error updating team member:', err);
      setError(err.message || 'Failed to update team member. Please try again.');
    }
  };

  // Handle deleting team member
  const handleDeleteMember = async () => {
    if (!selectedMember) return;

    try {
      const response = await api.delete(`/teams/${selectedMember._id}`);
      
      if (response.status === 200) {
        setSuccess('Team member deleted successfully!');
        setShowDeleteModal(false);
        setSelectedMember(null);
        fetchTeamMembers(pagination.page); // Refresh the list
      } else {
        setError(response.message || 'Failed to delete team member');
        setShowDeleteModal(false);
        setSelectedMember(null);
      }
    } catch (err) {
      console.error('Error deleting team member:', err);
      setError(err.message || 'Failed to delete team member. Please try again.');
      setShowDeleteModal(false);
      setSelectedMember(null);
    }
  };

  // Handle status toggle
  const toggleMemberStatus = async (member) => {
    try {
      const payload = {
        first_name: member.first_name,
        last_name: member.last_name,
        phone: member.phone || '',
        status: !member.status
      };

      const response = await api.patch(`/teams/${member._id}`, payload);
      
      if (response.status === 200) {
        setSuccess(`Team member ${!member.status ? 'activated' : 'deactivated'} successfully!`);
        fetchTeamMembers(pagination.page); // Refresh the list
      } else {
        setError(response.message || 'Failed to update status');
      }
    } catch (err) {
      console.error('Error toggling status:', err);
      setError(err.message || 'Failed to update status. Please try again.');
    }
  };

  const handleEditClick = (member) => {
    setEditingMember({
      ...member,
      phone: member.phone || '',
      status: member.status ? 'true' : 'false' // Convert to string for select value
    });
    setShowEditModal(true);
  };

  const handleDeleteClick = (member) => {
    setSelectedMember(member);
    setShowDeleteModal(true);
  };

  const handleViewProfile = (member) => {
    setSelectedMember(member);
    setShowProfileModal(true);
  };

  // Fixed filter function
  const filteredMembers = teamMembers.filter(member => {
    const searchLower = searchQuery.toLowerCase();
    const fullName = `${member.first_name} ${member.last_name}`.toLowerCase();
    const email = member.email?.toLowerCase() || '';
    const role = member.role?.toLowerCase() || '';
    
    // Search filter
    const matchesSearch = searchQuery === '' || 
      fullName.includes(searchLower) ||
      email.includes(searchLower) ||
      role.includes(searchLower) ||
      (member.phone && member.phone.toLowerCase().includes(searchLower));
    
    // Tab filter
    let matchesTab = true;
    if (activeTab !== 'all') {
      switch (activeTab) {
        case 'super admin':
          matchesTab = role === 'super admin';
          break;
        case 'admin':
          matchesTab = role === 'admin';
          break;
        case 'active':
          matchesTab = member.status === true;
          break;
        case 'inactive':
          matchesTab = member.status === false;
          break;
        default:
          matchesTab = true;
      }
    }
    
    return matchesSearch && matchesTab;
  });

  const getRoleColor = (role) => {
    switch (role?.toLowerCase()) {
      case 'super admin':
      case 'admin':
        return 'bg-purple-100 text-purple-800';
      case 'moderator':
        return 'bg-blue-100 text-blue-800';
      case 'member':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    return status ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const getStatusText = (status) => {
    return status ? 'Active' : 'Inactive';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Pagination handlers
  const handlePageChange = (page) => {
    if (page >= 1 && page <= pagination.pages) {
      fetchTeamMembers(page);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-dark to-primary rounded-2xl p-6 text-white mb-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">Team Management</h1>
              <p className="text-primary-lighter">Manage your team members and their permissions</p>
              {pagination.total > 0 && (
                <p className="text-primary-lighter text-sm mt-1">
                  Showing {filteredMembers.length} of {pagination.total} members
                </p>
              )}
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="mt-4 md:mt-0 bg-white text-primary-dark px-6 py-3 rounded-lg hover:bg-primary-lighter transition-colors flex items-center gap-2 font-medium"
            >
              <UserPlus size={20} />
              Add New Member
            </button>
          </div>
        </div>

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

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Total Members</div>
                <div className="text-2xl font-bold text-gray-900">{pagination.total}</div>
              </div>
              <Users className="text-primary-dark" size={24} />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Active Members</div>
                <div className="text-2xl font-bold text-green-600">
                  {teamMembers.filter(m => m.status).length}
                </div>
              </div>
              <Shield className="text-green-600" size={24} />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Admins</div>
                <div className="text-2xl font-bold text-purple-600">
                  {teamMembers.filter(m => m.role?.toLowerCase().includes('admin')).length}
                </div>
              </div>
              <Briefcase className="text-purple-600" size={24} />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Departments</div>
                <div className="text-2xl font-bold text-orange-600">{departments.length}</div>
              </div>
              <Users className="text-orange-600" size={24} />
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
                  All Members
                </button>
                <button
                  onClick={() => setActiveTab('super admin')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'super admin' ? 'bg-primary-dark text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  Super Admins
                </button>
                <button
                  onClick={() => setActiveTab('admin')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === 'admin' ? 'bg-primary-dark text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  Admins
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
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search members..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="animate-spin text-primary-dark" size={32} />
              <span className="ml-3 text-gray-600">Loading team members...</span>
            </div>
          ) : (
            <>
              {/* Team Members Table */}
              {filteredMembers.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="py-3 px-6 text-left text-sm font-medium text-gray-700">Member</th>
                        <th className="py-3 px-6 text-left text-sm font-medium text-gray-700">Role</th>
                        <th className="py-3 px-6 text-left text-sm font-medium text-gray-700">Contact</th>
                        <th className="py-3 px-6 text-left text-sm font-medium text-gray-700">Status</th>
                        <th className="py-3 px-6 text-left text-sm font-medium text-gray-700">Join Date</th>
                        <th className="py-3 px-6 text-left text-sm font-medium text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredMembers.map((member) => (
                        <tr key={member._id} className="hover:bg-gray-50">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-primary-dark font-semibold">
                                {member.first_name?.[0]}{member.last_name?.[0]}
                              </div>
                              <div>
                                <div className="font-medium text-gray-900">
                                  {member.first_name} {member.last_name}
                                </div>
                                <div className="text-sm text-gray-600">{member.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(member.role)}`}>
                              {member.role}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <div className="text-sm text-gray-600">{member.phone || 'N/A'}</div>
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}>
                                {getStatusText(member.status)}
                              </span>
                              <button
                                onClick={() => toggleMemberStatus(member)}
                                className="text-sm text-primary-dark hover:text-blue-800"
                              >
                                {member.status ? 'Deactivate' : 'Activate'}
                              </button>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-600">
                            {formatDate(member.date)}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleViewProfile(member)}
                                className="p-1 text-gray-400 hover:text-primary-dark transition-colors"
                                title="View Profile"
                              >
                                <Eye size={18} />
                              </button>
                              <button
                                onClick={() => handleEditClick(member)}
                                className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                                title="Edit Member"
                              >
                                <Edit2 size={18} />
                              </button>
                              <button
                                onClick={() => handleDeleteClick(member)}
                                className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                                title="Delete Member"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                // Empty State
                <div className="p-12 text-center">
                  <Users className="mx-auto text-gray-400" size={48} />
                  <h3 className="mt-4 text-lg font-medium text-gray-900">No team members found</h3>
                  <p className="mt-2 text-gray-600">
                    {searchQuery ? 'Try adjusting your search terms' : 'Add your first team member to get started'}
                  </p>
                  {!searchQuery && (
                    <button
                      onClick={() => setShowAddModal(true)}
                      className="mt-4 inline-flex items-center gap-2 bg-primary-dark text-white px-4 py-2 rounded-lg hover:bg-primary transition-colors"
                    >
                      <UserPlus size={18} />
                      Add New Member
                    </button>
                  )}
                </div>
              )}

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="px-6 py-4 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Page {pagination.page} of {pagination.pages}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handlePageChange(pagination.page - 1)}
                        disabled={pagination.page <= 1}
                        className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Previous
                      </button>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: Math.min(5, pagination.pages) }, (_, i) => {
                          let pageNum;
                          if (pagination.pages <= 5) {
                            pageNum = i + 1;
                          } else if (pagination.page <= 3) {
                            pageNum = i + 1;
                          } else if (pagination.page >= pagination.pages - 2) {
                            pageNum = pagination.pages - 4 + i;
                          } else {
                            pageNum = pagination.page - 2 + i;
                          }
                          
                          return (
                            <button
                              key={i}
                              onClick={() => handlePageChange(pageNum)}
                              className={`w-8 h-8 rounded text-sm ${
                                pagination.page === pageNum
                                  ? 'bg-primary-dark text-white'
                                  : 'border border-gray-300 hover:bg-gray-50'
                              }`}
                            >
                              {pageNum}
                            </button>
                          );
                        })}
                      </div>
                      <button
                        onClick={() => handlePageChange(pagination.page + 1)}
                        disabled={pagination.page >= pagination.pages}
                        className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Add Member Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Add New Team Member</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleAddMember}>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={newMember.first_name}
                        onChange={(e) => setNewMember({...newMember, first_name: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter first name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={newMember.last_name}
                        onChange={(e) => setNewMember({...newMember, last_name: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter last name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={newMember.email}
                      onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter email address"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={newMember.phone}
                      onChange={(e) => setNewMember({...newMember, phone: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role *
                    </label>
                    <select
                      value={newMember.role}
                      onChange={(e) => setNewMember({...newMember, role: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {roles.map(role => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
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
                    Add Member
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Edit Member Modal */}
      {showEditModal && editingMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Edit Team Member</h2>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSaveEdit}>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={editingMember.first_name}
                        onChange={(e) => setEditingMember({...editingMember, first_name: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={editingMember.last_name}
                        onChange={(e) => setEditingMember({...editingMember, last_name: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={editingMember.email}
                      disabled
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50"
                    />
                    <p className="text-sm text-gray-500 mt-1">Email cannot be changed</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={editingMember.phone}
                      onChange={(e) => setEditingMember({...editingMember, phone: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role
                    </label>
                    <input
                      type="text"
                      value={editingMember.role}
                      disabled
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50"
                    />
                    <p className="text-sm text-gray-500 mt-1">Role cannot be changed</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      value={editingMember.status}
                      onChange={(e) => setEditingMember({...editingMember, status: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="true">Active</option>
                      <option value="false">Inactive</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowEditModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-primary-dark text-white rounded-lg hover:bg-primary transition-colors"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <Trash2 className="text-red-600" size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Remove Team Member</h2>
                <p className="text-gray-600 mb-6">
                  Are you sure you want to remove <span className="font-semibold">{selectedMember.first_name} {selectedMember.last_name}</span>? This action cannot be undone.
                </p>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDeleteMember}
                    className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Remove Member
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Profile View Modal */}
      {showProfileModal && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Member Profile</h2>
                <button
                  onClick={() => setShowProfileModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-6">
                {/* Profile Header */}
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-primary-dark text-2xl font-bold mb-4">
                    {selectedMember.first_name?.[0]}{selectedMember.last_name?.[0]}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {selectedMember.first_name} {selectedMember.last_name}
                  </h3>
                  <p className="text-sm text-gray-600">{selectedMember.email}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(selectedMember.role)}`}>
                      {selectedMember.role}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedMember.status)}`}>
                      {getStatusText(selectedMember.status)}
                    </span>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">Contact Information</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Mail className="text-gray-400" size={18} />
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p className="font-medium">{selectedMember.email}</p>
                      </div>
                    </div>
                    {selectedMember.phone && (
                      <div className="flex items-center gap-3">
                        <Phone className="text-gray-400" size={18} />
                        <div>
                          <p className="text-sm text-gray-600">Phone</p>
                          <p className="font-medium">{selectedMember.phone}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Member Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Member ID</p>
                    <p className="font-medium text-xs truncate">{selectedMember._id}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Join Date</p>
                    <p className="font-medium">{formatDate(selectedMember.date)}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-6 border-t border-gray-200">
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setShowProfileModal(false);
                        handleEditClick(selectedMember);
                      }}
                      className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Edit Profile
                    </button>
                    <button
                      onClick={() => {
                        setShowProfileModal(false);
                        handleDeleteClick(selectedMember);
                      }}
                      className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                    >
                      Remove
                    </button>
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