import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Play, 
  Star, 
  Users, 
  BookOpen, 
  ShieldCheck, 
  Layout, 
  Zap, 
  Award,
  Globe,
  Trophy,
  Rocket,
  Search
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const LandingPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFDFF] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 pb-24 md:pt-32 md:pb-40 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-40">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-200/50 blur-[120px] rounded-full animate-pulse-slow"></div>
          <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-purple-200/50 blur-[120px] rounded-full animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col items-start text-left animate-slide-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-semibold mb-8 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
              </span>
              New: Master AI Design 2024
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-8 text-slate-900">
              Master the skills of the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600">
                Future, Today.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-500 max-w-xl mb-12 leading-relaxed font-normal">
              Join 50,000+ ambitious learners. SkillNest provides professional-grade courses from top-tier industry experts to help you level up your career.
            </p>

            <div className="flex flex-wrap gap-5">
              <Link to="/courses" className="group bg-indigo-600 text-white px-8 py-4 rounded-2xl shadow-xl shadow-indigo-600/20 hover:shadow-indigo-600/40 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 font-bold text-lg flex items-center justify-center gap-2">
                Explore Courses
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Social Proof Mini */}
            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />)}
                  <span className="ml-1 text-slate-900 font-bold">4.9/5</span>
                </div>
                <p className="text-sm text-slate-500">from 2,500+ student reviews</p>
              </div>
            </div>
          </div>

          {/* Hero Visual Mockup */}
          <div className="relative animate-fade-in transition-all duration-1000 delay-300 hidden lg:block">
             {/* Decorative Circles */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-100/30 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-100/30 rounded-full blur-3xl -z-10"></div>
            
            {/* Main Mockup Card */}
            <div className="relative bg-white p-4 rounded-[32px] shadow-2xl shadow-indigo-200/50 border border-slate-100 ring-1 ring-slate-900/5 overflow-hidden">
              <div className="aspect-[4/3] rounded-2xl bg-slate-50 overflow-hidden relative border border-slate-100 group">
                {/* Simulated Video Player */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-md shadow-lg flex items-center justify-center text-indigo-600 cursor-pointer hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 fill-current ml-1" />
                  </div>
                </div>
                
                {/* Floating UI elements */}
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/80 backdrop-blur-xl border border-white/50 rounded-2xl shadow-lg animate-slide-up">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">Now Playing</span>
                    <span className="text-[10px] text-slate-500">12:45 / 45:00</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">Advanced Component Patterns in React 19</h4>
                  <div className="mt-3 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-indigo-600 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Achievement Card */}
            <div className="absolute -right-12 top-1/2 -translate-y-1/2 p-6 bg-white rounded-2xl shadow-xl border border-slate-100 animate-bounce-slow flex items-center gap-4 max-w-[200px]">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Achievement</p>
                <p className="text-sm font-extrabold text-slate-900 leading-tight">Fast Learner 2024</p>
              </div>
            </div>

            {/* Floating Instructor Card */}
            <div className="absolute -left-12 bottom-12 p-5 bg-indigo-600 text-white rounded-2xl shadow-xl shadow-indigo-600/30 flex items-center gap-4 animate-float">
               <div className="w-10 h-10 rounded-full border-2 border-indigo-400 overflow-hidden">
                  <img src="https://i.pravatar.cc/100?img=32" alt="Instructor" />
               </div>
               <div>
                  <p className="text-xs text-indigo-100 font-medium">Top Instructor</p>
                  <p className="text-sm font-bold">Sarah Drasner</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- LOGO SECTION --- */}
      <section id="teams" className="py-12 border-y border-slate-100 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mb-10">Trusted by teams at</p>
          <div className="flex flex-wrap justify-center gap-10 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all">
            {['Meta', 'Google', 'Spotify', 'Amazon', 'Netflix', 'Airbnb'].map(brand => (
              <span key={brand} className="text-2xl font-black text-slate-800 tracking-tighter">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Courses Created', value: '250+', icon: BookOpen },
              { label: 'Active Learners', value: '50k+', icon: Users },
              { label: 'Expert Mentors', value: '120+', icon: Award },
              { label: 'Countries Reached', value: '95+', icon: Globe },
            ].map((stat, i) => (
              <div key={i} className="text-center p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-6">
                  <stat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-4xl font-extrabold text-slate-900 mb-2 font-display">{stat.value}</h3>
                <p className="text-slate-500 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FEATURES GRID (BENTO) --- */}
      <section id="about" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Abstract Background pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-indigo-400 font-bold uppercase tracking-widest text-sm mb-4">Why SkillNest</h2>
            <h3 className="text-4xl md:text-5xl font-display font-extrabold mb-6">Everything you need to <br/> scale your career.</h3>
            <p className="text-slate-400 text-lg">We've built the most comprehensive platform for modern professionals. No fluff, just high-impact learning.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
            {/* Large Feature */}
            <div className="md:col-span-2 md:row-span-2 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[32px] p-10 flex flex-col justify-end group cursor-pointer overflow-hidden relative shadow-2xl shadow-indigo-900/20">
               <div className="absolute top-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
               <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-8">
                  <Layout className="w-8 h-8 text-white" />
               </div>
               <h4 className="text-3xl font-display font-extrabold mb-4">World-Class Interface</h4>
               <p className="text-indigo-100 text-lg max-w-md leading-relaxed">Our learning experience is distraction-free, beautifully designed, and optimized for maximum retention and focus.</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-800 border border-slate-700 rounded-[32px] p-8 hover:bg-slate-700 transition-colors cursor-pointer group">
               <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-6 h-6" />
               </div>
               <h4 className="text-xl font-bold mb-3">Verified Certifications</h4>
               <p className="text-slate-400 text-sm leading-relaxed">Earn industry-recognized certificates that you can share on LinkedIn and with employers.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-800 border border-slate-700 rounded-[32px] p-8 hover:bg-slate-700 transition-colors cursor-pointer group">
               <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6" />
               </div>
               <h4 className="text-xl font-bold mb-3">Community First</h4>
               <p className="text-slate-400 text-sm leading-relaxed">Join a network of fellow students and mentors. Never learn alone again.</p>
            </div>

            {/* Feature 4 (Horizontal) */}
            <div id="sprints" className="md:col-span-3 bg-indigo-100 text-indigo-900 rounded-[32px] p-10 flex flex-col md:flex-row items-center gap-10 hover:shadow-xl transition-all cursor-pointer border border-white/20">
               <div className="w-24 h-24 rounded-3xl bg-white flex items-center justify-center shrink-0 shadow-lg">
                  <Zap className="w-12 h-12 text-indigo-600" />
               </div>
               <div>
                  <h4 className="text-2xl font-display font-extrabold mb-3">Bite-Sized Practical Learning</h4>
                  <p className="text-indigo-800/70 text-lg leading-relaxed">Our "Skill Sprints" allow you to master specific technical topics in under 2 hours with hands-on projects and real-world scenarios.</p>
               </div>
               <button className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shrink-0 hover:bg-indigo-700 transition-colors">Learn More</button>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
           <div className="w-20 h-20 bg-indigo-600 text-white rounded-[28px] shadow-2xl shadow-indigo-600/30 flex items-center justify-center mx-auto mb-10 transform -rotate-12 animate-float">
              <Rocket className="w-10 h-10" />
           </div>
           <h2 className="text-4xl md:text-6xl font-display font-extrabold mb-8 tracking-tight">
             Ready to accelerate <br/> your <span className="italic font-normal">entire</span> career?
           </h2>
           <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 font-medium">
             Start learning today with our free tier or get unlimited access to all courses with our Pro Plan. No credit card required to start.
           </p>
           <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/register" className="w-full sm:w-auto bg-slate-900 text-white px-10 py-5 rounded-2xl font-extrabold text-xl shadow-2xl shadow-slate-900/20 hover:shadow-slate-900/40 hover:-translate-y-1 transition-all">
                Create Free Account
              </Link>
              <Link to="/courses" className="w-full sm:w-auto bg-white text-slate-900 border-2 border-slate-200 px-10 py-5 rounded-2xl font-extrabold text-xl hover:bg-slate-50 hover:border-slate-300 transition-all">
                Browse Curriculum
              </Link>
           </div>
           
           <div className="mt-16 flex justify-center items-center gap-8 opacity-40">
              <div className="flex items-center gap-2"><ShieldCheck className="w-5 h-5" /> <span className="text-sm font-bold">Secure SSL</span></div>
              <div className="flex items-center gap-2"><Star className="w-5 h-5" /> <span className="text-sm font-bold">Top Rated 2024</span></div>
           </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 mb-6">Get in Touch</h2>
          <p className="text-lg text-slate-500 mb-10">Have questions? We're here to help you on your learning journey.</p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a href="mailto:support@skillnest.com" className="w-full md:w-auto px-10 py-5 rounded-2xl bg-indigo-50 text-indigo-700 font-bold border border-indigo-100 hover:bg-indigo-100 transition-all text-center">
              support@skillnest.com
            </a>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <Footer />

      {/* Custom Styles for animations */}

      {/* Custom Styles for animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(-50%) translateY(-10px); }
          50% { transform: translateY(-50%) translateY(10px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow { animation: bounce-slow 5s ease-in-out infinite; }
        .animate-float { animation: float 6s ease-in-out infinite; }
      `}} />
    </div>
  );
};

export default LandingPage;
