import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, 
  GraduationCap, 
  Clock, 
  Globe2, 
  Calendar, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  PhoneCall 
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import DoctorCard from '../components/DoctorCard';
import { DOCTORS } from '../data/doctors';
import { CLINIC_INFO } from '../data/clinicInfo';

export default function Doctors() {
  return (
    <div className="w-full flex flex-col space-y-0">
      
      {/* Page Header */}
      <PageHeader
        badge="Multidisciplinary Dental Team"
        title="Meet Our Board-Certified Dental Specialists"
        description="Compassionate, award-winning clinicians committed to lifelong dental education, clinical artistry, and gentle patient comfort."
        breadcrumb={[{ name: "Our Doctors" }]}
      />

      {/* Main Doctors Section */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-2.5">
            <span className="section-badge">Clinical Excellence</span>
            <h2 className="font-heading font-bold section-title text-navy">
              Specialized Care Under One Roof
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              No need to visit multiple clinics for different dental issues. Our in-house specialists collaborate seamlessly to design your comprehensive treatment plan.
            </p>
          </div>

          {/* Doctor Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
            {DOCTORS.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>


      {/* Detailed Qualifications & Memberships Grid */}
      <section className="w-full py-14 sm:py-16 lg:py-20 bg-slate-50 border-y border-slate-100">
        <div className="site-container">
          <div className="max-w-3xl mb-10 sm:mb-12 space-y-2">
            <span className="section-badge-gold">Continuous Education</span>
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-navy">
              Academic Credentials & Professional Affiliations
            </h3>
            <p className="text-slate-600 text-sm sm:text-base">
              Our clinicians routinely complete more than triple the mandatory state hours of advanced continuing dental education each year.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
            {DOCTORS.map((doctor) => (
              <div key={doctor.id} className="bg-white p-6 sm:p-7 rounded-2xl sm:rounded-3xl shadow-card border border-slate-100 space-y-4 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-primary/20 shrink-0"
                    />
                    <div>
                      <h4 className="font-heading font-bold text-base text-navy">{doctor.name.split(",")[0]}</h4>
                      <span className="text-xs text-primary font-semibold">{doctor.role}</span>
                    </div>
                  </div>

                  <div className="pt-3">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                      Education & Fellowships:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {doctor.education.map((edu, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <GraduationCap className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{edu}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    Board Memberships:
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {doctor.memberships.map((mem, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{mem}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Booking Banner */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div className="bg-primary text-white rounded-2xl sm:rounded-3xl p-8 sm:p-12 lg:p-14 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 w-full">
            <div className="space-y-3 max-w-xl text-center md:text-left">
              <h3 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
                Want to Consult With a Specific Dentist?
              </h3>
              <p className="text-white/85 text-sm sm:text-base">
                You can select your preferred doctor when requesting an appointment online or by phone.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 shrink-0 w-full sm:w-auto">
              <Link to="/appointment" className="btn-gold justify-center">
                <Calendar className="w-4 h-4" />
                <span>Request Appointment</span>
              </Link>
              <a href={`tel:${CLINIC_INFO.phone}`} className="btn-outline text-white hover:text-white border-white/40 hover:border-white justify-center">
                <PhoneCall className="w-4 h-4" />
                <span>Call Our Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
