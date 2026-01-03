'use client';

import { useState } from 'react';
import { Plus, Edit, Trash2, Search, FileText, Users, Clock, TrendingUp, CheckCircle, AlertCircle, Eye, Download, Save, X } from 'lucide-react';

export default function AssessmentManagement() {
  const [assessments, setAssessments] = useState([
    {
      id: 1,
      title: 'JavaScript Quiz 3',
      course: 'Web App Development',
      type: 'Quiz',
      dueDate: '2024-12-20',
      submissions: 42,
      graded: 35,
      averageScore: 85,
      teacher: 'Dr. Sarah Johnson',
      status: 'in-progress',
    },
    {
      id: 2,
      title: 'CSS Grid Assignment',
      course: 'Advanced CSS',
      type: 'Assignment',
      dueDate: '2024-12-25',
      submissions: 32,
      graded: 15,
      averageScore: 78,
      teacher: 'Prof. Michael Chen',
      status: 'in-progress',
    },
    {
      id: 3,
      title: 'React Final Project',
      course: 'React Masterclass',
      type: 'Project',
      dueDate: '2025-01-10',
      submissions: 28,
      graded: 5,
      averageScore: 0,
      teacher: 'Dr. Emily Wilson',
      status: 'upcoming',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showGradingModal, setShowGradingModal] = useState(false);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [newAssessment, setNewAssessment] = useState({
    title: '',
    course: '',
    type: 'Quiz',
    dueDate: '',
    maxScore: 100,
    description: '',
  });

  const courses = [
    'Web App Development',
    'Advanced CSS',
    'React Masterclass',
    'Data Science Fundamentals',
    'JavaScript Basics',
  ];

  const teachers = [
    { id: 1, name: 'Dr. Sarah Johnson', progress: 83 },
    { id: 2, name: 'Prof. Michael Chen', progress: 47 },
    { id: 3, name: 'Dr. Emily Wilson', progress: 18 },
    { id: 4, name: 'Prof. David Brown', progress: 92 },
  ];

  const handleAddAssessment = () => {
    if (!newAssessment.title || !newAssessment.course || !newAssessment.dueDate) {
      alert('Please fill in all required fields');
      return;
    }

    const newId = assessments.length > 0 ? Math.max(...assessments.map(a => a.id)) + 1 : 1;
    const assessmentToAdd = {
      ...newAssessment,
      id: newId,
      submissions: 0,
      graded: 0,
      averageScore: 0,
      teacher: teachers[Math.floor(Math.random() * teachers.length)].name,
      status: 'upcoming',
    };

    setAssessments([...assessments, assessmentToAdd]);
    setShowAddModal(false);
    resetNewAssessment();
  };

  const handleDeleteAssessment = (id) => {
    if (confirm('Are you sure you want to delete this assessment?')) {
      setAssessments(assessments.filter(assessment => assessment.id !== id));
    }
  };

  const handleViewGradingProgress = (assessment) => {
    setSelectedAssessment(assessment);
    setShowGradingModal(true);
  };

  const resetNewAssessment = () => {
    setNewAssessment({
      title: '',
      course: '',
      type: 'Quiz',
      dueDate: '',
      maxScore: 100,
      description: '',
    });
  };

  const getProgressPercentage = (assessment) => {
    return assessment.submissions > 0 
      ? Math.round((assessment.graded / assessment.submissions) * 100)
      : 0;
  };

  const filteredAssessments = assessments.filter(assessment =>
    assessment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assessment.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assessment.teacher.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-primary-dark to-primary rounded-2xl p-6 text-white">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Assessment Management</h1>
        <p className="text-primary-lighter">Create, manage assessments and monitor teacher grading progress</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Teacher Grading Progress */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800">Teacher Grading Progress</h2>
              <p className="text-gray-600">Monitor grading progress across all courses</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white font-semibold px-4 py-2 rounded-lg flex items-center space-x-2 mt-4 md:mt-0"
            >
              <Plus size={16} />
              <span>Create Assessment</span>
            </button>
          </div>

          <div className="space-y-4">
            {teachers.map((teacher) => (
              <div key={teacher.id} className="p-4 border border-gray-200 rounded-lg hover:border-primary-light transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-lighter rounded-full flex items-center justify-center">
                      <span className="font-bold text-primary-dark">{teacher.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{teacher.name}</h3>
                      <p className="text-sm text-gray-600">Computer Science Department</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    teacher.progress >= 80 ? 'bg-green-100 text-green-800' :
                    teacher.progress >= 50 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {teacher.progress}% Complete
                  </span>
                </div>

                <div className="mb-2">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Grading Progress</span>
                    <span>{teacher.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        teacher.progress >= 80 ? 'bg-green-500' :
                        teacher.progress >= 50 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${teacher.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Assessments Assigned: 4</span>
                  <span>Last Activity: Today</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Assessment Stats</h2>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Assessments</p>
                  <p className="text-2xl font-bold text-gray-800">{assessments.length}</p>
                </div>
                <FileText className="text-blue-500" size={24} />
              </div>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg. Submission Rate</p>
                  <p className="text-2xl font-bold text-gray-800">89%</p>
                </div>
                <TrendingUp className="text-green-500" size={24} />
              </div>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg. Grading Time</p>
                  <p className="text-2xl font-bold text-gray-800">2.4 days</p>
                </div>
                <Clock className="text-purple-500" size={24} />
              </div>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending Feedback</p>
                  <p className="text-2xl font-bold text-gray-800">24</p>
                </div>
                <AlertCircle className="text-yellow-500" size={24} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Assessments List */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">All Assessments</h2>
            <p className="text-gray-600">Manage assessments and track submissions</p>
          </div>
          <div className="relative">
            <input
              type="text"
              placeholder="Search assessments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full md:w-64"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Assessment</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Course</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Due Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Submissions</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Grading Progress</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Avg. Score</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAssessments.map((assessment) => {
                const progress = getProgressPercentage(assessment);
                return (
                  <tr key={assessment.id} className="border-b hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-gray-800">{assessment.title}</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <FileText size={14} />
                          <span>{assessment.type}</span>
                          <span>•</span>
                          <span>Teacher: {assessment.teacher}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-medium">{assessment.course}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <Clock size={16} className="text-gray-400" />
                        <span>{assessment.dueDate}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-center">
                        <span className="font-medium">{assessment.submissions}</span>
                        <p className="text-sm text-gray-600">
                          {assessment.graded} graded
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-medium">{progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              progress >= 80 ? 'bg-green-500' :
                              progress >= 50 ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`font-bold ${
                        assessment.averageScore >= 80 ? 'text-green-600' :
                        assessment.averageScore >= 60 ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {assessment.averageScore > 0 ? `${assessment.averageScore}%` : 'N/A'}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleViewGradingProgress(assessment)}
                          className="p-2 text-blue-600 hover:text-blue-800"
                          title="View Grading Progress"
                        >
                          <Eye size={16} />
                        </button>
                        <button className="p-2 text-green-600 hover:text-green-800">
                          <Download size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteAssessment(assessment.id)}
                          className="p-2 text-red-600 hover:text-red-800"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Assessment Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Create New Assessment</h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  resetNewAssessment();
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assessment Title *
                </label>
                <input
                  type="text"
                  value={newAssessment.title}
                  onChange={(e) => setNewAssessment({...newAssessment, title: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="Enter assessment title"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Course *
                  </label>
                  <select
                    value={newAssessment.course}
                    onChange={(e) => setNewAssessment({...newAssessment, course: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  >
                    <option value="">Select course</option>
                    {courses.map((course) => (
                      <option key={course} value={course}>{course}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type *
                  </label>
                  <select
                    value={newAssessment.type}
                    onChange={(e) => setNewAssessment({...newAssessment, type: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  >
                    <option value="Quiz">Quiz</option>
                    <option value="Assignment">Assignment</option>
                    <option value="Project">Project</option>
                    <option value="Exam">Exam</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Due Date *
                  </label>
                  <input
                    type="date"
                    value={newAssessment.dueDate}
                    onChange={(e) => setNewAssessment({...newAssessment, dueDate: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Maximum Score *
                  </label>
                  <input
                    type="number"
                    value={newAssessment.maxScore}
                    onChange={(e) => setNewAssessment({...newAssessment, maxScore: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    min="0"
                    max="100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={newAssessment.description}
                  onChange={(e) => setNewAssessment({...newAssessment, description: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  rows="4"
                  placeholder="Enter assessment description and requirements"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  resetNewAssessment();
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleAddAssessment}
                className="px-4 py-2 bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white font-semibold rounded-lg flex items-center space-x-2"
              >
                <Save size={16} />
                <span>Create Assessment</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grading Progress Modal */}
      {showGradingModal && selectedAssessment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Grading Progress</h3>
              <button
                onClick={() => {
                  setShowGradingModal(false);
                  setSelectedAssessment(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-bold text-gray-800 text-lg mb-2">{selectedAssessment.title}</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Course</p>
                    <p className="font-medium">{selectedAssessment.course}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Type</p>
                    <p className="font-medium">{selectedAssessment.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Teacher</p>
                    <p className="font-medium">{selectedAssessment.teacher}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Due Date</p>
                    <p className="font-medium">{selectedAssessment.dueDate}</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-gray-800 mb-4">Submission Statistics</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">{selectedAssessment.submissions}</div>
                    <p className="text-sm text-gray-700">Total Submissions</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">{selectedAssessment.graded}</div>
                    <p className="text-sm text-gray-700">Graded</p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg text-center">
                    <div className="text-3xl font-bold text-yellow-600 mb-2">
                      {selectedAssessment.submissions > 0 
                        ? (selectedAssessment.submissions - selectedAssessment.graded)
                        : 0}
                    </div>
                    <p className="text-sm text-gray-700">Pending</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-gray-800 mb-2">Grading Progress</h4>
                <div className="mb-3">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Overall Progress</span>
                    <span>{getProgressPercentage(selectedAssessment)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="h-3 rounded-full bg-primary-dark"
                      style={{ width: `${getProgressPercentage(selectedAssessment)}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-gray-800 mb-3">Actions</h4>
                <div className="grid grid-cols-2 gap-3">
                  <button className="px-4 py-2 bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white rounded-lg flex items-center justify-center space-x-2">
                    <Download size={16} />
                    <span>Download Submissions</span>
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg flex items-center justify-center space-x-2">
                    <CheckCircle size={16} />
                    <span>View Grades</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}