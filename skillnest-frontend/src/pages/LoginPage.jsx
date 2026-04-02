import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { Mail, Lock, LogIn, ArrowRight, ShieldCheck, Code, Globe } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Please provide both email and password');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      login(data.user, data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFDFF] selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />
      
      <main className="flex-grow flex items-center justify-center p-6 pt-32 pb-20 relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-100/50 rounded-full blur-[120px] -z-10 animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100/50 rounded-full blur-[120px] -z-10 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

        <div className="w-full max-w-xl animate-slide-up">
          <div className="bg-white p-10 md:p-14 rounded-[40px] shadow-2xl shadow-indigo-200/40 border border-slate-100 relative z-10">
            <div className="text-center mb-10">
               <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-600/20 group hover:rotate-6 transition-transform">
                  <LogIn className="w-8 h-8 text-white" />
               </div>
               <h1 className="text-3xl font-display font-black text-slate-900 mb-3 tracking-tight">Welcome Back</h1>
               <p className="text-slate-500 font-medium leading-relaxed">Enter your credentials to access your <span className="text-indigo-600 font-bold">SkillNest</span> account.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1 uppercase tracking-widest flex items-center gap-2">
                   <Mail className="w-4 h-4 text-indigo-500" />
                   Email Address
                </label>
                <div className="relative group">
                   <input
                     type="email"
                     className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-6 py-4 text-slate-900 font-medium focus:outline-none focus:border-indigo-500/20 focus:ring-4 focus:ring-indigo-500/5 transition-all placeholder:text-slate-400"
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     placeholder="name@example.com"
                     required
                   />
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                   <label className="text-sm font-bold text-slate-700 uppercase tracking-widest flex items-center gap-2">
                      <Lock className="w-4 h-4 text-indigo-500" />
                      Password
                   </label>
                   <Link to="/" className="text-xs font-bold text-indigo-600 hover:underline">Forgot?</Link>
                </div>
                <div className="relative group">
                   <input
                     type="password"
                     className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-6 py-4 text-slate-900 font-medium focus:outline-none focus:border-indigo-500/20 focus:ring-4 focus:ring-indigo-500/5 transition-all placeholder:text-slate-400"
                     value={password}
                     onChange={(e) => setPassword(e.target.value)}
                     placeholder="••••••••"
                     required
                   />
                </div>
              </div>

              {error && (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 text-sm font-bold flex items-center gap-3 animate-shake">
                   <ShieldCheck className="w-5 h-5 opacity-50" />
                   {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group w-full bg-slate-900 text-white px-6 py-4 rounded-2xl font-black text-lg shadow-xl shadow-slate-900/20 hover:shadow-slate-900/40 hover:-translate-y-1 active:translate-y-0 transition-all flex justify-center items-center gap-3"
              >
                {loading ? (
                  <div className="animate-spin border-3 border-slate-700 border-t-white rounded-full w-6 h-6"></div>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-10">
               <div className="relative mb-8">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                  <div className="relative flex justify-center text-xs font-black uppercase tracking-[0.2em] text-slate-400 bg-white px-4">Or continue with</div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-3 px-6 py-3 rounded-2xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all active:scale-95">
                     <Globe className="w-5 h-5" /> Google
                  </button>
                  <button className="flex items-center justify-center gap-3 px-6 py-3 rounded-2xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all active:scale-95">
                     <Code className="w-5 h-5" /> GitHub
                  </button>
               </div>
            </div>

            <p className="mt-12 text-center text-slate-500 font-medium">
              New to SkillNest?{' '}
              <Link to="/register" className="text-indigo-600 font-black hover:text-indigo-700 transition-colors">
                Create Account
              </Link>
            </p>
          </div>
          
          <div className="mt-8 flex justify-center items-center gap-6 text-slate-400 text-xs font-bold uppercase tracking-widest opacity-50">
             <span className="hover:text-indigo-600 cursor-pointer">Security</span>
             <span className="hover:text-indigo-600 cursor-pointer">Privacy</span>
             <span className="hover:text-indigo-600 cursor-pointer">Terms</span>
          </div>
        </div>
      </main>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake { animation: shake 0.3s ease-in-out; }
      `}} />
    </div>
  );
};

export default LoginPage;
