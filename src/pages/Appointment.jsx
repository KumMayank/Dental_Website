import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  ShieldCheck, 
  CreditCard, 
  PhoneCall, 
  HelpCircle, 
  FileCheck,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import AppointmentForm from '../components/AppointmentForm';
import { CLINIC_INFO } from '../data/clinicInfo';

export default function Appointment() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';
  const preselectedDoctor = searchParams.get('doctor') || '';

  const bookingSteps = [
    {
      num: "01",
      title: "Submit Appointment Request",
      desc: "Fill out the simple form choosing your preferred treatment, date, and doctor."
    },
    {
      num: "02",
      title: "Concierge Confirmation",
      desc: "Our receptionist calls or messages within 2 hours to confirm your scheduled slot."
    },
    {
      num: "03",
      title: "Enjoy Pain-Free Treatment",
      desc: "Visit our comfortable studio and experience gentle, stress-free dental care."
    }
  ];

  return (
    <div className="w-full flex flex-col space-y-0">
      
      {/* Page Header */}
      <PageHeader
        badge="Online Patient Scheduling"
        title="Schedule Your Visit at SmileCare Dental Studio"
        description="Book your routine cleaning, cosmetic smile makeover, or specialty consultation in less than 60 seconds."
        breadcrumb={[{ name: "Book Appointment" }]}
      />

      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          
          {/* 3 Step Guidance */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16 w-full">
            {bookingSteps.map((s, i) => (
              <div key={i} className="bg-white p-6 sm:p-7 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-card flex items-start gap-4 sm:gap-5 h-full">
                <span className="font-heading font-extrabold text-3xl sm:text-4xl text-primary/30 shrink-0">
                  {s.num}
                </span>
                <div>
                  <h3 className="font-heading font-bold text-base sm:text-lg text-navy">{s.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Main Form and Sidebar Info Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start w-full">
            
            {/* Appointment Form */}
            <div className="lg:col-span-8 w-full">
              <AppointmentForm 
                preselectedService={preselectedService} 
                preselectedDoctor={preselectedDoctor} 
              />
            </div>

            {/* Right Sidebar: Clinic Hours, Insurance, What to Bring */}
            <div className="lg:col-span-4 space-y-6 w-full">
              
              {/* Quick Contact & Emergency */}
              <div className="bg-secondary/50 rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-primary/15 space-y-3.5">
                <span className="text-xs font-bold uppercase tracking-wider text-primary block">
                  Prefer to Speak With Us?
                </span>
                <h4 className="font-heading font-bold text-base sm:text-lg text-navy">
                  Call Direct Patient Line
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Our front desk is available Monday through Saturday to answer questions or assist with urgent booking.
                </p>

                <div className="space-y-2 pt-1 text-sm">
                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="flex items-center gap-2 font-bold text-primary hover:underline text-base"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>{CLINIC_INFO.phone}</span>
                  </a>
                  <div className="text-xs text-red-600 font-semibold">
                    Emergency Line: {CLINIC_INFO.emergencyPhone}
                  </div>
                </div>
              </div>

              {/* Insurance & Payment Options */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-card space-y-3.5">
                <div className="flex items-center gap-2.5">
                  <CreditCard className="w-5 h-5 text-accent" />
                  <h4 className="font-heading font-bold text-base text-navy">Insurance & Financing</h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  We accept most major PPO dental insurance networks including Delta Dental, MetLife, Cigna, Guardian, and Aetna.
                </p>
                <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>0% Interest Payment Plans (CareCredit)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Direct Insurance Claim Submission</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>FSA / HSA Cards Accepted</span>
                  </div>
                </div>
              </div>

              {/* What to bring on first visit */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-card space-y-3">
                <div className="flex items-center gap-2.5">
                  <FileCheck className="w-5 h-5 text-primary" />
                  <h4 className="font-heading font-bold text-base text-navy">First Visit Checklist</h4>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Photo ID (Driver's License or Passport)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Dental insurance card / policy details</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>List of current medications or health conditions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Arrive 10 minutes prior for new patient check-in</span>
                  </li>
                </ul>
              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
