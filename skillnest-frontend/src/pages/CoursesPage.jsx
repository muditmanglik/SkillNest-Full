import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useLocation } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import api from '../api/axios';
import { Search, SlidersHorizontal, Grid2X2, List, BookOpen, ShieldAlert } from 'lucide-react';

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchParam = params.get('search');
    if (searchParam) {
      setSearchQuery(searchParam);
    }
  }, [location.search]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data } = await api.get('/courses');
        setCourses(data);
      } catch (err) {
        setError('Failed to load courses. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses = courses.filter(course => {
    const matchesFilter = filter === 'All' || course.category === filter;
    const s = searchQuery.toLowerCase();
    const matchesSearch = 
      (course.title || '').toLowerCase().includes(s) || 
      (course.instructor || '').toLowerCase().includes(s) ||
      (course.category || '').toLowerCase().includes(s);
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFDFF]">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
               <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase tracking-widest mb-3">
                  <BookOpen className="w-4 h-4" />
                  Course Catalog
               </div>
               <h1 className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight">
                 What will you <span className="text-indigo-600">learn</span> today?
               </h1>
            </div>
            <p className="text-slate-500 font-medium max-w-md">
              Explore our library of professional-grade courses and start building your dream career.
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="bg-white p-2 rounded-[28px] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col lg:flex-row items-center gap-2 mb-12">
             {/* Search */}
             <div className="relative flex-grow w-full">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search by title, instructor, or topic..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500/20 text-slate-900 font-medium placeholder:text-slate-400 transition-all"
                />
             </div>

             {/* Categories */}
             <div className="flex items-center gap-1 p-1 bg-slate-50 rounded-2xl w-full lg:w-auto">
                {['All', 'Design', 'Development', 'Business'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`flex-1 lg:flex-none px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                      filter === cat 
                        ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200' 
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
             </div>

             {/* Filter Toggle (Desktop) */}
             <button className="hidden lg:flex items-center gap-2 px-6 py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-colors">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
             </button>
          </div>

          {/* Results Summary */}
          <div className="flex items-center justify-between mb-8 px-2">
             <p className="text-slate-500 font-bold text-sm">
                Showing <span className="text-slate-900">{filteredCourses.length}</span> courses
             </p>
             <div className="flex items-center gap-4 text-slate-400">
             </div>
          </div>

          {/* Content Area */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="bg-slate-50 rounded-3xl h-96 animate-pulse border border-slate-100"></div>
              ))}
            </div>
          ) : error ? (
            <div className="bg-rose-50 border border-rose-100 text-rose-600 p-8 rounded-[32px] text-center max-w-2xl mx-auto shadow-sm">
               <ShieldAlert className="w-12 h-12 mx-auto mb-4 opacity-50" />
               <p className="font-bold text-lg mb-2">Oops! Something went wrong</p>
               <p className="text-rose-500/80">{error}</p>
               <button onClick={() => window.location.reload()} className="mt-6 bg-rose-600 text-white px-6 py-2 rounded-xl font-bold">Try Again</button>
            </div>
          ) : filteredCourses.length === 0 ? (
            <div className="text-center py-32 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200">
              <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
                 <Search className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-display font-extrabold text-slate-900 mb-2">No courses found</h3>
              <p className="text-slate-500 font-medium">Try adjusting your filters or search query to find what you're looking for.</p>
              <button 
                onClick={() => {setFilter('All'); setSearchQuery('');}}
                className="mt-8 text-indigo-600 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
               {filteredCourses.map((course) => (
                 <CourseCard key={course._id} course={course} />
               ))}
             </div>
          )}

          {/* Pagination Placeholder */}
          {filteredCourses.length > 0 && (
            <div className="mt-20 flex justify-center items-center gap-2">
               <button className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-slate-400 flex items-center justify-center font-bold hover:border-indigo-600 hover:text-indigo-600 transition-all cursor-not-allowed">1</button>
               <button className="w-12 h-12 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center font-bold cursor-not-allowed">2</button>
               <button className="w-12 h-12 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center font-bold cursor-not-allowed">...</button>
               <button className="w-12 h-12 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center font-bold cursor-not-allowed">12</button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CoursesPage;
