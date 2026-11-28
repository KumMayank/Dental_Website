import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  FileText, 
  CheckCircle2, 
  AlertCircle,
  Sparkles,
  Stethoscope
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { DOCTORS } from '../data/doctors';

export default function AppointmentForm({ preselectedService = '', preselectedDoctor = '' }) {
  const [formData, setFormData] = useState({
    patientName: '',
    email: '',
    phone: '',
    service: preselectedService || '',
    doctor: preselectedDoctor || '',
    date: '',
    time: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [confirmedData, setConfirmedData] = useState(null);

  // Simple validation
  const validate = () => {
    const errs = {};
    if (!formData.patientName.trim()) {
      errs.patientName = 'Patient full name is required';
    } else if (formData.patientName.trim().length < 3) {
      errs.patientName = 'Please enter a valid name (minimum 3 characters)';
    }

    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email address';
    }

    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required';
    } else if (!/^[\d\s\+\-\(\)]{7,18}$/.test(formData.phone.trim())) {
      errs.phone = 'Please enter a valid phone number';
    }

    if (!formData.service) {
      errs.service = 'Please choose a dental service';
    }

    if (!formData.date) {
      errs.date = 'Please pick a preferred date';
    } else {
      const selected = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        errs.date = 'Appointment date cannot be in the past';
      }
    }

    if (!formData.time) {
      errs.time = 'Please select a preferred time slot';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API request and local storage state persistence
    setTimeout(() => {
      const appointmentRecord = {
        ...formData,
        id: `SCD-${Math.floor(100000 + Math.random() * 900000)}`,
        submittedAt: new Date().toISOString()
      };

      // Save to localStorage for demo persistence
      try {
        const existing = JSON.parse(localStorage.getItem('smilecare_appointments') || '[]');
        localStorage.setItem('smilecare_appointments', JSON.stringify([appointmentRecord, ...existing]));
      } catch (err) {
        console.warn('LocalStorage unavailable');
      }

      setConfirmedData(appointmentRecord);
      setIsSubmitting(false);
      setSubmissionSuccess(true);
    }, 900);
  };

  const handleReset = () => {
    setFormData({
      patientName: '',
      email: '',
      phone: '',
      service: '',
      doctor: '',
      date: '',
      time: '',
      message: ''
    });
    setErrors({});
    setSubmissionSuccess(false);
    setConfirmedData(null);
  };

  const timeSlots = [
    "09:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "01:00 PM - 02:00 PM",
    "02:00 PM - 03:00 PM",
    "03:00 PM - 04:00 PM",
    "04:00 PM - 05:00 PM",
    "05:00 PM - 06:00 PM"
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl p-6 sm:p-10">
      {submissionSuccess && confirmedData ? (
        <div className="text-center py-8 animate-fadeIn">
          <div className="w-16 h-16 rounded-full bg-secondary text-primary mx-auto flex items-center justify-center mb-5 border-2 border-primary/20 shadow-soft">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          
          <span className="section-badge mb-2">Request Received</span>
          <h3 className="font-heading font-bold text-2xl sm:text-3xl text-navy mb-3">
            Appointment Request Submitted!
          </h3>
          
          <p className="text-slate-600 max-w-lg mx-auto text-sm leading-relaxed mb-6">
            Thank you, <strong className="text-navy">{confirmedData.patientName}</strong>. Your appointment request has been logged under reference <span className="font-mono font-bold text-primary">{confirmedData.id}</span>.
          </p>

          {/* Appointment Summary Box */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 max-w-lg mx-auto text-left mb-8 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 pb-2 border-b border-slate-200">
              Request Details (Demo Review)
            </div>
            
            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
              <div>
                <span className="text-slate-500 block">Service:</span>
                <span className="font-semibold text-navy">{confirmedData.service}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Preferred Doctor:</span>
                <span className="font-semibold text-navy">{confirmedData.doctor || 'Next Available Specialist'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Date:</span>
                <span className="font-semibold text-navy">{confirmedData.date}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Time Slot:</span>
                <span className="font-semibold text-navy">{confirmedData.time}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Phone:</span>
                <span className="font-semibold text-navy">{confirmedData.phone}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Email:</span>
                <span className="font-semibold text-navy break-all">{confirmedData.email}</span>
              </div>
            </div>

            {confirmedData.message && (
              <div className="pt-2 border-t border-slate-200 text-xs">
                <span className="text-slate-500 block">Notes:</span>
                <p className="text-slate-700 italic">"{confirmedData.message}"</p>
              </div>
            )}
          </div>

          <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl p-3.5 max-w-lg mx-auto mb-6 flex items-start gap-2 text-left">
            <AlertCircle className="w-4 h-4 text-accent-dark shrink-0 mt-0.5" />
            <span>
              <strong>Portfolio Note:</strong> This is an interactive demo representation. Our concierge will contact you by phone or email within 2 business hours to confirm your reservation.
            </span>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="btn-primary"
          >
            <Sparkles className="w-4 h-4" />
            <span>Book Another Appointment</span>
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="border-b border-slate-100 pb-4 mb-6">
            <span className="section-badge">Fast & Easy</span>
            <h3 className="font-heading font-bold text-2xl text-navy">
              Request Your Dental Consultation
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Select your service, choose your preferred doctor and date, and we'll handle the rest.
            </p>
          </div>

          {/* Row 1: Patient Name & Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-2">
                Patient Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                    errors.patientName 
                      ? 'border-red-400 focus:ring-red-200 bg-red-50/20' 
                      : 'border-slate-200 focus:border-primary focus:ring-primary/20'
                  }`}
                />
              </div>
              {errors.patientName && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.patientName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-2">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. (555) 234-5678"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                    errors.phone 
                      ? 'border-red-400 focus:ring-red-200 bg-red-50/20' 
                      : 'border-slate-200 focus:border-primary focus:ring-primary/20'
                  }`}
                />
              </div>
              {errors.phone && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                </p>
              )}
            </div>
          </div>

          {/* Row 2: Email & Service */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                    errors.email 
                      ? 'border-red-400 focus:ring-red-200 bg-red-50/20' 
                      : 'border-slate-200 focus:border-primary focus:ring-primary/20'
                  }`}
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-2">
                Select Dental Treatment <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-navy bg-white focus:outline-none focus:ring-2 transition-all appearance-none cursor-pointer ${
                    errors.service 
                      ? 'border-red-400 focus:ring-red-200 bg-red-50/20' 
                      : 'border-slate-200 focus:border-primary focus:ring-primary/20'
                  }`}
                >
                  <option value="">-- Choose a Service --</option>
                  {SERVICES.map((srv) => (
                    <option key={srv.id} value={srv.title}>
                      {srv.title} ({srv.category})
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                  ▼
                </div>
              </div>
              {errors.service && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.service}
                </p>
              )}
            </div>
          </div>

          {/* Row 3: Preferred Doctor */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-2">
                Preferred Doctor (Optional)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Stethoscope className="w-4 h-4" />
                </div>
                <select
                  name="doctor"
                  value={formData.doctor}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm text-navy bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer"
                >
                  <option value="">Next Available Qualified Dentist</option>
                  {DOCTORS.map((doc) => (
                    <option key={doc.id} value={doc.name}>
                      {doc.name} – {doc.specialization}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                  ▼
                </div>
              </div>
            </div>

            {/* Preferred Date */}
            <div>
              <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-2">
                Preferred Date <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-navy focus:outline-none focus:ring-2 transition-all ${
                    errors.date 
                      ? 'border-red-400 focus:ring-red-200 bg-red-50/20' 
                      : 'border-slate-200 focus:border-primary focus:ring-primary/20'
                  }`}
                />
              </div>
              {errors.date && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.date}
                </p>
              )}
            </div>
          </div>

          {/* Row 4: Preferred Time Slot */}
          <div>
            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-2">
              Preferred Time Slot <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {timeSlots.map((slot) => {
                const isSelected = formData.time === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setFormData(prev => ({ ...prev, time: slot }));
                      if (errors.time) setErrors(prev => ({ ...prev, time: '' }));
                    }}
                    className={`py-2.5 px-3 rounded-xl text-xs font-medium border text-center transition-all ${
                      isSelected
                        ? 'bg-primary text-white border-primary shadow-soft'
                        : 'bg-slate-50 hover:bg-secondary/60 text-navy border-slate-200'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
            {errors.time && (
              <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.time}
              </p>
            )}
          </div>

          {/* Row 5: Notes / Message */}
          <div>
            <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-2">
              Specific Concerns or Medical History (Optional)
            </label>
            <div className="relative">
              <textarea
                name="message"
                rows="3"
                value={formData.message}
                onChange={handleChange}
                placeholder="Let us know if you experience tooth pain, dental anxiety, or need wheelchair accessibility..."
                className="w-full p-4 rounded-xl border border-slate-200 text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
              ></textarea>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full py-4 text-base font-semibold shadow-soft hover:shadow-hover"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Transmitting Request...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>Request Appointment Now</span>
                </div>
              )}
            </button>
          </div>

          <p className="text-center text-[11px] text-slate-500">
            By submitting, you agree to receive appointment reminders via phone or email. We respect your confidentiality.
          </p>
        </form>
      )}
    </div>
  );
}
