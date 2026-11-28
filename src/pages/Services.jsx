import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Calendar, 
  PhoneCall, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ServiceCard from '../components/ServiceCard';
import { SERVICES, SERVICE_CATEGORIES } from '../data/services';
import { CLINIC_INFO } from '../data/clinicInfo';

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredServices = selectedCategory === "All"
    ? SERVICES
    : SERVICES.filter(s => s.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="w-full flex flex-col space-y-0">
      
      {/* Page Header */}
      <PageHeader
        badge="World-Class Dental Procedures"
        title="Comprehensive Dental Services & Treatments"
        description="From routine preventative check-ups and sparkle teeth cleanings to full mouth dental implants and Hollywood porcelain veneers."
        breadcrumb={[{ name: "Services" }]}
      />

      {/* Main Content Area */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-primary text-white shadow-soft scale-105'
                      : 'bg-slate-100 hover:bg-secondary text-slate-700 hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Count Indicator */}
          <div className="text-center mb-10">
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Showing <strong className="text-navy">{filteredServices.length}</strong> {selectedCategory === "All" ? "total" : selectedCategory} dental services
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>


      {/* Emergency Dental Callout Box */}
      <section className="w-full py-12 sm:py-14 bg-red-50/70 border-y border-red-100">
        <div className="site-container">
          <div className="bg-white border border-red-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 w-full">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                  Same-Day Emergency Dental Support
                </span>
                <h3 className="font-heading font-bold text-xl sm:text-2xl lg:text-3xl text-navy mt-1">
                  Suffering From Severe Tooth Pain or Dental Trauma?
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
                  We prioritize urgent dental conditions daily. Don't suffer in silence—call our priority hotline now for fast relief.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 shrink-0 w-full md:w-auto">
              <a
                href={`tel:${CLINIC_INFO.emergencyPhone}`}
                className="btn-primary bg-red-600 hover:bg-red-700 text-white justify-center"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call Emergency Line</span>
              </a>
              <Link
                to="/services/emergency-dental-care"
                className="btn-outline border-red-200 text-red-700 hover:bg-red-50 justify-center"
              >
                <span>Emergency Protocols</span>
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* Consultation Booking CTA Banner */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div className="bg-navy text-white rounded-2xl sm:rounded-3xl p-8 sm:p-12 lg:p-14 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 border border-navy-light/40 w-full">
            <div className="space-y-3 max-w-2xl text-center lg:text-left">
              <span className="section-badge-gold">Personalized Treatment Plans</span>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
                Not Sure Which Treatment Is Right for You?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Schedule a comprehensive examination. Our dentists perform high-definition 3D scans and recommend conservative, tailored options.
              </p>
            </div>

            <Link to="/appointment" className="btn-gold text-navy shrink-0 justify-center">
              <Calendar className="w-4 h-4" />
              <span>Book Your Consultation</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
