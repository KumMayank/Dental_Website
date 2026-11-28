import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  GraduationCap, 
  Globe2 
} from 'lucide-react';

export default function DoctorCard({ doctor }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 hover:border-primary/30 shadow-card hover:shadow-hover transition-all duration-300 flex flex-col h-full overflow-hidden group">
      {/* Doctor Image Container with Standardized Aspect Ratio */}
      <div className="relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-slate-100 shrink-0">
        <img
          src={doctor.image}
          alt={doctor.name}
          loading="lazy"
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-90" />
        
        {/* Experience Pill */}
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-primary shadow-xs flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-accent" />
          <span>{doctor.experienceYears}+ Yrs Exp</span>
        </div>

        {/* Doctor Identity overlay */}
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <span className="text-[11px] text-accent font-semibold tracking-wider uppercase block">
            {doctor.specialization}
          </span>
          <h3 className="font-heading font-bold text-base sm:text-lg text-white group-hover:text-secondary transition-colors leading-tight mt-0.5">
            {doctor.name}
          </h3>
        </div>
      </div>

      {/* Doctor Details */}
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div className="space-y-3">
          <div className="flex items-start gap-2 text-xs text-slate-600">
            <GraduationCap className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <span className="line-clamp-1">{doctor.qualification}</span>
          </div>

          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
            {doctor.bio}
          </p>

          {/* Languages spoken */}
          <div className="flex items-center gap-1.5 pt-1 text-xs text-slate-500 font-medium">
            <Globe2 className="w-3.5 h-3.5 text-primary" />
            <span>Speaks: {doctor.languages.join(", ")}</span>
          </div>

          {/* Available Clinic Days */}
          <div className="bg-secondary/60 rounded-xl p-2.5 border border-primary/10">
            <span className="text-[10px] font-semibold text-navy block mb-1 uppercase tracking-wider">
              Clinical In-Office Days:
            </span>
            <div className="flex flex-wrap gap-1">
              {doctor.availableDays.map((day, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded text-[10px] font-medium bg-white text-primary border border-primary/15"
                >
                  {day}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-3">
          <Link
            to={`/appointment?doctor=${encodeURIComponent(doctor.name)}`}
            className="btn-primary w-full h-11 text-xs font-semibold"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book with {doctor.name.split(" ")[1]}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
