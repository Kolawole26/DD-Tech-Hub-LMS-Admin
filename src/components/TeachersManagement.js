'use client';

import { useState } from 'react';
import { UserPlus, Users, BookOpen, Award, Mail, Phone, Calendar, Search, Filter, Check, X, MoreVertical, Edit2, Trash2, Clock, TrendingUp, GraduationCap, Globe, User, Briefcase, Star, Clock as ClockIcon } from 'lucide-react';

export default function TeachersManagement() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [selectedTeacherForProfile, setSelectedTeacherForProfile] = useState(null);

  // New teacher form
  const [newTeacher, setNewTeacher] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    experience: '1-3',
    joinDate: new Date().toISOString().split('T')[0]
  });

  // Course assignment form
  const [assignment, setAssignment] = useState({
    course: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    hoursPerWeek: 10
  });

  // Sample teachers data
  const [teachers, setTeachers] = useState([
    { 
      id: 1, 
      name: 'Dr. Adeola Johnson', 
      email: 'adeola@edutech.com', 
      phone: '+234 812 345 6789', 
      specialization: 'Computer Science', 
      experience: '10+ years',
      status: 'active',
      courses: ['Web Development', 'Data Structures'],
      rating: 4.9,
      students: 245,
      joinDate: '2022-05-15',
      avatar: 'AJ',
      bio: 'Senior Computer Science professor with over 10 years of experience in software development and teaching. Passionate about making complex concepts accessible to all students.',
      location: 'Lagos, Nigeria',
      website: 'https://adeola-johnson.com',
      reviews: [
        { student: 'Chioma Okeke', comment: 'Excellent teacher! Makes programming fun and easy to understand.', rating: 5 },
        { student: 'Emeka Nwosu', comment: 'Very knowledgeable and patient. Highly recommended!', rating: 5 }
      ]
    },
    { 
      id: 2, 
      name: 'Prof. Chinedu Okeke', 
      email: 'chinedu@edutech.com', 
      phone: '+234 813 456 7890', 
      specialization: 'Mathematics', 
      experience: '8 years',
      status: 'active',
      courses: ['Calculus', 'Linear Algebra'],
      rating: 4.7,
      students: 189,
      joinDate: '2022-08-22',
      avatar: 'CO',
      bio: 'Mathematics professor specializing in advanced calculus and linear algebra. Dedicated to helping students overcome math anxiety and develop strong analytical skills.',
      location: 'Abuja, Nigeria',
      website: '',
      reviews: [
        { student: 'Fatima Bello', comment: 'Great at explaining complex math concepts.', rating: 4 },
        { student: 'Gabriel Adeyemi', comment: 'Very organized and clear lectures.', rating: 5 }
      ]
    },
    { 
      id: 3, 
      name: 'Ms. Fatima Bello', 
      email: 'fatima@edutech.com', 
      phone: '+234 814 567 8901', 
      specialization: 'English Literature', 
      experience: '5 years',
      status: 'active',
      courses: ['Creative Writing'],
      rating: 4.8,
      students: 156,
      joinDate: '2023-01-10',
      avatar: 'FB',
      bio: 'Creative writing instructor and published author. Focuses on helping students find their unique voice and develop compelling narratives.',
      location: 'Ibadan, Nigeria',
      website: 'https://fatimabello-writes.com',
      reviews: [
        { student: 'Adebayo Johnson', comment: 'Inspiring teacher! Helped me publish my first short story.', rating: 5 }
      ]
    },
    { 
      id: 4, 
      name: 'Mr. Emeka Nwosu', 
      email: 'emeka@edutech.com', 
      phone: '+234 815 678 9012', 
      specialization: 'Physics', 
      experience: '6 years',
      status: 'inactive',
      courses: ['Classical Mechanics'],
      rating: 4.6,
      students: 132,
      joinDate: '2023-03-18',
      avatar: 'EN',
      bio: 'Physics professor with a passion for making science engaging and practical. Specializes in classical mechanics and experimental physics.',
      location: 'Port Harcourt, Nigeria',
      website: '',
      reviews: [
        { student: 'Chinedu Okeke', comment: 'Makes physics concepts easy to understand.', rating: 4 }
      ]
    },
  ]);

  const specializations = ['Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'English Literature', 'History', 'Economics', 'Business', 'Art'];
  const experienceLevels = ['0-1', '1-3', '3-5', '5-8', '8-10', '10+'];
  const availableCourses = ['Web Development', 'Data Structures', 'Calculus', 'Linear Algebra', 'Creative Writing', 'Classical Mechanics', 'Organic Chemistry', 'Microeconomics', 'Digital Art'];

  const handleAddTeacher = (e) => {
    e.preventDefault();
    const newTeacherData = {
      ...newTeacher,
      id: teachers.length + 1,
      status: 'active',
      courses: [],
      rating: 0,
      students: 0,
      avatar: newTeacher.name.split(' ').map(n => n[0]).join(''),
      bio: '',
      location: '',
      website: '',
      reviews: []
    };
    
    setTeachers([...teachers, newTeacherData]);
    setNewTeacher({
      name: '',
      email: '',
      phone: '',
      specialization: '',
      experience: '1-3',
      joinDate: new Date().toISOString().split('T')[0]
    });
    setShowAddModal(false);
    alert('Teacher added successfully!');
  };

  const handleAssignCourse = (teacherId) => {
    setSelectedTeacher(teacherId);
    setShowAssignModal(true);
  };

  const handleViewProfile = (teacherId) => {
    const teacher = teachers.find(t => t.id === teacherId);
    setSelectedTeacherForProfile(teacher);
    setShowProfileModal(true);
  };

  const confirmAssignment = () => {
    if (!assignment.course) {
      alert('Please select a course');
      return;
    }

    setTeachers(teachers.map(teacher => {
      if (teacher.id === selectedTeacher) {
        return {
          ...teacher,
          courses: [...teacher.courses, assignment.course]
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
    alert('Course assigned successfully!');
  };

  const removeCourse = (teacherId, course) => {
    setTeachers(teachers.map(teacher => {
      if (teacher.id === teacherId) {
        return {
          ...teacher,
          courses: teacher.courses.filter(c => c !== course)
        };
      }
      return teacher;
    }));
  };

  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         teacher.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         teacher.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || teacher.status === activeTab;
    return matchesSearch && matchesTab;
  });

  const getStatusColor = (status) => {
    return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const getExperienceColor = (exp) => {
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

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-dark to-primary rounded-2xl p-6 text-white mb-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">Teachers Management</h1>
              <p className="text-primary-lighter">Manage teachers and assign courses to them</p>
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
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Total Teachers</div>
                <div className="text-2xl font-bold text-gray-900">{teachers.length}</div>
              </div>
              <Users className="text-primary-dark" size={24} />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Active Teachers</div>
                <div className="text-2xl font-bold text-green-600">
                  {teachers.filter(t => t.status === 'active').length}
                </div>
              </div>
              <TrendingUp className="text-green-600" size={24} />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Total Courses</div>
                <div className="text-2xl font-bold text-blue-600">
                  {teachers.reduce((total, teacher) => total + teacher.courses.length, 0)}
                </div>
              </div>
              <BookOpen className="text-blue-600" size={24} />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Avg Rating</div>
                <div className="text-2xl font-bold text-yellow-600">
                  {teachers.length > 0 
                    ? (teachers.reduce((sum, teacher) => sum + teacher.rating, 0) / teachers.length).toFixed(1)
                    : '0.0'
                  }
                </div>
              </div>
              <Award className="text-yellow-600" size={24} />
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

          {/* Teachers Grid */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTeachers.map((teacher) => (
                <div key={teacher.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary-lighter rounded-full flex items-center justify-center text-primary-dark font-semibold">
                        {teacher.avatar}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{teacher.name}</h3>
                        <p className="text-sm text-gray-600">{teacher.specialization}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(teacher.status)}`}>
                      {teacher.status}
                    </span>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Mail size={14} />
                      <span>{teacher.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone size={14} />
                      <span>{teacher.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getExperienceColor(teacher.experience)}`}>
                        {teacher.experience} experience
                      </span>
                      <span className="text-sm text-gray-600">• Joined {teacher.joinDate}</span>
                    </div>
                  </div>

                  {/* Rating and Students */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Award className="text-yellow-500" size={16} />
                      <span className="font-medium">{teacher.rating}/5</span>
                      <span className="text-sm text-gray-600">rating</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="text-blue-500" size={16} />
                      <span className="font-medium">{teacher.students}</span>
                      <span className="text-sm text-gray-600">students</span>
                    </div>
                  </div>

                  {/* Assigned Courses */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-gray-700">Assigned Courses</h4>
                      <button
                        onClick={() => handleAssignCourse(teacher.id)}
                        className="text-xs text-primary-dark hover:text-purple-800"
                      >
                        + Assign Course
                      </button>
                    </div>
                    <div className="space-y-1">
                      {teacher.courses.length > 0 ? (
                        teacher.courses.map((course, index) => (
                          <div key={index} className="flex items-center justify-between text-sm">
                            <span className="text-gray-700">{course}</span>
                            <button
                              onClick={() => removeCourse(teacher.id, course)}
                              className="text-red-500 hover:text-red-700 text-xs"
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
                      onClick={() => handleViewProfile(teacher.id)}
                      className="flex-1 bg-primary-dark text-white px-3 py-2 rounded-lg text-sm hover:bg-primary transition-colors"
                    >
                      View Profile
                    </button>
                    {/* <button className="flex-1 border border-gray-300 text-gray-700 px-3 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                      Message
                    </button> */}
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredTeachers.length === 0 && (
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
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={newTeacher.name}
                      onChange={(e) => setNewTeacher({...newTeacher, name: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Enter teacher's full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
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
                        required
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
                          <option key={exp} value={exp}>{exp} years</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Join Date</label>
                    <input
                      type="date"
                      value={newTeacher.joinDate}
                      onChange={(e) => setNewTeacher({...newTeacher, joinDate: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    />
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
                    {selectedTeacherForProfile.avatar}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">{selectedTeacherForProfile.name}</h3>
                    <p className="text-primary-lighter text-lg mb-3">{selectedTeacherForProfile.specialization}</p>
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Award className="text-yellow-300" size={20} />
                        <span className="font-medium">{selectedTeacherForProfile.rating}/5 Rating</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={20} />
                        <span className="font-medium">{selectedTeacherForProfile.students} Students</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase size={20} />
                        <span className="font-medium">{selectedTeacherForProfile.experience} Experience</span>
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
                      <span className="text-sm text-gray-600">{selectedTeacherForProfile.courses.length} courses</span>
                    </div>
                    <div className="space-y-3">
                      {selectedTeacherForProfile.courses.map((course, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <BookOpen className="text-primary-dark" size={18} />
                            <span className="font-medium text-gray-900">{course}</span>
                          </div>
                          <span className="text-sm text-gray-600">Active</span>
                        </div>
                      ))}
                      {selectedTeacherForProfile.courses.length === 0 && (
                        <p className="text-gray-500 text-center py-4">No courses assigned yet</p>
                      )}
                    </div>
                  </div>

                  {/* Reviews */}
                  <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <h4 className="font-semibold text-gray-900 mb-4">Student Reviews</h4>
                    <div className="space-y-4">
                      {selectedTeacherForProfile.reviews.map((review, index) => (
                        <div key={index} className="border-t border-gray-200 pt-4 first:border-0 first:pt-0">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-900">{review.student}</span>
                            <div className="flex items-center gap-1">
                              {renderStars(review.rating)}
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm">{review.comment}</p>
                        </div>
                      ))}
                      {selectedTeacherForProfile.reviews.length === 0 && (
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
                      <div className="flex items-center gap-3">
                        <Phone className="text-gray-400" size={18} />
                        <div>
                          <p className="text-sm text-gray-600">Phone</p>
                          <p className="font-medium">{selectedTeacherForProfile.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Globe className="text-gray-400" size={18} />
                        <div>
                          <p className="text-sm text-gray-600">Location</p>
                          <p className="font-medium">{selectedTeacherForProfile.location || 'Not specified'}</p>
                        </div>
                      </div>
                      {selectedTeacherForProfile.website && (
                        <div className="flex items-center gap-3">
                          <Globe className="text-gray-400" size={18} />
                          <div>
                            <p className="text-sm text-gray-600">Website</p>
                            <a 
                              href={selectedTeacherForProfile.website} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="font-medium text-primary-dark hover:underline"
                            >
                              {selectedTeacherForProfile.website.replace('https://', '')}
                            </a>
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
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedTeacherForProfile.status)}`}>
                          {selectedTeacherForProfile.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Member Since</span>
                        <span className="font-medium">{selectedTeacherForProfile.joinDate}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Experience</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getExperienceColor(selectedTeacherForProfile.experience)}`}>
                          {selectedTeacherForProfile.experience}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Courses Taught</span>
                        <span className="font-medium">{selectedTeacherForProfile.courses.length}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Total Students</span>
                        <span className="font-medium">{selectedTeacherForProfile.students}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <div className="space-y-3">
                      <button
                        onClick={() => {
                          handleAssignCourse(selectedTeacherForProfile.id);
                          setShowProfileModal(false);
                        }}
                        className="w-full bg-primary-dark text-white py-2 rounded-lg hover:bg-primary transition-colors"
                      >
                        Assign New Course
                      </button>
                      <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                        Send Message
                      </button>
                      <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                        Edit Profile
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