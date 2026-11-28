import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Award, 
  Target, 
  Eye, 
  Heart, 
  Cpu, 
  CheckCircle2, 
  Users, 
  Calendar,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { CLINIC_INFO } from '../data/clinicInfo';
import { DOCTORS } from '../data/doctors';

export default function About() {
  const technologies = [
    {
      title: "Low-Dose 3D Cone Beam CT",
      description: "Captures high-resolution 3D anatomical scans of bone, nerve pathways, and dental roots with up to 85% less radiation than standard dental CT.",
      icon: Cpu
    },
    {
      title: "Intraoral 3D Optical Scanner",
      description: "Replaces uncomfortable, messy impression trays with rapid digital laser scans, rendering photorealistic 3D tooth models in minutes.",
      icon: Sparkles
    },
    {
      title: "Biomimetic Rotary Endodontics",
      description: "Computerized nickel-titanium root canal instrumentation delivering virtually painless root treatments with precision apex accuracy.",
      icon: Target
    },
    {
      title: "Zoom LED Laser Whitening",
      description: "Medical-grade light activation technology that accelerates oxygen stain removal for 8 shades brighter teeth with minimal sensitivity.",
      icon: Award
    }
  ];

  return (
    <div className="w-full flex flex-col space-y-0">
      
      {/* Page Header */}
      <PageHeader
        badge="About SmileCare Dental Studio"
        title="Where World-Class Dental Science Meets Warm Compassion"
        description="We are committed to delivering gentle, patient-centered dentistry utilizing tomorrow's dental technology in an elegant, spa-like environment."
        breadcrumb={[{ name: "About Us" }]}
      />

      {/* 1. Clinic Introduction & Ethos */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-center w-full">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="section-badge">Our Heritage</span>
              <h2 className="font-heading font-bold section-title text-navy leading-tight">
                A Legacy of Smiles Built on Trust, Empathy, and Precision
              </h2>
              <p className="text-slate-600 body-lead leading-relaxed">
                SmileCare Dental Studio was founded in 2011 with a simple yet ambitious vision: to transform dental visits from an intimidating chore into a refreshing wellness experience. Over the last decade and a half, we have grown into one of the region's leading multi-specialty dental centers.
              </p>
              <p className="text-slate-600 body-lead leading-relaxed">
                Whether you need routine preventive maintenance, orthodontic alignment, emergency care, or a full mouth aesthetic restoration, our team approaches your care with undivided attention, active listening, and gentle clinical mastery.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-200/80">
                <div>
                  <span className="font-heading font-extrabold text-3xl sm:text-4xl text-primary block leading-none">15+</span>
                  <span className="text-xs sm:text-sm text-slate-500 font-medium mt-1 block">Years Serving Patients</span>
                </div>
                <div>
                  <span className="font-heading font-extrabold text-3xl sm:text-4xl text-primary block leading-none">18,000+</span>
                  <span className="text-xs sm:text-sm text-slate-500 font-medium mt-1 block">Smiles Restored</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5 w-full">
              <div className="space-y-4 sm:space-y-5 flex flex-col">
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-card border border-slate-100 aspect-[4/3] w-full bg-slate-100">
                  <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80"
                    alt="Doctor treating patient gently"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="rounded-2xl sm:rounded-3xl shadow-card border border-primary/10 bg-secondary/60 p-5 sm:p-7 flex flex-col justify-center flex-1 min-h-[140px]">
                  <ShieldCheck className="w-8 h-8 text-primary mb-2" />
                  <h3 className="font-heading font-bold text-navy text-sm sm:text-base">Strict CDC Infection Control</h3>
                  <p className="text-xs text-slate-500 mt-1">Hospital-grade air filtration and multi-cycle autoclave sterilization.</p>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-5 flex flex-col pt-6 sm:pt-8">
                <div className="rounded-2xl sm:rounded-3xl shadow-card border border-navy-light/60 bg-navy text-white p-5 sm:p-7 flex flex-col justify-center flex-1 min-h-[140px]">
                  <span className="text-accent text-[11px] font-bold uppercase tracking-wider">Our Promise</span>
                  <h3 className="font-heading font-bold text-base sm:text-lg text-white mt-1">100% Pain-Free Dental Care</h3>
                  <p className="text-xs text-slate-300 mt-1">Modern anesthesia and warm sedation care for every patient.</p>
                </div>
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-card border border-slate-100 aspect-[4/3] w-full bg-slate-100">
                  <img
                    src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80"
                    alt="Modern Dental Studio Reception"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 2. Mission & Vision */}
      <section className="w-full bg-secondary/35 py-14 sm:py-16 lg:py-20 border-y border-primary/10">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 w-full">
            
            {/* Mission */}
            <div className="bg-white p-7 sm:p-10 rounded-2xl sm:rounded-3xl border border-primary/15 shadow-card space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary block">Our Mission</span>
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-navy">
                  Empowering Lifelong Health Through Painless, Compassionate Dental Excellence
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  To elevate our patients' quality of life by preserving natural tooth structure, delivering anxiety-free dental visits, and providing honest, transparent guidance that respects each patient's individual goals and financial expectations.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="bg-white p-7 sm:p-10 rounded-2xl sm:rounded-3xl border border-primary/15 shadow-card space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-accent flex items-center justify-center">
                  <Eye className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-accent-dark block">Our Vision</span>
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-navy">
                  To Redefine the Global Standard of Patient Experience in Oral Healthcare
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  To be the most trusted, innovative, and human-centric dental studio in our community—where patients of all ages look forward to their visits, and where clinical science seamlessly merges with artistry and empathetic care.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 3. Dental Care Philosophy */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-2.5">
            <span className="section-badge">Our Care Philosophy</span>
            <h2 className="font-heading font-bold section-title text-navy">
              The Three Pillars of SmileCare Dentistry
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Every clinical decision we make is guided by foundational values rooted in long-term patient wellbeing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full">
            <div className="bg-white p-7 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-card hover:shadow-hover transition-all duration-300 flex flex-col h-full justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center mb-5">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-navy mb-2">1. Biomimetic Preservation</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  We preserve as much natural healthy tooth structure as possible. We use advanced adhesive technology and micro-invasive restorations that mimic natural tooth flexibility and resilience.
                </p>
              </div>
            </div>

            <div className="bg-white p-7 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-card hover:shadow-hover transition-all duration-300 flex flex-col h-full justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center mb-5">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-navy mb-2">2. Empathetic Comfort</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  We eliminate judgment and fear. Whether you haven't visited a dentist in ten years or have severe anxiety, you are welcomed with warmth, patience, and modern pain relief.
                </p>
              </div>
            </div>

            <div className="bg-white p-7 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-card hover:shadow-hover transition-all duration-300 flex flex-col h-full justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center mb-5">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-navy mb-2">3. Evidence-Based Precision</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  We continually invest in digital 3D planning, optical scanners, and biocompatible ceramics backed by peer-reviewed clinical research to produce outcomes that endure for decades.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 4. Modern Equipment and Technology */}
      <section className="w-full bg-navy text-white py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-2.5">
            <span className="section-badge-gold">Leading-Edge Facility</span>
            <h2 className="font-heading font-bold section-title text-white">
              Advanced Clinical Technology
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Precision diagnostics mean shorter appointment times, minimal discomfort, and highly predictable results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {technologies.map((tech, i) => {
              const Icon = tech.icon;
              return (
                <div key={i} className="bg-navy-light/60 p-6 sm:p-7 rounded-2xl sm:rounded-3xl border border-navy-light/80 hover:border-accent/40 transition-colors flex flex-col justify-between h-full">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-accent/20 text-accent flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading font-bold text-base sm:text-lg text-white mb-2">{tech.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{tech.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* 5. Team Introduction Showcase */}
      <section className="w-full bg-slate-50 py-14 sm:py-16 lg:py-20 border-y border-slate-100">
        <div className="site-container">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-2xl space-y-2">
              <span className="section-badge">The SmileCare Specialists</span>
              <h2 className="font-heading font-bold section-title text-navy">
                Experienced, Gentle, & Passionate
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Our multidisciplinary team of clinicians brings diverse specialties together under one welcoming roof.
              </p>
            </div>

            <Link to="/doctors" className="btn-secondary text-sm font-semibold shrink-0">
              <span>Explore All Doctor Bios</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
            {DOCTORS.slice(0, 3).map((doctor) => (
              <div key={doctor.id} className="bg-white rounded-2xl sm:rounded-3xl border border-slate-100 shadow-card p-6 sm:p-7 flex flex-col items-center text-center justify-between h-full">
                <div className="flex flex-col items-center">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-secondary mb-4 shadow-soft"
                  />
                  <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                    {doctor.specialization}
                  </span>
                  <h3 className="font-heading font-bold text-lg sm:text-xl text-navy mt-1">
                    {doctor.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 mb-3">
                    {doctor.experienceYears}+ Years Clinical Practice
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 mb-5">
                    {doctor.bio}
                  </p>
                </div>
                <Link to={`/appointment?doctor=${encodeURIComponent(doctor.name)}`} className="btn-primary w-full text-xs font-semibold">
                  <span>Book with {doctor.name.split(" ")[1]}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* 6. Why Patients Trust Us CTA */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div className="bg-gradient-to-r from-primary to-primary-dark text-white rounded-2xl sm:rounded-3xl p-8 sm:p-12 lg:p-14 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 w-full">
            <div className="space-y-3 max-w-xl text-center md:text-left">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-white/20 text-white backdrop-blur-sm inline-block">
                Schedule Your Initial Visit
              </span>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
                Ready to Experience Stress-Free Dental Care?
              </h2>
              <p className="text-white/85 text-sm sm:text-base">
                We look forward to meeting you and helping you build a healthy, radiant smile that lasts a lifetime.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 shrink-0 w-full sm:w-auto">
              <Link to="/appointment" className="btn-gold justify-center">
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>
              <Link to="/contact" className="btn-outline text-white hover:text-white border-white/40 hover:border-white justify-center">
                <span>Contact Our Desk</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
