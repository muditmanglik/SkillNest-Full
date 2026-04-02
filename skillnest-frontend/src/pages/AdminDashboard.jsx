import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';

const AdminDashboard = () => {
  // Dashboard state
  const [activeTab, setActiveTab] = useState('courses'); // 'courses' or 'messages'
  const [courses, setCourses] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null); // For viewing full message
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [modalError, setModalError] = useState(null);
  const [actionFeedback, setActionFeedback] = useState({ message: '', type: '' });

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    instructor: '',
    category: 'Development',
    duration: '',
    price: '',
    banner: '',
    lessons: '', // Format: Lesson Title - Duration (one per line)
    requirements: '', // Comma separated
    whatYouWillLearn: '' // Comma separated
  });

  const fetchCourses = async () => {
    try {
      const { data } = await api.get('/courses');
      setCourses(data);
    } catch (err) {
      setError('Failed to load courses.');
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async () => {
    try {
      const { data } = await api.get('/contact');
      setMessages(data);
    } catch (err) {
      console.error('Failed to load messages');
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchCourses(), fetchMessages()]);
      setLoading(false);
    };
    loadData();
  }, []);

  const openModal = (course = null) => {
    if (course) {
      setEditingId(course._id);
      setFormData({
        title: course.title,
        description: course.description,
        instructor: course.instructor,
        category: course.category,
        duration: course.duration,
        price: course.price,
        banner: course.banner || '',
        lessons: course.lessons?.map(l => `${l.title} - ${l.duration}`).join('\n') || '',
        requirements: course.requirements?.join(', ') || '',
        whatYouWillLearn: course.whatYouWillLearn?.join(', ') || ''
      });
    } else {
      setEditingId(null);
      setFormData({
        title: '',
        description: '',
        instructor: '',
        category: 'Development',
        duration: '',
        price: '',
        banner: '',
        lessons: '',
        requirements: '',
        whatYouWillLearn: ''
      });
    }
    setModalError(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const showFeedback = (message, type = 'success') => {
    setActionFeedback({ message, type });
    setTimeout(() => setActionFeedback({ message: '', type: '' }), 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setModalError(null);

    const { title, description, instructor, category, duration, price } = formData;
    if (!title || !description || !instructor || !category || !duration || price === '') {
      return setModalError('All fields are required except banner');
    }

    setSubmitLoading(true);

    const processData = {
      ...formData,
      requirements: formData.requirements.split(',').map(r => r.trim()).filter(r => r),
      whatYouWillLearn: formData.whatYouWillLearn.split(',').map(w => w.trim()).filter(w => w),
      lessons: formData.lessons.split('\n').map(line => {
        const [title, duration] = line.split('-').map(s => s.trim());
        return title && duration ? { title, duration } : null;
      }).filter(l => l)
    };

    try {
      if (editingId) {
        await api.put(`/courses/${editingId}`, processData);
        showFeedback('Course updated successfully');
      } else {
        await api.post('/courses', processData);
        showFeedback('Course added successfully');
      }
      
      await fetchCourses();
      closeModal();
    } catch (err) {
      setModalError(err.response?.data?.message || 'Failed to save course');
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await api.delete(`/courses/${id}`);
        showFeedback('Course deleted successfully');
        await fetchCourses();
      } catch (err) {
        showFeedback('Failed to delete course', 'error');
      }
    }
  };
  const handleDeleteMessage = async (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await api.delete(`/contact/${id}`);
        showFeedback('Message deleted successfully');
        await fetchMessages();
      } catch (err) {
        showFeedback('Failed to delete message', 'error');
      }
    }
  };

  const openMessageModal = (message) => {
    setSelectedMessage(message);
    setIsMessageModalOpen(true);
  };

  const closeMessageModal = () => {
    setIsMessageModalOpen(false);
    setSelectedMessage(null);
  };
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 relative">
      <Navbar />
      
      <main className="flex-grow max-w-6xl w-full mx-auto px-4 pt-32 pb-20">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-display font-black text-slate-900 mb-2 tracking-tight">Admin Console</h1>
            <p className="text-slate-500 font-medium font-inter">Manage your platform content and communications.</p>
          </div>
          
          <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
            <button 
              onClick={() => setActiveTab('courses')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'courses' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Courses
            </button>
            <button 
              onClick={() => setActiveTab('messages')}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'messages' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Messages
              {messages.length > 0 && (
                <span className="ml-2 px-1.5 py-0.5 rounded-md bg-rose-500 text-white text-[10px] items-center inline-flex">
                  {messages.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {activeTab === 'courses' ? (
          <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Course Catalog</h2>
              <p className="text-sm text-slate-500 font-medium">Add, edit, or remove courses from the platform.</p>
            </div>
            <button 
              onClick={() => openModal()}
              className="bg-indigo-600 text-white px-6 py-3 rounded-2xl hover:bg-indigo-700 transition font-black flex items-center gap-2 shadow-lg shadow-indigo-600/20 hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
              Create Course
            </button>
          </div>
        ) : (
          <div className="mb-8 bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">Visitor Inquiries</h2>
            <p className="text-sm text-slate-500 font-medium">Review and respond to messages from the contact form.</p>
          </div>
        )}

        {actionFeedback.message && (
          <div className={`mb-6 p-4 rounded-lg font-medium text-sm ${
            actionFeedback.type === 'error' ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-green-50 text-green-600 border border-green-200'
          }`}>
            {actionFeedback.message}
          </div>
        )}
        
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin border-4 border-indigo-200 border-t-indigo-600 rounded-full w-12 h-12"></div>
          </div>
        ) : error ? (
          <div className="bg-rose-50 text-rose-500 p-6 rounded-3xl border border-rose-100 font-bold">
            {error}
          </div>
        ) : activeTab === 'courses' ? (
          <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-xl shadow-slate-200/50 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50/50">
                <tr>
                  <th scope="col" className="px-8 py-5 text-left text-xs font-black text-slate-400 uppercase tracking-widest font-display">Title</th>
                  <th scope="col" className="px-8 py-5 text-left text-xs font-black text-slate-400 uppercase tracking-widest font-display">Category</th>
                  <th scope="col" className="px-8 py-5 text-left text-xs font-black text-slate-400 uppercase tracking-widest font-display">Instructor</th>
                  <th scope="col" className="px-8 py-5 text-left text-xs font-black text-slate-400 uppercase tracking-widest font-display">Duration</th>
                  <th scope="col" className="px-8 py-5 text-left text-xs font-black text-slate-400 uppercase tracking-widest font-display">Price</th>
                  <th scope="col" className="px-8 py-5 text-right text-xs font-black text-slate-400 uppercase tracking-widest font-display">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-50">
                {courses.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-8 py-16 text-center text-slate-400 font-medium">No courses available.</td>
                  </tr>
                ) : (
                  courses.map((course) => (
                    <tr key={course._id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-5 whitespace-nowrap">
                        <div className="text-sm font-bold text-slate-900 truncate max-w-xs">{course.title}</div>
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap">
                        <span className="px-3 py-1 inline-flex text-[10px] leading-4 font-black rounded-full bg-indigo-50 text-indigo-600 uppercase tracking-wider">
                          {course.category}
                        </span>
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap text-sm text-slate-500 font-medium">
                        {course.instructor}
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap text-sm text-slate-500 font-medium">
                        {course.duration}
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap text-sm font-black text-slate-900">
                        {course.price === 0 ? 'Free' : `$${course.price}`}
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap text-right text-sm font-bold space-x-4">
                        <button onClick={() => openModal(course)} className="text-indigo-600 hover:text-indigo-900 transition">Edit</button>
                        <button onClick={() => handleDelete(course._id)} className="text-rose-500 hover:text-rose-700 transition">Delete</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-xl shadow-slate-200/50 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50/50">
                <tr>
                  <th scope="col" className="px-8 py-5 text-left text-xs font-black text-slate-400 uppercase tracking-widest font-display">Sender</th>
                  <th scope="col" className="px-8 py-5 text-left text-xs font-black text-slate-400 uppercase tracking-widest font-display">Subject</th>
                  <th scope="col" className="px-8 py-5 text-left text-xs font-black text-slate-400 uppercase tracking-widest font-display">Date</th>
                  <th scope="col" className="px-8 py-5 text-right text-xs font-black text-slate-400 uppercase tracking-widest font-display">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-50">
                {messages.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-8 py-16 text-center text-slate-400 font-medium">No messages yet.</td>
                  </tr>
                ) : (
                  messages.map((msg) => (
                    <tr key={msg._id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-5 whitespace-nowrap">
                        <div className="text-sm font-bold text-slate-900">{msg.name}</div>
                        <div className="text-xs text-slate-400 font-medium">{msg.email}</div>
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap">
                        <span className="text-sm font-bold text-slate-700">{msg.subject}</span>
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap text-sm text-slate-400 font-medium">
                        {new Date(msg.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap text-right text-sm font-bold space-x-4">
                        <button onClick={() => openMessageModal(msg)} className="text-indigo-600 hover:text-indigo-900 transition">View</button>
                        <button onClick={() => handleDeleteMessage(msg._id)} className="text-rose-500 hover:text-rose-700 transition">Delete</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* Course Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-slate-900/60 backdrop-blur-sm" onClick={closeModal}></div>
            <div className="relative inline-block w-full max-w-lg p-8 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-2xl rounded-[40px] z-10 border border-slate-100">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-display font-black text-slate-900 tracking-tight">
                  {editingId ? 'Update Course' : 'Launch New Course'}
                </h3>
                <button onClick={closeModal} className="text-slate-400 hover:text-slate-900 p-2 rounded-xl hover:bg-slate-50 transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Title</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Description</label>
                  <textarea
                    required
                    rows="3"
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 text-sm font-medium text-slate-600 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  ></textarea>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Instructor</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      value={formData.instructor}
                      onChange={(e) => setFormData({...formData, instructor: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Category</label>
                    <select
                      className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                    >
                      <option value="Design">Design</option>
                      <option value="Development">Development</option>
                      <option value="Business">Business</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Duration</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      value={formData.duration}
                      onChange={(e) => setFormData({...formData, duration: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Price</label>
                    <input
                      type="number"
                      required
                      className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value === '' ? '' : Number(e.target.value)})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Course Banner URL</label>
                  <input
                    type="url"
                    placeholder="https://example.com/banner.jpg"
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                    value={formData.banner}
                    onChange={(e) => setFormData({...formData, banner: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Curriculum (Format: Title - Duration, one per line)</label>
                  <textarea
                    rows="3"
                    placeholder="Lesson 1 - 10:00&#10;Lesson 2 - 15:30"
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
                    value={formData.lessons}
                    onChange={(e) => setFormData({...formData, lessons: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Requirements (Comma separated)</label>
                    <textarea
                      rows="3"
                      placeholder="Basic JS, Figma basics"
                      className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
                      value={formData.requirements}
                      onChange={(e) => setFormData({...formData, requirements: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Learning Outcomes (Comma separated)</label>
                    <textarea
                      rows="3"
                      placeholder="Build a React App, Master CSS Grid"
                      className="w-full bg-slate-50 border-none rounded-2xl px-5 py-3.5 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
                      value={formData.whatYouWillLearn}
                      onChange={(e) => setFormData({...formData, whatYouWillLearn: e.target.value})}
                    />
                  </div>
                </div>

                {modalError && (
                  <p className="text-rose-500 text-xs font-bold mb-4 ml-1">{modalError}</p>
                )}

                <div className="pt-4 flex gap-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 px-4 py-4 rounded-2xl text-slate-500 font-black hover:bg-slate-50 transition-all"
                  >
                    Discard
                  </button>
                  <button
                    type="submit"
                    disabled={submitLoading}
                    className="flex-[2] bg-indigo-600 text-white px-4 py-4 rounded-2xl font-black shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 hover:shadow-indigo-600/40 transition-all flex justify-center items-center"
                  >
                    {submitLoading ? (
                      <div className="animate-spin border-4 border-indigo-200 border-t-white rounded-full w-6 h-6"></div>
                    ) : (
                      editingId ? 'Save Edits' : 'Submit Course'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Message View Modal */}
      {isMessageModalOpen && selectedMessage && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
            <div className="fixed inset-0 transition-opacity bg-slate-900/60 backdrop-blur-sm" onClick={closeMessageModal}></div>
            <div className="relative inline-block w-full max-w-2xl p-8 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-2xl rounded-[40px] z-10 border border-slate-100">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-2xl font-display font-black text-slate-900 tracking-tight mb-2">Message Details</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Received on {new Date(selectedMessage.createdAt).toLocaleString()}</p>
                </div>
                <button onClick={closeMessageModal} className="text-slate-400 hover:text-slate-900 p-2 rounded-xl hover:bg-slate-50 transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>

              <div className="space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">From</label>
                    <p className="text-lg font-bold text-slate-900 mb-0.5">{selectedMessage.name}</p>
                    <p className="text-sm font-medium text-indigo-600 underline cursor-pointer">{selectedMessage.email}</p>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Subject</label>
                    <p className="text-lg font-bold text-slate-900">{selectedMessage.subject}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Message Content</label>
                  <div className="bg-slate-50 p-8 rounded-3xl text-slate-600 font-medium leading-relaxed">
                    {selectedMessage.message}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={closeMessageModal}
                    className="flex-1 bg-white border border-slate-200 px-4 py-4 rounded-2xl font-black text-slate-700 hover:bg-slate-50 transition-all"
                  >
                    Close
                  </button>
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                    className="flex-[2] bg-indigo-600 text-white px-4 py-4 rounded-2xl font-black text-center shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all"
                  >
                    Reply via Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
