import React, { useState } from 'react';
import { 
  Star, 
  MessageSquare, 
  CheckCircle2, 
  Calendar, 
  PlusCircle, 
  X,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import TestimonialCard from '../components/TestimonialCard';
import { TESTIMONIALS } from '../data/testimonials';
import { Link } from 'react-router-dom';

export default function Testimonials() {
  const [reviews, setReviews] = useState(TESTIMONIALS);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    treatment: 'Cosmetic Veneers & Whitening',
    rating: 5,
    comment: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const categories = ["All", "Cosmetic", "Restorative", "Orthodontics", "Pediatric"];

  const filteredReviews = selectedCategory === "All"
    ? reviews
    : reviews.filter(r => r.treatmentCategory === selectedCategory);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.comment.trim()) return;

    const newReview = {
      id: Date.now(),
      name: formData.name.trim(),
      role: formData.role.trim() || 'Valued Patient',
      treatment: formData.treatment,
      treatmentCategory: formData.treatment.includes("Veneer") || formData.treatment.includes("Whitening") 
        ? "Cosmetic" 
        : formData.treatment.includes("Implant") || formData.treatment.includes("Root") 
          ? "Restorative" 
          : formData.treatment.includes("Aligner") 
            ? "Orthodontics" 
            : "Pediatric",
      rating: Number(formData.rating),
      date: "Just Now",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      comment: formData.comment.trim(),
      verified: true
    };

    setReviews([newReview, ...reviews]);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsModalOpen(false);
      setFormData({
        name: '',
        role: '',
        treatment: 'Cosmetic Veneers & Whitening',
        rating: 5,
        comment: ''
      });
    }, 1500);
  };

  return (
    <div className="w-full flex flex-col space-y-0">
      
      {/* Page Header */}
      <PageHeader
        badge="Real Patient Stories"
        title="Patient Testimonials & Reviews"
        description="Read firsthand feedback from individuals and families who trust SmileCare Dental Studio with their oral health and smile aesthetics."
        breadcrumb={[{ name: "Testimonials" }]}
      />

      {/* Ratings Summary Ribbon */}
      <section className="w-full py-10 sm:py-12 bg-secondary/35 border-b border-primary/10">
        <div className="site-container">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-primary/15 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 w-full">
            
            <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6 text-center sm:text-left">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl sm:rounded-3xl bg-secondary/40 shadow-soft border border-primary/15 flex flex-col items-center justify-center shrink-0">
                <span className="font-heading font-extrabold text-2xl sm:text-3xl text-navy">4.9</span>
                <div className="flex items-center text-amber-400 -mt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 sm:w-3.5 h-3 sm:h-3.5 fill-amber-400" />
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-navy">Outstanding Patient Satisfaction</h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-xl leading-relaxed">
                  Based on over 1,200+ verified clinic patient reviews on Google, Healthgrades, and internal surveys.
                </p>
                <div className="flex items-center justify-center sm:justify-start gap-2 mt-2 text-xs sm:text-sm text-primary font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>100% Genuine Clinical Feedback</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="btn-primary shrink-0 justify-center"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Leave a Review</span>
            </button>

          </div>
        </div>
      </section>


      {/* Testimonials List */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 sm:mb-12">
            {categories.map((cat) => {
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

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
            {filteredReviews.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>


      {/* Modal: Write a Review */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-navy/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-navy p-1"
              aria-label="Close review modal"
            >
              <X className="w-5 h-5" />
            </button>

            {isSubmitted ? (
              <div className="text-center py-10 space-y-3">
                <div className="w-14 h-14 rounded-full bg-secondary text-primary mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-heading font-bold text-xl text-navy">Thank You for Your Feedback!</h3>
                <p className="text-slate-600 text-xs">Your review has been successfully submitted for demonstration.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <span className="section-badge mb-1">Share Your Experience</span>
                  <h3 className="font-heading font-bold text-xl text-navy">
                    Write a Patient Review
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Your insights help prospective patients feel comfortable choosing SmileCare.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy uppercase mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Jessica Taylor"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-navy focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-navy uppercase mb-1.5">
                      Patient Type
                    </label>
                    <input
                      type="text"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      placeholder="e.g. Patient since 2022"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-navy focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy uppercase mb-1.5">
                      Rating *
                    </label>
                    <select
                      value={formData.rating}
                      onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-navy focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white"
                    >
                      <option value="5">⭐⭐⭐⭐⭐ (5.0 Excellent)</option>
                      <option value="4">⭐⭐⭐⭐ (4.0 Very Good)</option>
                      <option value="3">⭐⭐⭐ (3.0 Good)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy uppercase mb-1.5">
                    Treatment Category *
                  </label>
                  <select
                    value={formData.treatment}
                    onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-navy focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white"
                  >
                    <option value="Cosmetic Veneers & Whitening">Cosmetic Veneers & Whitening</option>
                    <option value="Dental Implants & Restorations">Dental Implants & Restorations</option>
                    <option value="Clear Aligners & Orthodontics">Clear Aligners & Orthodontics</option>
                    <option value="Preventative Care & Routine Cleaning">Preventative Care & Routine Cleaning</option>
                    <option value="Emergency Dental Protocol">Emergency Dental Protocol</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy uppercase mb-1.5">
                    Your Review Feedback *
                  </label>
                  <textarea
                    rows="4"
                    required
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    placeholder="Describe how the dentists and staff made you feel during your visit..."
                    className="w-full p-4 rounded-xl border border-slate-200 text-sm text-navy focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
                  ></textarea>
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="btn-outline text-xs px-5 py-2.5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary text-xs px-6 py-2.5"
                  >
                    Publish Demo Review
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
