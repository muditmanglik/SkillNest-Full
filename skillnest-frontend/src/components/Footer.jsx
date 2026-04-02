import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-16">
          <div className="col-span-2">
            <Link to="/" className="flex items-center group mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mr-3 shadow-lg group-hover:rotate-6 transition-transform">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="font-display font-black text-2xl text-slate-900 tracking-tight">SkillNest</span>
            </Link>
            <p className="text-slate-500 max-w-xs mb-8 font-medium leading-relaxed">
              The world's leading platform for learning modern technical and creative skills.
            </p>
            <div className="flex gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-100 transition-all cursor-pointer shadow-sm">
                  <Globe className="w-5 h-5" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 mb-6">Platform</h5>
            <ul className="space-y-4 text-slate-500 font-medium">
              <li><Link to="/courses" className="hover:text-indigo-600 transition-colors">Browse Courses</Link></li>
              <li><Link to="/register" className="hover:text-indigo-600 transition-colors">Pricing Plans</Link></li>
              <li><a href="/#teams" className="hover:text-indigo-600 transition-colors">For Teams</a></li>
              <li><a href="/#sprints" className="hover:text-indigo-600 transition-colors">Skill Sprints</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 mb-6">Company</h5>
            <ul className="space-y-4 text-slate-500 font-medium">
              <li><Link to="/about" className="hover:text-indigo-600 transition-colors">About Us</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Careers</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Instructors</Link></li>
              <li><Link to="/contact" className="hover:text-indigo-600 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 mb-6">Resources</h5>
            <ul className="space-y-4 text-slate-500 font-medium">
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Blog</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Help Center</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Community</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">API</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-slate-900 mb-6">Legal</h5>
            <ul className="space-y-4 text-slate-500 font-medium">
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Terms of Service</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-sm font-bold tracking-wider">
            &copy; {new Date().getFullYear()} SKILLNEST INC. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-slate-400 text-xs font-bold uppercase tracking-widest">
            <span className="hover:text-indigo-600 cursor-pointer">Status: Operational</span>
            <span className="hover:text-indigo-600 cursor-pointer">Privacy First</span>
            <span className="hover:text-indigo-600 cursor-pointer">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
