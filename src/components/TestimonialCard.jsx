import React from 'react';
import { Star, CheckCircle, Quote } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 hover:border-primary/20 shadow-card hover:shadow-hover p-6 sm:p-7 flex flex-col h-full justify-between transition-all duration-300 relative group">
      {/* Decorative quote icon */}
      <div className="absolute top-5 right-5 text-secondary group-hover:text-primary/10 transition-colors pointer-events-none">
        <Quote className="w-9 h-9" />
      </div>

      <div>
        {/* Rating stars & Category badge */}
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < testimonial.rating
                    ? 'text-amber-400 fill-amber-400'
                    : 'text-slate-200'
                }`}
              />
            ))}
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-secondary text-primary border border-primary/10">
            {testimonial.treatment}
          </span>
        </div>

        {/* Comment */}
        <p className="text-slate-700 text-sm leading-relaxed italic mb-5 relative z-10">
          "{testimonial.comment}"
        </p>
      </div>

      {/* Author & Verification */}
      <div className="pt-3.5 border-t border-slate-100 flex items-center gap-3 mt-auto">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-10 h-10 rounded-full object-cover border-2 border-primary/20 shrink-0"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h4 className="font-heading font-semibold text-xs sm:text-sm text-navy truncate">
              {testimonial.name}
            </h4>
            {testimonial.verified && (
              <span title="Verified Patient" className="text-primary inline-flex shrink-0">
                <CheckCircle className="w-3.5 h-3.5 fill-primary/10" />
              </span>
            )}
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span className="truncate">{testimonial.role}</span>
            <span className="shrink-0">{testimonial.date}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
