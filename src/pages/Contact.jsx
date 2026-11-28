import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  ShieldCheck,
  PhoneCall
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { CLINIC_INFO } from '../data/clinicInfo';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Full name is required";
    if (!formData.email.trim()) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Valid email is required";
    }
    if (!formData.phone.trim()) errs.phone = "Phone number is required";
    if (!formData.message.trim()) errs.message = "Message cannot be empty";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 800);
  };

  return (
    <div className="w-full flex flex-col space-y-0">
      
      {/* Page Header */}
      <PageHeader
        badge="Direct Clinic Communication"
        title="Contact SmileCare Dental Studio"
        description="We are here to answer your dental inquiries, arrange priority consultations, or assist with dental emergencies."
        breadcrumb={[{ name: "Contact Us" }]}
      />

      {/* Main Contact Section */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start w-full">
            
            {/* Left Column: Contact Cards & Info */}
            <div className="lg:col-span-5 space-y-6 w-full">
              
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-100 shadow-card space-y-6">
                <div>
                  <span className="section-badge">Get in Touch</span>
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl text-navy">
                    Clinic Contact Details
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Reach out directly through phone, email, or instant WhatsApp messaging.
                  </p>
                </div>

                <div className="space-y-5 text-sm">
                  
                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy text-xs uppercase">Direct Desk</h4>
                      <a href={`tel:${CLINIC_INFO.phone}`} className="font-bold text-primary hover:underline text-base sm:text-lg">
                        {CLINIC_INFO.phone}
                      </a>
                      <p className="text-xs text-slate-500 mt-0.5">24/7 Emergency Hotline: {CLINIC_INFO.emergencyPhone}</p>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#25D366]/10 text-[#25D366] flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy text-xs uppercase">WhatsApp Chat</h4>
                      <a
                        href={`https://wa.me/${CLINIC_INFO.whatsappNumber.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold text-[#20bd5a] hover:underline text-sm sm:text-base"
                      >
                        Start Instant Chat
                      </a>
                      <p className="text-xs text-slate-500 mt-0.5">Quick replies for booking & pricing questions</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy text-xs uppercase">Email Inquiries</h4>
                      <a href={`mailto:${CLINIC_INFO.email}`} className="text-navy font-semibold hover:text-primary text-sm sm:text-base break-all">
                        {CLINIC_INFO.email}
                      </a>
                      <p className="text-xs text-slate-500 mt-0.5">Average response time: &lt; 2 hours</p>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy text-xs uppercase">Studio Location</h4>
                      <p className="text-navy font-medium text-sm sm:text-base">
                        {CLINIC_INFO.address.street}
                      </p>
                      <p className="text-xs text-slate-500">
                        {CLINIC_INFO.address.building}, {CLINIC_INFO.address.city}, {CLINIC_INFO.address.state} {CLINIC_INFO.address.zip}
                      </p>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-secondary text-accent flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div className="w-full">
                      <h4 className="font-semibold text-navy text-xs uppercase">Working Hours</h4>
                      <div className="space-y-1 text-xs sm:text-sm text-slate-600 mt-1">
                        {CLINIC_INFO.hours.map((h, i) => (
                          <div key={i} className="flex items-center justify-between gap-4">
                            <span>{h.days}:</span>
                            <span className="font-medium text-navy">{h.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Parking & Accessibility note */}
              <div className="bg-secondary/40 rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-primary/10 text-xs sm:text-sm text-slate-600 space-y-2">
                <span className="font-bold text-navy block uppercase text-[11px]">Parking & Accessibility:</span>
                <p className="leading-relaxed">
                  Complimentary 2-hour validated underground parking is available for all patients in Tower B parking deck. Fully ADA wheelchair accessible with dedicated elevator access.
                </p>
              </div>

            </div>

            {/* Right Column: Contact Message Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-100 shadow-xl w-full">
              <span className="section-badge">Send a Message</span>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-navy mb-2">
                Have a Question or Special Request?
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-8">
                Fill in the form below and our patient concierge will reply promptly.
              </p>

              {isSuccess ? (
                <div className="bg-secondary/60 border border-primary/20 rounded-2xl p-8 sm:p-10 text-center space-y-4 animate-fadeIn">
                  <div className="w-14 h-14 rounded-full bg-primary text-white mx-auto flex items-center justify-center shadow-soft">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-heading font-bold text-2xl text-navy">Message Successfully Sent!</h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. We have received your inquiry and our team will get in touch shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="btn-primary text-xs py-3 px-6 mt-2"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-navy uppercase mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Alex Morgan"
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-navy focus:outline-none focus:ring-2 transition-all ${
                          errors.name ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:border-primary focus:ring-primary/20'
                        }`}
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-navy uppercase mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. (555) 234-5678"
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-navy focus:outline-none focus:ring-2 transition-all ${
                          errors.phone ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:border-primary focus:ring-primary/20'
                        }`}
                      />
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-navy uppercase mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@domain.com"
                        className={`w-full px-4 py-3 rounded-xl border text-sm text-navy focus:outline-none focus:ring-2 transition-all ${
                          errors.email ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:border-primary focus:ring-primary/20'
                        }`}
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-navy uppercase mb-1.5">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g. Cosmetic Consultation Inquiry"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-navy focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy uppercase mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      rows="5"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="How can we assist you today? Feel free to ask about dental anxiety, scheduling, insurance, or specific treatments..."
                      className={`w-full p-4 rounded-xl border text-sm text-navy focus:outline-none focus:ring-2 transition-all resize-none ${
                        errors.message ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:border-primary focus:ring-primary/20'
                      }`}
                    ></textarea>
                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full text-sm font-semibold justify-center"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Sending Message...</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        <span>Send Direct Message</span>
                      </div>
                    )}
                  </button>
                </form>
              )}

            </div>

          </div>
        </div>
      </section>


      {/* Google Maps Embed Section */}
      <section className="w-full py-12 sm:py-16 bg-slate-50 border-t border-slate-100">
        <div className="site-container">
          <div className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-card border border-slate-100">
            <div className="p-6 sm:p-7 bg-slate-50/80 border-b border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-heading font-bold text-lg sm:text-xl text-navy">Interactive Studio Map</h4>
                <p className="text-xs sm:text-sm text-slate-500">Find easy directions to our modern practice located in Springfield</p>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary text-xs shrink-0"
              >
                <span>Open in Google Maps App</span>
              </a>
            </div>

            <div className="h-[400px] sm:h-[460px] lg:h-[500px] w-full">
              <iframe
                title="SmileCare Dental Studio Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1647891234567!5m2!1sen!2s"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
