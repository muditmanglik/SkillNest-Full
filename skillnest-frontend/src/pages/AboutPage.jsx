import React from 'react';
import Navbar from '../components/Navbar';
import { 
  Users, 
  Target, 
  Award, 
  BookOpen, 
  Globe, 
  Heart,
  ShieldCheck,
  Zap,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const AboutPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFDFF]">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Hero Section */}
          <div className="text-center mb-20 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-bold mb-6">
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></span>
              Our Story
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-black text-slate-900 mb-8 tracking-tight">
              Empowering the next generation of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                Digital Leaders.
              </span>
            </h1>
            <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
              SkillNest was founded with a single mission: to provide high-quality, industry-relevant education that is accessible to everyone, anywhere in the world.
            </p>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
            <div className="p-10 bg-white rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/50 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center mb-8 shadow-lg shadow-indigo-600/20">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-3xl font-display font-black text-slate-900 mb-6">Our Vision</h3>
              <p className="text-slate-500 text-lg leading-relaxed font-medium">
                We envision a world where anyone can master any skill they desire, regardless of their background or current circumstances. We're building the infrastructure for the future of work.
              </p>
            </div>
            
            <div className="p-10 bg-slate-900 rounded-[40px] shadow-2xl shadow-indigo-900/20 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
              <div className="w-14 h-14 rounded-2xl bg-white text-indigo-600 flex items-center justify-center mb-8 shadow-lg">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-3xl font-display font-black text-white mb-6">Our Values</h3>
              <p className="text-indigo-100/70 text-lg leading-relaxed font-medium">
                Excellence, Accessibility, and Community. We believe in the power of shared knowledge and the transformative impact of continuous learning.
              </p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-32 py-12 px-8 bg-indigo-600 rounded-[48px] shadow-2xl shadow-indigo-600/30 text-white">
            {[
              { label: 'Courses', value: '250+', icon: BookOpen },
              { label: 'Students', value: '50k+', icon: Users },
              { label: 'Countries', value: '95+', icon: Globe },
              { label: 'Awards', value: '15+', icon: Award },
            ].map((stat, i) => (
              <div key={stat.label} className="text-center group">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-6 h-6" />
                </div>
                <h4 className="text-4xl font-display font-black mb-1">{stat.value}</h4>
                <p className="text-indigo-100 text-sm font-bold uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Features Grid */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-black text-slate-900 mb-4 tracking-tight">The SkillNest Advantage</h2>
            <p className="text-slate-500 font-medium">Why thousands of students choose us every day.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
            {[
              { title: 'Industry Experts', desc: 'Learn directly from seniors and leads at companies like Google, Meta, and Airbnb.', icon: Award, color: 'text-amber-500', bg: 'bg-amber-50' },
              { title: 'Hands-on Projects', desc: 'Build real-world applications that you can showcase in your professional portfolio.', icon: Zap, color: 'text-indigo-600', bg: 'bg-indigo-50' },
              { title: 'Verified Certificates', desc: 'Earn blockchain-verified certificates recognized by top global employers.', icon: ShieldCheck, color: 'text-emerald-500', bg: 'bg-emerald-50' },
            ].map((feature) => (
              <div key={feature.title} className="p-8 rounded-[32px] bg-white border border-slate-100 hover:shadow-xl transition-all group">
                <div className={`w-14 h-14 rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
                <p className="text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="bg-slate-50 rounded-[48px] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-indigo-100/50 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-purple-100/50 rounded-full blur-3xl -z-10"></div>
            
            <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-8 tracking-tight">
              Ready to start your journey?
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-12 font-medium">
              Join our community of lifelong learners and take the next step in your career today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-indigo-600/20 hover:shadow-indigo-600/40 hover:-translate-y-1 transition-all">
                Join for Free
              </Link>
              <Link to="/courses" className="px-10 py-5 bg-white text-slate-900 border-2 border-slate-200 rounded-2xl font-black text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                Browse Courses
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
