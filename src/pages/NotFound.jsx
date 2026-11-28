import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Calendar, Phone, ArrowLeft, Search } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicInfo';

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50">
      <div className="max-w-xl w-full text-center space-y-6 bg-white p-8 sm:p-12 rounded-3xl shadow-card border border-slate-100">
        
        <div className="w-20 h-20 rounded-3xl bg-secondary text-primary mx-auto flex items-center justify-center font-heading font-extrabold text-3xl shadow-soft">
          404
        </div>

        <div className="space-y-2">
          <span className="section-badge mb-1">Page Not Found</span>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-navy">
            Oops! This Page Is Missing
          </h1>
          <p className="text-slate-600 text-sm leading-relaxed max-w-md mx-auto">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/" className="btn-primary w-full sm:w-auto px-6 py-3 text-sm">
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
          <Link to="/services" className="btn-secondary w-full sm:w-auto px-6 py-3 text-sm">
            <span>Explore Dental Services</span>
          </Link>
        </div>

        {/* Quick Links Help */}
        <div className="pt-6 border-t border-slate-100 text-xs text-slate-500 space-y-2">
          <p>Looking to schedule an appointment or have a dental emergency?</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-primary font-semibold">
            <Link to="/appointment" className="hover:underline flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> Book Online
            </Link>
            <span>•</span>
            <a href={`tel:${CLINIC_INFO.phone}`} className="hover:underline flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" /> Call Desk: {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
