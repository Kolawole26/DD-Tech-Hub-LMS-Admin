'use client';

import { useState } from 'react';
import { Download, Eye, FileText, Users, CheckCircle, Calendar, Search, Filter, Plus, Edit, Trash2, Award, Template, Save, X } from 'lucide-react';

export default function CertificateManagement() {
  const [certificates, setCertificates] = useState([
    {
      id: 1,
      studentName: 'John Doe',
      course: 'Web App Development',
      issueDate: '2024-12-01',
      certificateId: 'CERT-WEB-001',
      status: 'issued',
      downloadCount: 3,
      verified: true,
    },
    {
      id: 2,
      studentName: 'Sarah Johnson',
      course: 'Data Science Fundamentals',
      issueDate: '2024-11-15',
      certificateId: 'CERT-DS-002',
      status: 'issued',
      downloadCount: 2,
      verified: true,
    },
    {
      id: 3,
      studentName: 'Michael Chen',
      course: 'React Masterclass',
      issueDate: '2024-12-10',
      certificateId: 'CERT-REACT-003',
      status: 'pending',
      downloadCount: 0,
      verified: false,
    },
  ]);

  const [templates, setTemplates] = useState([
    {
      id: 1,
      name: 'Modern Professional',
      course: 'All Courses',
      lastModified: '2024-12-05',
      isDefault: true,
    },
    {
      id: 2,
      name: 'Classic Academic',
      course: 'Computer Science',
      lastModified: '2024-11-20',
      isDefault: false,
    },
    {
      id: 3,
      name: 'Minimal Design',
      course: 'Web Development',
      lastModified: '2024-12-01',
      isDefault: false,
    },
  ]);

  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [newCertificate, setNewCertificate] = useState({
    studentName: '',
    course: '',
    issueDate: new Date().toISOString().split('T')[0],
    template: 'Modern Professional',
  });

  const courses = [
    'Web App Development',
    'Data Science Fundamentals',
    'React Masterclass',
    'Advanced CSS',
    'JavaScript Basics',
  ];

  const handleGenerateCertificate = () => {
    if (!newCertificate.studentName || !newCertificate.course) {
      alert('Please fill in all required fields');
      return;
    }

    const newId = certificates.length > 0 ? Math.max(...certificates.map(c => c.id)) + 1 : 1;
    const certificateToAdd = {
      ...newCertificate,
      id: newId,
      certificateId: `CERT-${newCertificate.course.substring(0, 3).toUpperCase()}-${String(newId).padStart(3, '0')}`,
      status: 'issued',
      downloadCount: 0,
      verified: true,
    };

    setCertificates([...certificates, certificateToAdd]);
    setShowGenerateModal(false);
    resetNewCertificate();
    alert('Certificate generated successfully!');
  };

  const handleDownloadCertificate = (id) => {
    const certificate = certificates.find(c => c.id === id);
    if (certificate) {
      setCertificates(certificates.map(c => 
        c.id === id ? {...c, downloadCount: c.downloadCount + 1} : c
      ));
      
      // Simulate download
      const content = `Certificate of Completion\n\nThis certifies that\n${certificate.studentName}\nhas successfully completed\n${certificate.course}\nIssued: ${certificate.issueDate}\nCertificate ID: ${certificate.certificateId}`;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Certificate_${certificate.certificateId}.txt`;
      a.click();
    }
  };

  const handleDeleteCertificate = (id) => {
    if (confirm('Are you sure you want to delete this certificate record?')) {
      setCertificates(certificates.filter(certificate => certificate.id !== id));
    }
  };

  const handleEditTemplate = (template) => {
    setSelectedTemplate({...template});
    setShowTemplateModal(true);
  };

  const handleSaveTemplate = () => {
    setTemplates(templates.map(template => 
      template.id === selectedTemplate.id ? selectedTemplate : template
    ));
    setShowTemplateModal(false);
    setSelectedTemplate(null);
    alert('Template updated successfully!');
  };

  const handleSetDefaultTemplate = (id) => {
    setTemplates(templates.map(template => ({
      ...template,
      isDefault: template.id === id
    })));
    alert('Default template updated!');
  };

  const resetNewCertificate = () => {
    setNewCertificate({
      studentName: '',
      course: '',
      issueDate: new Date().toISOString().split('T')[0],
      template: 'Modern Professional',
    });
  };

  const filteredCertificates = certificates.filter(certificate =>
    certificate.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    certificate.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
    certificate.certificateId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-primary-dark to-primary rounded-2xl p-6 text-white">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Certificate Generation</h1>
        <p className="text-primary-lighter">Generate, customize, and track certificate issuance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Certificate Templates */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800">Certificate Templates</h2>
              <p className="text-gray-600">Customize and manage certificate templates</p>
            </div>
            <button
              onClick={() => setShowTemplateModal(true)}
              className="bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white font-semibold px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <Plus size={16} />
              <span>Add Template</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {templates.map((template) => (
              <div key={template.id} className="border border-gray-200 rounded-xl p-4 hover:border-primary-light transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-gray-800">{template.name}</h3>
                    <p className="text-sm text-gray-600">{template.course}</p>
                  </div>
                  {template.isDefault && (
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      Default
                    </span>
                  )}
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar size={14} />
                    <span>Modified: {template.lastModified}</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditTemplate(template)}
                    className="flex-1 px-3 py-2 border border-blue-500 text-blue-600 hover:bg-blue-50 rounded-lg text-sm"
                  >
                    Edit
                  </button>
                  {!template.isDefault && (
                    <button
                      onClick={() => handleSetDefaultTemplate(template.id)}
                      className="flex-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm"
                    >
                      Set Default
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certificate Stats */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Certificate Statistics</h2>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Issued</p>
                  <p className="text-2xl font-bold text-gray-800">{certificates.length}</p>
                </div>
                <Award className="text-blue-500" size={24} />
              </div>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">This Month</p>
                  <p className="text-2xl font-bold text-gray-800">12</p>
                </div>
                <Calendar className="text-green-500" size={24} />
              </div>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Downloads</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {certificates.reduce((sum, cert) => sum + cert.downloadCount, 0)}
                  </p>
                </div>
                <Download className="text-purple-500" size={24} />
              </div>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending Verification</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {certificates.filter(c => !c.verified).length}
                  </p>
                </div>
                <CheckCircle className="text-yellow-500" size={24} />
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowGenerateModal(true)}
            className="w-full mt-6 bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white font-semibold py-3 rounded-lg flex items-center justify-center space-x-2"
          >
            <Plus size={20} />
            <span>Generate Certificate</span>
          </button>
        </div>
      </div>

      {/* Certificate Records */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Certificate Records</h2>
            <p className="text-gray-600">Track all issued certificates</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <div className="relative">
              <input
                type="text"
                placeholder="Search certificates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full md:w-64"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            </div>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg flex items-center space-x-2">
              <Filter size={16} />
              <span>Filter</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Student</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Course</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Certificate ID</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Issue Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Downloads</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCertificates.map((certificate) => (
                <tr key={certificate.id} className="border-b hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-lighter rounded-full flex items-center justify-center">
                        <span className="font-bold text-primary-dark">{certificate.studentName.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{certificate.studentName}</p>
                        <div className="flex items-center space-x-1">
                          {certificate.verified ? (
                            <>
                              <CheckCircle size={12} className="text-green-500" />
                              <span className="text-xs text-green-600">Verified</span>
                            </>
                          ) : (
                            <>
                              <CheckCircle size={12} className="text-yellow-500" />
                              <span className="text-xs text-yellow-600">Pending</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-medium">{certificate.course}</span>
                  </td>
                  <td className="py-4 px-4">
                    <code className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                      {certificate.certificateId}
                    </code>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <Calendar size={16} className="text-gray-400" />
                      <span>{certificate.issueDate}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      certificate.status === 'issued' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {certificate.status === 'issued' ? 'Issued' : 'Pending'}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <Download size={16} className="text-gray-400" />
                      <span>{certificate.downloadCount}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleDownloadCertificate(certificate.id)}
                        className="p-2 text-blue-600 hover:text-blue-800"
                        title="Download Certificate"
                      >
                        <Download size={16} />
                      </button>
                      <button
                        className="p-2 text-green-600 hover:text-green-800"
                        title="Preview Certificate"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteCertificate(certificate.id)}
                        className="p-2 text-red-600 hover:text-red-800"
                        title="Delete Record"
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
      </div>

      {/* Generate Certificate Modal */}
      {showGenerateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Generate Certificate</h3>
              <button
                onClick={() => {
                  setShowGenerateModal(false);
                  resetNewCertificate();
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Student Name *
                </label>
                <input
                  type="text"
                  value={newCertificate.studentName}
                  onChange={(e) => setNewCertificate({...newCertificate, studentName: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="Enter student name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course *
                </label>
                <select
                  value={newCertificate.course}
                  onChange={(e) => setNewCertificate({...newCertificate, course: e.target.value})}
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
                  Issue Date *
                </label>
                <input
                  type="date"
                  value={newCertificate.issueDate}
                  onChange={(e) => setNewCertificate({...newCertificate, issueDate: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Certificate Template
                </label>
                <select
                  value={newCertificate.template}
                  onChange={(e) => setNewCertificate({...newCertificate, template: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                >
                  {templates.map((template) => (
                    <option key={template.id} value={template.name}>{template.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowGenerateModal(false);
                  resetNewCertificate();
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleGenerateCertificate}
                className="px-4 py-2 bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white font-semibold rounded-lg flex items-center space-x-2"
              >
                <FileText size={16} />
                <span>Generate Certificate</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Template Modal */}
      {showTemplateModal && selectedTemplate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Edit Certificate Template</h3>
              <button
                onClick={() => {
                  setShowTemplateModal(false);
                  setSelectedTemplate(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Template Name *
                  </label>
                  <input
                    type="text"
                    value={selectedTemplate.name}
                    onChange={(e) => setSelectedTemplate({...selectedTemplate, name: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Course Association
                  </label>
                  <select
                    value={selectedTemplate.course}
                    onChange={(e) => setSelectedTemplate({...selectedTemplate, course: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  >
                    <option value="All Courses">All Courses</option>
                    {courses.map((course) => (
                      <option key={course} value={course}>{course}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Certificate Design Preview
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 bg-gradient-to-br from-primary-lighter to-primary-lighter">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-primary-dark to-primary rounded-full flex items-center justify-center">
                      <Award className="text-white" size={40} />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Certificate of Completion</h3>
                    <p className="text-gray-600 mb-6">This certifies that</p>
                    
                    <div className="h-12 bg-white rounded-lg mb-6 flex items-center justify-center">
                      <span className="text-lg font-semibold text-gray-700">[Student Name]</span>
                    </div>
                    
                    <p className="text-gray-600 mb-4">has successfully completed</p>
                    <div className="h-10 bg-white rounded-lg mb-6 flex items-center justify-center">
                      <span className="text-md font-semibold text-primary">[Course Name]</span>
                    </div>
                    
                    <div className="text-gray-600 text-sm">
                      <p>Issued on: [Date]</p>
                      <p>Certificate ID: [Certificate ID]</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Custom CSS (Optional)
                </label>
                <textarea
                  value="/* Add custom CSS for template styling */"
                  className="w-full p-3 border border-gray-300 rounded-lg font-mono text-sm"
                  rows="4"
                  disabled
                />
                <p className="text-sm text-gray-500 mt-1">Custom CSS editing available in advanced mode</p>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowTemplateModal(false);
                  setSelectedTemplate(null);
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveTemplate}
                className="px-4 py-2 bg-primary-dark hover:bg-primary-light hover:text-primary-dark text-white font-semibold rounded-lg flex items-center space-x-2"
              >
                <Save size={16} />
                <span>Save Template</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}