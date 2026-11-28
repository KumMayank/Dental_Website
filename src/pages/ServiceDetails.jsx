import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  DollarSign, 
  RefreshCw, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  PhoneCall,
  Sparkles,
  HelpCircle,
  Stethoscope
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import AppointmentForm from '../components/AppointmentForm';
import FaqAccordion from '../components/FaqAccordion';
import { SERVICES } from '../data/services';
import { CLINIC_INFO } from '../data/clinicInfo';

export default function ServiceDetails() {
  const { slug } = useParams();

  const service = SERVICES.find(
    (s) => s.slug === slug || s.id === slug
  );

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  // Related services (exclude current)
  const relatedServices = SERVICES
    .filter((s) => s.id !== service.id && s.category === service.category)
    .slice(0, 3);

  // If no same category, pick any other 3
  const fallbackRelated = relatedServices.length > 0 
    ? relatedServices 
    : SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

  const procedureSteps = [
    {
      step: "01",
      title: "Comprehensive Clinical Assessment",
      description: "We review your medical history, perform digital low-dose 3D diagnostics, and discuss your personal aesthetic and functional goals."
    },
    {
      step: "02",
      title: "Customized Treatment Design",
      description: "Our dental specialists map out a biomimetic plan, explaining every step, timeline, and transparent cost beforehand."
    },
    {
      step: "03",
      title: "Comfortable, Painless Execution",
      description: "Using gentle anesthesia and modern equipment, our team completes your treatment in a soothing, stress-free setting."
    },
    {
      step: "04",
      title: "Post-Care Guidance & Longevity Support",
      description: "You receive tailored aftercare guidelines and ongoing check-ins to ensure lasting comfort and optimum healing."
    }
  ];

  return (
    <div className="w-full flex flex-col space-y-0">
      
      {/* Header */}
      <PageHeader
        badge={service.category}
        title={service.title}
        description={service.shortDescription}
        breadcrumb={[
          { name: "Services", link: "/services" },
          { name: service.title }
        ]}
        bgImage={service.bannerImage || service.image}
      />

      {/* Main Service Content Grid */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start w-full">
            
            {/* Left Column: Details, Steps, Benefits, FAQs */}
            <div className="lg:col-span-7 space-y-10 sm:space-y-12">
              
              {/* Overview Card */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-card space-y-6">
                <span className="section-badge">Treatment Overview</span>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-navy">
                  About {service.title} at SmileCare
                </h2>
                
                <div className="rounded-2xl overflow-hidden aspect-video bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {service.fullDescription}
                </p>

                {/* Quick specs ribbon */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 border-t border-slate-100">
                  <div className="bg-secondary/40 p-4 sm:p-5 rounded-2xl">
                    <div className="flex items-center gap-1.5 text-xs text-primary font-bold uppercase mb-1">
                      <Clock className="w-4 h-4 text-accent" /> Duration
                    </div>
                    <span className="text-sm font-semibold text-navy">{service.duration}</span>
                  </div>

                  <div className="bg-secondary/40 p-4 sm:p-5 rounded-2xl">
                    <div className="flex items-center gap-1.5 text-xs text-primary font-bold uppercase mb-1">
                      <DollarSign className="w-4 h-4 text-accent" /> Estimated Cost
                    </div>
                    <span className="text-sm font-semibold text-navy">{service.estimatedCost}</span>
                  </div>

                  <div className="bg-secondary/40 p-4 sm:p-5 rounded-2xl">
                    <div className="flex items-center gap-1.5 text-xs text-primary font-bold uppercase mb-1">
                      <RefreshCw className="w-4 h-4 text-accent" /> Frequency
                    </div>
                    <span className="text-sm font-semibold text-navy">{service.recommendedFrequency}</span>
                  </div>
                </div>
              </div>

              {/* Clinical Benefits Checklist */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-card space-y-6">
                <span className="section-badge-gold">Key Advantages</span>
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-navy">
                  Why Choose This Treatment
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-100">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-navy font-medium leading-snug">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Treatment Step-by-Step Walkthrough */}
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <span className="section-badge">Step-by-Step Experience</span>
                  <h3 className="font-heading font-bold text-2xl text-navy">
                    What to Expect During Your Visit
                  </h3>
                </div>

                <div className="space-y-3.5">
                  {procedureSteps.map((stepItem, i) => (
                    <div key={i} className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-100 shadow-xs flex items-start gap-4 sm:gap-5">
                      <span className="font-heading font-extrabold text-2xl sm:text-3xl text-primary/40 shrink-0">
                        {stepItem.step}
                      </span>
                      <div>
                        <h4 className="font-heading font-bold text-base sm:text-lg text-navy">{stepItem.title}</h4>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{stepItem.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Procedure FAQs */}
              {service.faqs && service.faqs.length > 0 && (
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <span className="section-badge">Procedure Inquiries</span>
                    <h3 className="font-heading font-bold text-2xl text-navy">
                      Common Questions About {service.title}
                    </h3>
                  </div>
                  <FaqAccordion items={service.faqs} />
                </div>
              )}

            </div>

            {/* Right Column: Embedded Appointment Booking Form & Concierge */}
            <div className="lg:col-span-5 space-y-6 sticky top-28">
              {/* Embedded Request Form */}
              <AppointmentForm preselectedService={service.title} />

              {/* Quick Contact Assistance */}
              <div className="bg-secondary/60 p-6 sm:p-7 rounded-2xl sm:rounded-3xl border border-primary/15 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center shadow-soft">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-base text-navy">Have Quick Questions?</h4>
                    <p className="text-xs text-slate-500">Speak directly with our clinical coordinator</p>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2.5">
                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="btn-primary w-full text-xs font-semibold justify-center"
                  >
                    <span>Call {CLINIC_INFO.phone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${CLINIC_INFO.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello, I would like to know more about ${service.title}.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary w-full text-xs font-semibold justify-center"
                  >
                    <span>WhatsApp Inquiries</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Related Services Section */}
      <section className="w-full py-14 sm:py-16 lg:py-20 bg-slate-50 border-t border-slate-100">
        <div className="site-container">
          <div className="flex items-center justify-between mb-8 sm:mb-10">
            <div>
              <span className="section-badge">Complementary Treatments</span>
              <h3 className="font-heading font-bold text-xl sm:text-2xl lg:text-3xl text-navy">
                Other Dental Services You May Consider
              </h3>
            </div>
            <Link to="/services" className="text-primary hover:underline text-xs sm:text-sm font-semibold flex items-center gap-1 shrink-0">
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full">
            {fallbackRelated.map((rel) => (
              <div key={rel.id} className="bg-white rounded-2xl sm:rounded-3xl border border-slate-100 shadow-card p-6 flex flex-col justify-between h-full">
                <div>
                  <div className="rounded-xl sm:rounded-2xl overflow-hidden aspect-[16/10] mb-4 bg-slate-100">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">{rel.category}</span>
                  <h4 className="font-heading font-bold text-base sm:text-lg text-navy mt-1">{rel.title}</h4>
                  <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed">{rel.shortDescription}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">{rel.duration}</span>
                  <Link to={`/services/${rel.slug}`} className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
