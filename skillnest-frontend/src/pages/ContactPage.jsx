import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { 
  Mail, 
  Send, 
  MessageCircle, 
  Globe,
  Users,
  Code,
  CheckCircle2
} from 'lucide-react';
import Footer from '../components/Footer';

import api from '../api/axios';

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      await api.post('/contact', formData);
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFDFF]">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Header */}
          <div className="max-w-3xl mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-sm font-bold mb-6">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              Contact Us
            </div>
            <h1 className="text-5xl md:text-6xl font-display font-black text-slate-900 mb-6 tracking-tight">
              We're here to <span className="text-indigo-600">help</span> you scale.
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed font-medium">
              Have a question about our courses, pricing, or enterprise solutions? Reach out and our team will get back to you within 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Info Cards */}
            <div className="lg:col-span-1 space-y-6">
              <div className="p-8 bg-white rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-indigo-100 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-black text-slate-900 mb-1">Email Support</h4>
                <p className="text-slate-500 text-sm font-medium mb-4">Our friendly team is here to help.</p>
                <a href="mailto:support@skillnest.com" className="text-indigo-600 font-bold hover:underline text-lg">support@skillnest.com</a>
              </div>



              <div className="p-8 bg-slate-900 rounded-[32px] shadow-2xl shadow-indigo-900/20 text-white group">
                <h4 className="text-xl font-black mb-6">Join our Socials</h4>
                <div className="flex gap-4">
                  {[Globe, Users, Code, Mail].map((Icon, i) => (
                    <button key={i} className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center hover:bg-indigo-600 hover:rotate-6 transition-all">
                      <Icon className="w-5 h-5" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-12 rounded-[40px] border border-slate-100 shadow-2xl shadow-slate-200/50 relative overflow-hidden">
                {submitted ? (
                  <div className="text-center py-20 animate-scale-in">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-3xl font-display font-black text-slate-900 mb-4 tracking-tight">Message Received!</h3>
                    <p className="text-lg text-slate-500 font-medium mb-10">
                      Thanks for reaching out. One of our experts will contact you shortly.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="text-indigo-600 font-bold hover:underline flex items-center gap-2 mx-auto"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-3xl font-display font-black text-slate-900 mb-8 tracking-tight">Send us a message</h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <input 
                            required
                            type="text" 
                            className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500/20 font-medium transition-all" 
                            placeholder="John Doe" 
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                          <input 
                            required
                            type="email" 
                            className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500/20 font-medium transition-all" 
                            placeholder="john@example.com" 
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
                        <select 
                          className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500/20 font-medium transition-all"
                          value={formData.subject}
                          onChange={(e) => setFormData({...formData, subject: e.target.value})}
                        >
                          <option>General Inquiry</option>
                          <option>Course Access Issue</option>
                          <option>Billing & Pricing</option>
                          <option>Business/Teams Inquiry</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <textarea 
                          required
                          rows="5"
                          className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500/20 font-medium transition-all resize-none" 
                          placeholder="Tell us how we can help..."
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                        ></textarea>
                      </div>

                      {error && (
                        <div className="p-4 bg-rose-50 border border-rose-100 text-rose-600 rounded-2xl text-sm font-bold animate-shake">
                          {error}
                        </div>
                      )}

                      <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-indigo-600/20 hover:shadow-indigo-600/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:hover:translate-y-0"
                      >
                        {loading ? (
                          <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                          <>
                            Send Message
                            <Send className="w-5 h-5" />
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>

          </div>

          {/* FAQ Link Wrap */}
          <div className="mt-20 text-center">
            <p className="text-slate-500 font-bold">
              Looking for quick answers? Check out our <Link to="/about" className="text-indigo-600 hover:underline">Help Center</Link>
            </p>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
