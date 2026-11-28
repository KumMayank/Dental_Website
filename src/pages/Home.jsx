import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Users, 
  Cpu, 
  Heart, 
  CheckCircle2, 
  Star, 
  Clock, 
  PhoneCall, 
  MapPin, 
  ChevronRight,
  Smile,
  Award
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { DOCTORS } from '../data/doctors';
import { TESTIMONIALS } from '../data/testimonials';
import { FAQS } from '../data/faq';
import { CLINIC_INFO } from '../data/clinicInfo';
import ServiceCard from '../components/ServiceCard';
import DoctorCard from '../components/DoctorCard';
import TestimonialCard from '../components/TestimonialCard';
import FaqAccordion from '../components/FaqAccordion';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

export default function Home() {
  return (
    <div className="w-full flex flex-col space-y-0">
      
      {/* 1. HERO SECTION - Balanced 50/50 Desktop Composition */}
      <section className="relative w-full bg-gradient-to-b from-secondary/40 via-white to-white py-12 lg:py-16 xl:py-20 min-h-[600px] lg:min-h-[660px] xl:min-h-[700px] flex items-center overflow-hidden">
        {/* Soft background ambient glow */}
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

        <div className="site-container relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center w-full">
            
            {/* Left Column: 50% Text Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left flex flex-col justify-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-white shadow-soft text-primary border border-primary/15 mb-3.5">
                  <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                  <span>Premier Dental Studio & Aesthetic Clinic</span>
                </div>

                <h1 className="font-heading font-extrabold hero-title text-navy tracking-tight">
                  Your Perfect Smile <br />
                  <span className="text-primary relative inline-block mt-1">
                    Starts Here.
                    <svg className="absolute -bottom-2 sm:-bottom-2.5 left-0 w-full text-accent" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 9.5C60 2 140 2 198 9.5" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                    </svg>
                  </span>
                </h1>
              </div>

              <p className="text-slate-600 body-lead max-w-xl mx-auto lg:mx-0 font-normal">
                Experience gentle, stress-free dental care tailored to your unique smile. SmileCare Dental Studio combines biomimetic dentistry, 3D digital technology, and soothing spa comfort.
              </p>

              {/* CTAs */}
              <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                <Link to="/appointment" className="btn-primary w-full sm:w-auto">
                  <Calendar className="w-4 h-4" />
                  <span>Book an Appointment</span>
                </Link>

                <Link to="/services" className="btn-secondary w-full sm:w-auto">
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* 4 Trust Indicators */}
              <div className="pt-6 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary shrink-0 shadow-xs">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold text-navy">Experienced</h2>
                    <p className="text-[11px] text-slate-500">Board Dentists</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary shrink-0 shadow-xs">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold text-navy">Modern Tech</h2>
                    <p className="text-[11px] text-slate-500">3D Low-Dose CT</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary shrink-0 shadow-xs">
                    <Heart className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold text-navy">Patient Focus</h2>
                    <p className="text-[11px] text-slate-500">Zero Judgement</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-primary shrink-0 shadow-xs">
                    <Smile className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold text-navy">Comfortable</h2>
                    <p className="text-[11px] text-slate-500">Pain-Free Protocol</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: 50% Image with Aspect Ratio 4/3 */}
            <div className="lg:col-span-6 relative w-full">
              <div className="relative mx-auto w-full">
                
                {/* Hero Clinic Image with Aspect Ratio 4/3 - No Distortion */}
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] w-full bg-slate-100">
                  <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80"
                    alt="SmileCare Modern Dental Operatory and Caring Dentist"
                    className="w-full h-full object-cover object-center"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-white bg-navy/60 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/10">
                    <div className="text-accent text-[11px] font-bold uppercase tracking-wider mb-1">
                      Dr. Elena Vance & Leadership Team
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-white/95 leading-snug">
                      "We treat people, not just teeth. Experience gentle dentistry that puts you completely at ease."
                    </p>
                  </div>
                </div>

                {/* Floating Rating Badge */}
                <div className="absolute -top-4 -left-4 sm:-top-5 sm:-left-6 bg-white/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl shadow-card border border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-accent flex items-center justify-center">
                    <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1 font-heading font-bold text-navy text-sm sm:text-base">
                      <span>4.9 / 5.0</span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-medium">Over 1,200+ Reviews</span>
                  </div>
                </div>

                {/* Floating Emergency / Open Badge */}
                <div className="absolute -bottom-4 -right-4 sm:-bottom-5 sm:-right-6 bg-white/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl shadow-card border border-slate-100 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-secondary text-primary flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-navy">Same-Day Priority</div>
                    <span className="text-[11px] text-primary font-semibold">Emergency Dental Care</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 2. ABOUT / WELCOME SECTION - Balanced 2-Column Grid & Compact Heights */}
      <section className="w-full bg-secondary/35 py-14 sm:py-16 lg:py-20 border-y border-primary/10">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center w-full">
            
            {/* Left Column: Heading, Description, Bullets, CTA */}
            <div className="lg:col-span-6 space-y-5">
              <span className="section-badge">Welcome to SmileCare</span>
              <h2 className="font-heading font-bold section-title text-navy leading-tight">
                Dental Care Reimagined for Your Supreme Comfort
              </h2>
              <p className="text-slate-600 body-lead leading-relaxed">
                Founded with a mission to eliminate dental anxiety, SmileCare Dental Studio unites compassionate dental specialists with hospital-grade clinical precision. From routine cleanings to comprehensive full-mouth restorations, we treat every patient like family.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-navy font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>Ultra-Low Radiation 3D X-Rays</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-navy font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>0% Interest Payment Plans</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-navy font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>Sedation & Anxiety Protocols</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-navy font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>Private Treatment Suites</span>
                </div>
              </div>

              <div className="pt-3">
                <Link to="/about" className="btn-primary text-sm font-semibold">
                  <span>Learn About Our Philosophy</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: 2x2 Statistics Grid with Equal Heights */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5 w-full">
              {CLINIC_INFO.stats.map((stat, i) => (
                <div 
                  key={i} 
                  className="bg-white p-6 sm:p-7 rounded-2xl shadow-card border border-slate-100 flex flex-col items-center justify-center text-center h-full min-h-[130px] sm:min-h-[145px] transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-primary leading-tight">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-navy mt-1.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>


      {/* 3. OUR DENTAL SERVICES PREVIEW */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="section-badge">Comprehensive Dental Care</span>
            <h2 className="font-heading font-bold section-title text-navy">
              Our Dental Services & Treatments
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              From preventive hygiene and smile-enhancing cosmetic treatments to advanced surgical implants and gentle pediatric care.
            </p>
          </div>

          {/* 6 Featured Services on Homepage */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-10 w-full">
            {SERVICES.slice(0, 6).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/services" className="btn-secondary px-8 font-semibold">
              <span>View All 12 Dental Treatments</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>


      {/* 4. WHY CHOOSE US? */}
      <section className="w-full bg-slate-50 py-14 sm:py-16 lg:py-20 border-y border-slate-100">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center w-full">
            
            <div className="lg:col-span-6 space-y-5">
              <span className="section-badge-gold">Why Patients Trust SmileCare</span>
              <h2 className="font-heading font-bold section-title text-navy leading-tight">
                Setting the Highest Standard in Modern Dentistry
              </h2>
              <p className="text-slate-600 body-lead leading-relaxed">
                We believe you shouldn't have to dread the dental chair. Our clinic is purposely designed from the ground up to offer warm, peaceful clinical visits supported by state-of-the-art diagnostic instruments.
              </p>

              <div className="space-y-3.5 pt-1">
                <div className="flex items-start gap-3.5 p-4 sm:p-4.5 rounded-2xl bg-white shadow-xs border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm sm:text-base text-navy">100% Pain-Free Dental Protocols</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Computer-controlled anesthesia delivery, topical numbing agents, and comforting sedation options ensure your treatment is completely comfortable.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 sm:p-4.5 rounded-2xl bg-white shadow-xs border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm sm:text-base text-navy">Certified Multi-Specialist Team</h3>
                    <p className="text-xs text-slate-500 mt-0.5">No need to travel between different clinics. Our in-house team includes board-certified cosmetic dentists, periodontists, orthodontists, and oral surgeons.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 sm:p-4.5 rounded-2xl bg-white shadow-xs border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm sm:text-base text-navy">Transparent Pricing & No Hidden Fees</h3>
                    <p className="text-xs text-slate-500 mt-0.5">We present detailed, transparent treatment estimates prior to beginning any procedure, and work directly with your dental insurance to maximize benefits.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative w-full">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] w-full">
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80"
                  alt="Doctor reviewing digital 3D scans with happy patient"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl shadow-card border border-slate-100">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-base shrink-0">
                      ✓
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-sm text-navy">Hospital-Grade Sterilization</h4>
                      <p className="text-xs text-slate-500">Exceeding strict CDC & OSHA clinical hygiene benchmarks.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 5. MEET OUR EXPERT DENTISTS */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl space-y-2">
              <span className="section-badge">Clinical Leadership</span>
              <h2 className="font-heading font-bold section-title text-navy">
                Meet Our Expert Dentists
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Our clinicians combine decades of academic research with gentle chairside bedside manner.
              </p>
            </div>

            <Link to="/doctors" className="btn-secondary text-sm font-semibold shrink-0">
              <span>View All Doctors & Credentials</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
            {DOCTORS.slice(0, 3).map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>


      {/* 6. BEFORE & AFTER SMILE GALLERY */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
            <span className="section-badge-gold">Real Transformations</span>
            <h2 className="font-heading font-bold section-title text-navy">
              Before & After Smile Transformation
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              See how our tailored cosmetic veneers, orthodontic aligners, and whitening protocols restore radiant smiles. Slide to compare!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full">
            <div className="lg:col-span-8">
              <BeforeAfterSlider
                title="Full Arch Porcelain Veneer Restoration"
                beforeLabel="Before Treatment"
                afterLabel="After SmileCare Transformation"
                beforeImage="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80"
                afterImage="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80"
              />
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="bg-secondary/40 p-6 sm:p-7 rounded-2xl sm:rounded-3xl border border-primary/10 space-y-3.5">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">Case Study Highlights</span>
                <h3 className="font-heading font-bold text-xl text-navy">Aesthetic Harmony & Symmetry</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Patient presented with persistent enamel fluorosis, irregular tooth edges, and color discoloration. Using digital smile design, we placed 8 custom E.max porcelain veneers.
                </p>
                
                <div className="space-y-2 pt-1 text-xs sm:text-sm text-navy font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Duration: 2 Comfortable Visits</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Minimal Enamel Reduction</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Master Ceramist Custom Shading</span>
                  </div>
                </div>

                <div className="pt-3">
                  <Link to="/gallery" className="btn-primary w-full text-xs sm:text-sm justify-center">
                    <span>Explore Full Clinic Gallery</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 7. PATIENT TESTIMONIALS */}
      <section className="w-full bg-secondary/20 py-14 sm:py-16 lg:py-20 border-y border-primary/10">
        <div className="site-container">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl space-y-2">
              <span className="section-badge">Patient Stories</span>
              <h2 className="font-heading font-bold section-title text-navy">
                What Our Happy Patients Say
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Discover firsthand experiences from patients who entrusted their smiles to our caring specialists.
              </p>
            </div>

            <Link to="/testimonials" className="btn-secondary text-sm font-semibold shrink-0">
              <span>Read All Patient Reviews</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
            {TESTIMONIALS.slice(0, 3).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>


      {/* 8. APPOINTMENT BOOKING CTA BANNER */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div className="relative rounded-2xl sm:rounded-3xl bg-navy text-white overflow-hidden p-8 sm:p-12 lg:p-14 shadow-2xl border border-navy-light/40">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#087F8C_1px,transparent_1px)] [background-size:16px_16px]" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
              <div className="lg:col-span-8 space-y-4">
                <span className="section-badge-gold">Ready for a Brighter Smile?</span>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
                  Book Your Dental Consultation Today
                </h2>
                <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
                  We make scheduling effortless. Request an appointment online in under 60 seconds, or contact our front desk for immediate personal assistance.
                </p>
                
                <div className="flex flex-wrap items-center gap-5 pt-2 text-xs sm:text-sm text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                    <span>Same-Day Availability</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                    <span>Free Aligner Consult</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                    <span>Major Insurance Accepted</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3.5">
                <Link to="/appointment" className="btn-gold justify-center">
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment Online</span>
                </Link>

                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="btn-outline text-white hover:text-white border-white/20 hover:border-white/50 hover:bg-white/10 justify-center text-sm font-semibold"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call {CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
            <span className="section-badge">Got Questions?</span>
            <h2 className="font-heading font-bold section-title text-navy">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Common answers about our dental services, insurance coverage, sedation, and first visits.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>


      {/* 10. CLINIC LOCATION AND CONTACT */}
      <section className="w-full bg-slate-50 py-14 sm:py-16 lg:py-20 border-t border-slate-200">
        <div className="site-container">
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 w-full">
              
              {/* Contact Details */}
              <div className="lg:col-span-5 p-6 sm:p-10 space-y-5">
                <span className="section-badge">Find Our Studio</span>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-navy">
                  Visit SmileCare Dental Studio
                </h2>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Conveniently located in the Medical Plaza complex with validated underground patient parking and elevator accessibility.
                </p>

                <div className="space-y-4 pt-1 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy text-xs uppercase">Studio Address</h3>
                      <p className="text-slate-700 text-xs sm:text-sm font-medium">{CLINIC_INFO.address.street}</p>
                      <p className="text-slate-500 text-xs">{CLINIC_INFO.address.building}, {CLINIC_INFO.address.city}, {CLINIC_INFO.address.state} {CLINIC_INFO.address.zip}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0">
                      <PhoneCall className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy text-xs uppercase">Direct Desk & Appointments</h3>
                      <a href={`tel:${CLINIC_INFO.phone}`} className="text-primary font-bold hover:underline text-sm sm:text-base">
                        {CLINIC_INFO.phone}
                      </a>
                      <p className="text-slate-500 text-xs">24/7 Emergency Line: {CLINIC_INFO.emergencyPhone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy text-xs uppercase">Operating Hours</h3>
                      <p className="text-slate-700 text-xs">Mon – Thu: 8:00 AM – 7:00 PM</p>
                      <p className="text-slate-700 text-xs">Friday: 8:00 AM – 6:00 PM</p>
                      <p className="text-slate-700 text-xs">Saturday: 9:00 AM – 4:00 PM</p>
                      <p className="text-slate-500 text-xs">Sunday: On-Call Emergencies</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link to="/contact" className="btn-primary text-xs h-10 px-4">
                    <span>Full Contact Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={`https://wa.me/${CLINIC_INFO.whatsappNumber.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary text-xs h-10 px-4"
                  >
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Google Map Mockup / Embed representation */}
              <div className="lg:col-span-7 bg-slate-100 min-h-[380px] lg:min-h-[460px] relative">
                <iframe
                  title="SmileCare Dental Studio Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1647891234567!5m2!1sen!2s"
                  className="w-full h-full min-h-[380px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md p-3 rounded-xl shadow-md border border-slate-200 text-xs max-w-xs pointer-events-none">
                  <div className="font-bold text-navy">SmileCare Dental Studio</div>
                  <div className="text-slate-500 text-[11px]">742 Evergreen Terrace, Medical Plaza Suite 300</div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
