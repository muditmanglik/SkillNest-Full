import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, User, ArrowRight, Star } from 'lucide-react';

const CourseCard = ({ course }) => {
  return (
    <Link to={`/courses/${course._id}`} className="group block h-full">
      <div className="relative bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-indigo-200/50 transition-all duration-500 transform hover:-translate-y-2 h-full flex flex-col">
        
        {/* Image Container */}
        <div className="relative overflow-hidden h-52">
          <img 
            src={course.banner} 
            alt={course.title} 
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
            onError={(e) => {
              e.target.src = course.thumbnail || `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60`;
            }}
          />
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
             <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-indigo-600 text-xs font-bold shadow-sm border border-indigo-100/20">
              {course.category}
            </span>
          </div>

          {/* Price Badge */}
          <div className="absolute bottom-4 right-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
             <span className="px-3 py-2 rounded-xl bg-indigo-600 text-white text-sm font-black shadow-lg">
              {course.price === 0 ? 'FREE' : `$${course.price}`}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-center gap-2 mb-3 text-amber-500">
             <div className="flex">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
             </div>
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">(4.8)</span>
          </div>

          <h3 className="text-xl font-display font-extrabold text-slate-900 mb-3 line-clamp-2 group-hover:text-indigo-600 transition-colors leading-snug">
            {course.title}
          </h3>
          
          <p className="text-sm text-slate-500 font-medium line-clamp-2 mb-4 group-hover:text-slate-600 transition-colors">
            {course.description}
          </p>
          
          <div className="flex items-center gap-2 text-slate-500 mb-6 group-hover:text-slate-700 transition-colors">
            <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
               <User className="w-3 h-3" />
            </div>
            <p className="text-sm font-medium">
              {course.instructor}
            </p>
          </div>
          
          <div className="mt-auto pt-5 border-t border-slate-50 flex items-center justify-between">
            <div className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest">
              <Clock className="w-4 h-4 mr-1.5 text-indigo-500" />
              {course.duration}
            </div>
            <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
               <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
