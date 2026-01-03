'use client';

import { useState } from 'react';
import { Plus, Edit, Trash2, Search, Calendar, Users, Video, MapPin, Clock, Mail, Save, X, Bell, Wifi, Building } from 'lucide-react';

export default function SchedulingManagement() {
  const [schedules, setSchedules] = useState([
    {
      id: 1,
      title: 'Advanced JavaScript Concepts',
      type: 'Online',
      instructor: 'Dr. Sarah Johnson',
      date: '2024-12-15',
      time: '10:00',
      duration: '2 hours',
      students: 45,
      notified: true,
    },
    {
      id: 2,
      title: 'CSS Grid Workshop',
      type: 'Onsite',
      instructor: 'Prof. Michael Chen',
      date: '2024-12-16',
      time: '14:00',
      duration: '1.5 hours',
      students: 32,
      notified: false,
    },
    {
      id: 3,
      title: 'React Fundamentals',
      type: 'Online',
      instructor: 'Dr. Emily Wilson',
      date: '2024-12-17',
      time: '11:00',
      duration: '2 hours',
      students: 28,
      notified: true,
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [newSchedule, setNewSchedule] = useState({
    title: '',
    type: 'Online',
    instructor: '',
    date: '',
    time: '09:00',
    duration: '2',
    location: '',
    description: '',
  });

  const instructors = [
    'Dr. Sarah Johnson',
    'Prof. Michael Chen',
    'Dr. Emily Wilson',
    'Prof. David Brown',
    'Dr. Lisa Anderson',
  ];

  const handleAddSchedule = () => {
    if (!newSchedule.title || !newSchedule.instructor || !newSchedule.date) {
      alert('Please fill in all required fields');
      return;
    }

    const newId = schedules.length > 0 ? Math.max(...schedules.map(s => s.id)) + 1 : 1;
    const scheduleToAdd = {
      ...newSchedule,
      id: newId,
      students: 0,
      notified: false,
      duration: `${newSchedule.duration} hours`,
    };

    setSchedules([...schedules, scheduleToAdd]);
    setShowAddModal(false);
    resetNewSchedule();
  };

  const handleEditSchedule = () => {
    if (!selectedSchedule.title || !selectedSchedule.instructor || !selectedSchedule.date) {
      alert('Please fill in all required fields');
      return;
    }

    setSchedules(schedules.map(schedule => 
      schedule.id === selectedSchedule.id ? selectedSchedule : schedule
    ));
    setShowEditModal(false);
    setSelectedSchedule(null);
  };

  const handleDeleteSchedule = (id) => {
    if (confirm('Are you sure you want to delete this schedule?')) {
      setSchedules(schedules.filter(schedule => schedule.id !== id));
    }
  };

  const handleEditClick = (schedule) => {
    setSelectedSchedule({...schedule});
    setShowEditModal(true);
  };

  const handleNotifyStudents = (id) => {
    setSchedules(schedules.map(schedule => 
      schedule.id === id ? {...schedule, notified: true} : schedule
    ));
    alert('Students have been notified about the class schedule!');
  };

  const resetNewSchedule = () => {
    setNewSchedule({
      title: '',
      type: 'Online',
      instructor: '',
      date: '',
      time: '09:00',
      duration: '2',
      location: '',
      description: '',
    });
  };

  const filteredSchedules = schedules.filter(schedule =>
    schedule.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    schedule.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    schedule.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-primary-dark to-primary rounded-2xl p-6 text-white">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Class Scheduling</h1>
        <p className="text-primary-lighter">Schedule classes, assign instructors, and notify users</p>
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
              className="bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white font-semibold px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <Plus size={16} />
              <span>Schedule Class</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchedules.map((schedule) => (
            <div key={schedule.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-bold text-gray-800">{schedule.title}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      schedule.type === 'Online' 
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {schedule.type}
                    </span>
                  </div>
                  <p className="text-gray-600">Instructor: {schedule.instructor}</p>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center space-x-2">
                  <Calendar size={16} className="text-gray-400" />
                  <span>{schedule.date} at {schedule.time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock size={16} className="text-gray-400" />
                  <span>Duration: {schedule.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  {schedule.type === 'Online' ? (
                    <Wifi size={16} className="text-blue-500" />
                  ) : (
                    <Building size={16} className="text-green-500" />
                  )}
                  <span>{schedule.type} Class</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users size={16} className="text-gray-400" />
                  <span>{schedule.students} students enrolled</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Bell size={16} className={schedule.notified ? "text-green-500" : "text-yellow-500"} />
                  <span>{schedule.notified ? 'Students notified' : 'Pending notification'}</span>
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
                  onClick={() => handleNotifyStudents(schedule.id)}
                  disabled={schedule.notified}
                  className="flex-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm disabled:opacity-50"
                >
                  {schedule.notified ? 'Notified' : 'Notify'}
                </button>
                <button
                  onClick={() => handleDeleteSchedule(schedule.id)}
                  className="px-3 py-2 border border-red-300 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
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
                  >
                    <option value="Online">Online</option>
                    <option value="Onsite">Onsite (Physical)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Instructor *
                  </label>
                  <select
                    value={newSchedule.instructor}
                    onChange={(e) => setNewSchedule({...newSchedule, instructor: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  >
                    <option value="">Select instructor</option>
                    {instructors.map((instructor) => (
                      <option key={instructor} value={instructor}>{instructor}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    value={newSchedule.date}
                    onChange={(e) => setNewSchedule({...newSchedule, date: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time *
                  </label>
                  <input
                    type="time"
                    value={newSchedule.time}
                    onChange={(e) => setNewSchedule({...newSchedule, time: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration (hours) *
                  </label>
                  <select
                    value={newSchedule.duration}
                    onChange={(e) => setNewSchedule({...newSchedule, duration: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  >
                    <option value="1">1 hour</option>
                    <option value="1.5">1.5 hours</option>
                    <option value="2">2 hours</option>
                    <option value="3">3 hours</option>
                  </select>
                </div>
              </div>

              {newSchedule.type === 'Onsite' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={newSchedule.location}
                    onChange={(e) => setNewSchedule({...newSchedule, location: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    placeholder="Enter physical location"
                  />
                </div>
              )}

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
                className="px-4 py-2 bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white font-semibold rounded-lg flex items-center space-x-2"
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
                  value={selectedSchedule.title}
                  onChange={(e) => setSelectedSchedule({...selectedSchedule, title: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Class Type *
                  </label>
                  <select
                    value={selectedSchedule.type}
                    onChange={(e) => setSelectedSchedule({...selectedSchedule, type: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  >
                    <option value="Online">Online</option>
                    <option value="Onsite">Onsite (Physical)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Instructor *
                  </label>
                  <select
                    value={selectedSchedule.instructor}
                    onChange={(e) => setSelectedSchedule({...selectedSchedule, instructor: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  >
                    <option value="">Select instructor</option>
                    {instructors.map((instructor) => (
                      <option key={instructor} value={instructor}>{instructor}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    value={selectedSchedule.date}
                    onChange={(e) => setSelectedSchedule({...selectedSchedule, date: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time *
                  </label>
                  <input
                    type="time"
                    value={selectedSchedule.time}
                    onChange={(e) => setSelectedSchedule({...selectedSchedule, time: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration (hours) *
                  </label>
                  <select
                    value={selectedSchedule.duration.replace(' hours', '')}
                    onChange={(e) => setSelectedSchedule({...selectedSchedule, duration: `${e.target.value} hours`})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  >
                    <option value="1">1 hour</option>
                    <option value="1.5">1.5 hours</option>
                    <option value="2">2 hours</option>
                    <option value="3">3 hours</option>
                  </select>
                </div>
              </div>

              {selectedSchedule.type === 'Onsite' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={selectedSchedule.location || ''}
                    onChange={(e) => setSelectedSchedule({...selectedSchedule, location: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    placeholder="Enter physical location"
                  />
                </div>
              )}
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
                className="px-4 py-2 bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white font-semibold rounded-lg flex items-center space-x-2"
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