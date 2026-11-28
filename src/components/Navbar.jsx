import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { 
  Phone, 
  Clock, 
  MapPin, 
  Menu, 
  X, 
  Calendar, 
  ChevronRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicInfo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Our Doctors', path: '/doctors' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Announcement Bar - Aligned to Global 1440px Container */}
      <div className="bg-navy text-white text-xs py-2 border-b border-navy-light/40 hidden md:block w-full">
        <div className="site-container flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-accent" />
              <span>Mon - Fri: 8:00 AM - 7:00 PM | Sat: 9:00 AM - 4:00 PM</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-accent" />
              <span>742 Evergreen Terrace, Medical Plaza Suite 300</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-secondary/90 flex items-center gap-1.5 font-medium whitespace-nowrap">
              <Sparkles className="w-3 h-3 text-accent" /> Welcoming New Patients
            </span>
            <span className="text-navy-light">|</span>
            <a 
              href={`tel:${CLINIC_INFO.emergencyPhone}`} 
              className="text-red-300 hover:text-white transition-colors font-semibold flex items-center gap-1 whitespace-nowrap"
            >
              Emergency 24/7: {CLINIC_INFO.emergencyPhone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar - Aligned to Global 1440px Container */}
      <div className={`w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3' 
          : 'bg-white py-3.5 shadow-sm'
      }`}>
        <div className="site-container">
          <div className="flex items-center justify-between w-full">
            
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-soft group-hover:scale-105 transition-transform duration-200">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C8 2 5 5 5 9c0 4 2 8 3.5 12 1 2.5 2 3 3.5 3s2.5-.5 3.5-3C17 17 19 13 19 9c0-4-3-7-7-7z" fill="#E8F7F5" stroke="#087F8C"/>
                  <path d="M12 6v6" stroke="#087F8C" />
                  <path d="M9 9h6" stroke="#087F8C" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl text-navy tracking-tight group-hover:text-primary transition-colors leading-none">
                  SmileCare
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-primary font-sans mt-0.5">
                  Dental Studio
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links - No Wrapping */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-150 ${
                      isActive
                        ? 'text-primary bg-secondary/80 font-bold shadow-xs'
                        : 'text-navy hover:text-primary hover:bg-slate-50'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Right CTAs */}
            <div className="hidden lg:flex items-center gap-4 shrink-0">
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="flex items-center gap-2.5 text-navy hover:text-primary transition-colors pr-2"
                title="Call SmileCare Dental Studio"
              >
                <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase leading-none">Direct Line</span>
                  <span className="text-xs font-bold text-navy mt-0.5">{CLINIC_INFO.phoneDisplay}</span>
                </div>
              </a>

              <Link
                to="/appointment"
                className="btn-primary h-11 px-5 text-sm font-semibold shadow-soft hover:shadow-hover"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                to="/appointment"
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-primary text-white flex items-center gap-1.5 shadow-xs"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book</span>
              </Link>

              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-xl text-navy hover:text-primary hover:bg-slate-100 transition-colors focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] bg-white border-b border-slate-200 shadow-xl max-h-[calc(100vh-60px)] overflow-y-auto animate-fadeIn">
          <div className="site-container py-4 space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-secondary text-primary font-bold'
                      : 'text-navy hover:bg-slate-50 hover:text-primary'
                  }`
                }
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </NavLink>
            ))}

            <div className="pt-4 mt-3 border-t border-slate-100 space-y-3">
              <Link
                to="/appointment"
                className="btn-primary w-full text-center justify-center font-bold"
              >
                <Calendar className="w-4 h-4" />
                <span>Book an Appointment</span>
              </Link>

              <div className="bg-slate-50 p-4 rounded-xl space-y-2 text-xs">
                <a 
                  href={`tel:${CLINIC_INFO.phone}`} 
                  className="flex items-center gap-2 text-navy font-semibold hover:text-primary"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  <span>Call Us: {CLINIC_INFO.phone}</span>
                </a>
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="w-4 h-4 text-accent" />
                  <span>Mon-Sat: 8:00 AM - 7:00 PM</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>742 Evergreen Terrace, Springfield</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
