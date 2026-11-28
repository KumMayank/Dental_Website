import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Award, 
  Heart, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicInfo';
import { SERVICES } from '../data/services';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-slate-300 pt-16 pb-8 border-t border-navy-light/40 w-full">
      <div className="site-container">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12 w-full">
          
          {/* Column 1: Brand & Overview */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3 group inline-flex">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-soft">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C8 2 5 5 5 9c0 4 2 8 3.5 12 1 2.5 2 3 3.5 3s2.5-.5 3.5-3C17 17 19 13 19 9c0-4-3-7-7-7z" fill="#E8F7F5" stroke="#087F8C"/>
                  <path d="M12 6v6" stroke="#087F8C" />
                  <path d="M9 9h6" stroke="#087F8C" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl text-white tracking-tight leading-none">
                  SmileCare
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-accent font-sans mt-0.5">
                  Dental Studio
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              SmileCare Dental Studio provides world-class cosmetic, restorative, and general oral healthcare. We combine modern technology, warm compassion, and master craftsmanship.
            </p>

            <div className="pt-2 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                <span>ADA Accredited & CDC Compliant Studio</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Award className="w-4 h-4 text-accent shrink-0" />
                <span>Over 18,000+ Verified Patient Smiles</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-white text-base mb-4 flex items-center gap-2">
              <span>Quick Navigation</span>
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-primary" /> Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-primary" /> About Our Practice
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-primary" /> Treatments & Services
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="hover:text-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-primary" /> Meet Our Doctors
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-primary" /> Clinic & Smile Gallery
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="hover:text-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-primary" /> Patient Reviews
                </Link>
              </li>
              <li>
                <Link to="/appointment" className="hover:text-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-primary" /> Request an Appointment
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-primary" /> Clinic Location & Hours
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Featured Treatments */}
          <div>
            <h3 className="font-heading font-semibold text-white text-base mb-4 flex items-center gap-2">
              <span>Popular Treatments</span>
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.slice(0, 7).map((srv) => (
                <li key={srv.id}>
                  <Link 
                    to={`/services/${srv.slug}`} 
                    className="hover:text-accent transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary group-hover:bg-accent transition-colors" />
                    <span>{srv.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-white text-base mb-4">
              Get in Touch
            </h3>

            <div className="space-y-3 text-sm">
              <a 
                href={`tel:${CLINIC_INFO.phone}`} 
                className="flex items-start gap-3 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">Call Desk</div>
                  <div className="font-semibold text-white">{CLINIC_INFO.phone}</div>
                </div>
              </a>

              <a 
                href={`mailto:${CLINIC_INFO.email}`} 
                className="flex items-start gap-3 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">Email Inquiries</div>
                  <div className="text-white break-all">{CLINIC_INFO.email}</div>
                </div>
              </a>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">Studio Location</div>
                  <div className="text-white">
                    {CLINIC_INFO.address.street}, {CLINIC_INFO.address.city}, {CLINIC_INFO.address.state} {CLINIC_INFO.address.zip}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">Regular Operating Hours</div>
                  <div className="text-white text-xs">Mon - Thu: 8am - 7pm</div>
                  <div className="text-white text-xs">Fri: 8am - 6pm | Sat: 9am - 4pm</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Disclaimer */}
        <div className="pt-8 mt-8 border-t border-navy-light/40 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} SmileCare Dental Studio. All rights reserved. Professional Dental Clinic Portfolio Demonstration.
          </p>

          <div className="flex items-center gap-6">
            <span className="text-slate-400">
              Tagline: <span className="text-accent font-medium">Your Smile, Our Priority.</span>
            </span>
            <span className="hidden sm:inline text-navy-light">|</span>
            <Link to="/appointment" className="text-accent hover:underline font-medium">
              Book Consultation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
