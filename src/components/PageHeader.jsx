import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ 
  badge, 
  title, 
  description, 
  breadcrumb = [],
  bgImage = "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80" 
}) {
  return (
    <div className="relative bg-navy text-white py-14 sm:py-16 lg:py-20 overflow-hidden border-b border-navy-light/30 w-full">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImage}
          alt={title}
          className="w-full h-full object-cover object-center opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-primary/40" />
      </div>

      <div className="relative z-10 site-container">
        {/* Breadcrumb */}
        {breadcrumb.length > 0 && (
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-3.5">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link>
            {breadcrumb.map((item, index) => (
              <React.Fragment key={index}>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                {item.link ? (
                  <Link to={item.link} className="hover:text-accent transition-colors">
                    {item.name}
                  </Link>
                ) : (
                  <span className="text-secondary font-medium">{item.name}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {badge && (
          <span className="section-badge-gold mb-3">
            {badge}
          </span>
        )}

        <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white max-w-3xl mb-3.5">
          {title}
        </h1>

        {description && (
          <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
