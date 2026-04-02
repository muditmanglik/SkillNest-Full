import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Menu, 
  X, 
  BookOpen, 
  LayoutDashboard, 
  LogOut, 
  ChevronRight,
  ShieldAlert,
  Search,
  User as UserIcon
} from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navSearch, setNavSearch] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter' && navSearch.trim()) {
      navigate(`/courses?search=${encodeURIComponent(navSearch.trim())}`);
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'py-3 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm' 
        : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-700 flex items-center justify-center mr-3 shadow-lg group-hover:rotate-6 transition-transform">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="font-display font-black text-2xl text-slate-900 tracking-tight">SkillNest</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            <div className="flex items-center bg-slate-100 rounded-full px-4 py-1.5 mr-6 border border-slate-200/50">
               <Search className="w-4 h-4 text-slate-400 mr-2" />
               <input 
                 type="text" 
                 value={navSearch}
                 onChange={(e) => setNavSearch(e.target.value)}
                 onKeyDown={handleSearchSubmit}
                 placeholder="Search courses..." 
                 className="bg-transparent text-sm font-medium focus:outline-none text-slate-700 w-32 focus:w-48 transition-all placeholder:text-slate-400"
               />
            </div>

            <Link 
              to="/courses" 
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                location.pathname === '/courses' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
              }`}
            >
              Browse
            </Link>
            {!isAdmin() && (
              <>
                <Link 
                  to="/about" 
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    location.pathname === '/about' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  About
                </Link>
                <Link 
                  to="/contact" 
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    location.pathname === '/contact' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  Contact
                </Link>
              </>
            )}
            
            {!user ? (
              <div className="flex items-center gap-3 ml-2">
                <Link to="/login" className="text-slate-600 hover:text-indigo-600 px-4 py-2 text-sm font-bold transition-all">
                  Sign In
                </Link>
                <Link to="/register" className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 active:translate-y-0.5 transition-all text-sm font-bold">
                  Get Started
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2 ml-4 pl-4 border-l border-slate-200">
                <Link 
                  to="/dashboard" 
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    location.pathname === '/dashboard' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                
                {isAdmin() && (
                  <Link 
                    to="/admin" 
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                      location.pathname.startsWith('/admin') ? 'text-rose-600 bg-rose-50' : 'text-slate-600 hover:text-rose-600 hover:bg-slate-50'
                    }`}
                  >
                    <ShieldAlert className="w-4 h-4" />
                    Admin
                  </Link>
                )}

                <div className="relative group ml-2">
                   <button className="w-10 h-10 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold overflow-hidden">
                      {user.avatar ? <img src={user.avatar} alt="avatar" /> : <UserIcon className="w-5 h-5" />}
                   </button>
                   
                   {/* Dropdown menu */}
                   <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300 p-2 overflow-hidden">
                      <div className="p-3 border-b border-slate-50 mb-2">
                         <p className="text-sm font-black text-slate-900 truncate">{user.name}</p>
                         <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{user.role}</p>
                      </div>
                      <button 
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-bold text-rose-500 hover:bg-rose-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                   </div>
                </div>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden gap-4">
             <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                <Search className="w-4 h-4" />
             </div>
             <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 top-[65px] z-40 bg-white md:hidden transition-all duration-500 ease-in-out ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
      }`}>
        <div className="p-6 flex flex-col gap-4">
          <Link to="/courses" className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 text-slate-900 font-bold">
            Browse Courses <ChevronRight className="w-5 h-5 text-indigo-600" />
          </Link>
          {!isAdmin() && (
            <>
              <Link to="/about" className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 text-slate-900 font-bold">
                About Us <ChevronRight className="w-5 h-5 text-indigo-600" />
              </Link>
              <Link to="/contact" className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 text-slate-900 font-bold">
                Contact Support <ChevronRight className="w-5 h-5 text-indigo-600" />
              </Link>
            </>
          )}
          
          {user && (
            <Link to="/dashboard" className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 text-slate-900 font-bold">
              My Dashboard <ChevronRight className="w-5 h-5 text-indigo-600" />
            </Link>
          )}

          <div className="mt-auto flex flex-col gap-3">
            {!user ? (
              <>
                <Link to="/login" className="w-full py-4 text-center text-slate-900 font-bold border-2 border-slate-100 rounded-2xl">
                  Sign In
                </Link>
                <Link to="/register" className="w-full py-4 text-center bg-indigo-600 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/20">
                  Get Started Free
                </Link>
              </>
            ) : (
              <button 
                onClick={logout}
                className="w-full py-4 text-center bg-rose-50 text-rose-500 font-bold rounded-2xl flex items-center justify-center gap-2"
              >
                <LogOut className="w-5 h-5" /> Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
