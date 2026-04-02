import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const CourseDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [enrollLoading, setEnrollLoading] = useState(false);
  const [enrollError, setEnrollError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const { data } = await api.get(`/courses/${id}`);
        setCourse(data);
      } catch (err) {
        setError('Course not found');
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  const handleEnroll = async () => {
    if (!user) {
      return navigate('/login');
    }

    setEnrollLoading(true);
    setEnrollError(null);

    try {
      await api.post('/enroll', { courseId: course._id });
      // Update local user state representation manually to avoid refetching
      const updatedUser = { ...user, enrolledCourses: [...(user.enrolledCourses || []), course._id] };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      // Hacky reload to get auth context to update without full refresh
      window.location.reload();
    } catch (err) {
      setEnrollError(err.response?.data?.message || 'Enrollment failed');
      setEnrollLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex-grow flex justify-center items-center">
          <div className="animate-spin border-4 border-indigo-200 border-t-indigo-600 rounded-full w-12 h-12"></div>
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex-grow flex justify-center items-center p-4">
          <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm text-center">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Error</h2>
            <p className="text-gray-500 mb-4">{error}</p>
            <button onClick={() => navigate('/courses')} className="text-indigo-600 hover:underline">
              Back to Courses
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isEnrolled = user?.enrolledCourses?.includes(course._id) ?? false;

  return (
    <div className="flex flex-col min-h-screen bg-[#fafafa]">
      <Navbar />
      
      <main className="flex-grow max-w-6xl mx-auto w-full px-4 pt-32 pb-16 md:pt-40 md:pb-20 animate-fade-in">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-grow lg:w-2/3">
            <div className="bg-white rounded-[40px] border border-gray-100 overflow-hidden shadow-xl shadow-gray-200/50 mb-8">
              <div className="relative h-[400px]">
                <img 
                  src={course.banner} 
                  alt={course.title} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent flex flex-col justify-end p-10">
                   <div className="mb-4">
                    <span className="text-xs font-black px-4 py-2 rounded-full bg-indigo-600 text-white uppercase tracking-widest shadow-lg">
                      {course.category}
                    </span>
                  </div>
                  <h1 className="font-display text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">{course.title}</h1>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex border-b border-gray-100 px-10 pt-6">
                {['overview', 'curriculum'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 px-6 text-sm font-black uppercase tracking-widest transition-all border-b-4 ${
                      activeTab === tab ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-10">
                {activeTab === 'overview' ? (
                  <div className="space-y-12">
                     <section>
                        <h3 className="text-2xl font-display font-black text-slate-900 mb-6">Course Description</h3>
                        <p className="text-lg text-slate-600 leading-relaxed font-medium whitespace-pre-line">
                          {course.description}
                        </p>
                     </section>

                     {course.whatYouWillLearn?.length > 0 && (
                       <section className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                          <h3 className="text-xl font-display font-extrabold text-slate-900 mb-6 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">✨</div>
                            What you'll learn
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {course.whatYouWillLearn.map((item, i) => (
                              <div key={i} className="flex gap-3 items-start">
                                <div className="mt-1 text-indigo-600 font-bold">✓</div>
                                <p className="text-slate-600 font-medium">{item}</p>
                              </div>
                            ))}
                          </div>
                       </section>
                     )}

                     {course.requirements?.length > 0 && (
                       <section>
                          <h3 className="text-xl font-display font-extrabold text-slate-900 mb-6">Requirements</h3>
                          <ul className="list-disc list-inside space-y-3 text-slate-600 font-medium ml-2">
                             {course.requirements.map((req, i) => (
                               <li key={i}>{req}</li>
                             ))}
                          </ul>
                       </section>
                     )}
                  </div>
                ) : (
                  <div className="space-y-6">
                    <h3 className="text-2xl font-display font-black text-slate-900 mb-8">Course Content</h3>
                    {course.lessons && course.lessons.length > 0 ? (
                      <div className="space-y-4">
                        {course.lessons.map((lesson, i) => (
                          <div key={i} className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition-all group">
                             <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400 font-black text-xs group-hover:text-indigo-600 group-hover:bg-indigo-50 transition-colors">
                                   {String(i + 1).padStart(2, '0')}
                                </div>
                                <h4 className="font-bold text-slate-800">{lesson.title}</h4>
                             </div>
                             <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{lesson.duration}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-slate-400 font-bold italic">Curriculum details coming soon...</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar / Enrollment */}
          <div className="lg:w-1/3">
             <div className="sticky top-32 bg-white rounded-[40px] border border-gray-100 p-8 shadow-2xl shadow-indigo-100 flex flex-col items-center text-center">
                <div className="text-5xl font-display font-black text-slate-900 mb-8 tracking-tighter">
                  {course.price === 0 ? 'FREE' : `$${course.price}`}
                </div>

                <div className="w-full space-y-4 mb-10">
                   <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 text-sm font-bold">
                      <span className="text-slate-500">Instructor</span>
                      <span className="text-slate-900">{course.instructor}</span>
                   </div>
                   <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 text-sm font-bold">
                      <span className="text-slate-500">Duration</span>
                      <span className="text-slate-900">{course.duration}</span>
                   </div>
                   <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 text-sm font-bold">
                      <span className="text-slate-500">Level</span>
                      <span className="text-slate-900">Advanced</span>
                   </div>
                </div>

                {isEnrolled ? (
                  <button disabled className="w-full py-5 rounded-2xl bg-emerald-500 text-white font-black text-lg shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-3">
                    Already Enrolled! ✨
                  </button>
                ) : (
                  <button
                    onClick={handleEnroll}
                    disabled={enrollLoading}
                    className="w-full py-5 rounded-2xl bg-indigo-600 text-white font-black text-lg shadow-xl shadow-indigo-600/30 hover:bg-indigo-700 hover:-translate-y-1 transition-all active:translate-y-0"
                  >
                    {enrollLoading ? (
                      <div className="animate-spin border-4 border-indigo-200 border-t-white rounded-full w-6 h-6 mx-auto"></div>
                    ) : (
                      user ? 'Enroll to Get Started' : 'Login to Enroll'
                    )}
                  </button>
                )}
                
                <p className="mt-6 text-xs font-black text-slate-400 uppercase tracking-widest">Lifetime access guaranteed</p>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CourseDetailPage;
