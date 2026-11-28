import React, { useState } from 'react';
import { 
  Camera, 
  ZoomIn, 
  Sparkles, 
  ArrowRight, 
  Layers, 
  CheckCircle2, 
  Calendar 
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Lightbox from '../components/Lightbox';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { GALLERY_ITEMS, GALLERY_CATEGORIES } from '../data/gallery';
import { Link } from 'react-router-dom';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems = selectedCategory === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <div className="w-full flex flex-col space-y-0">
      
      {/* Page Header */}
      <PageHeader
        badge="Virtual Studio Tour & Results"
        title="Smile Transformations & Clinic Gallery"
        description="Explore our cutting-edge treatment suites, patient lounges, surgical facilities, and real cosmetic smile transformations."
        breadcrumb={[{ name: "Gallery" }]}
      />

      {/* 1. Interactive Before & After Feature Showcase */}
      <section className="w-full py-14 sm:py-16 lg:py-20 bg-secondary/35 border-b border-primary/10">
        <div className="site-container">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-2.5">
            <span className="section-badge-gold">Interactive Results</span>
            <h2 className="font-heading font-bold section-title text-navy">
              Real Patient Smile Makeovers
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Slide horizontally to see how advanced porcelain veneers and orthodontic alignment transform smiles naturally.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 w-full">
            <BeforeAfterSlider
              title="Full Arch Porcelain Veneers (Case 104)"
              beforeLabel="Before Treatment"
              afterLabel="After SmileCare"
              beforeImage="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80"
              afterImage="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80"
            />

            <BeforeAfterSlider
              title="Clear Aligner Orthodontic Alignment (Case 218)"
              beforeLabel="Pre-Orthodontics"
              afterLabel="Post-Alignment"
              beforeImage="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=80"
              afterImage="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80"
            />
          </div>
        </div>
      </section>


      {/* 2. Filterable Image Gallery */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 sm:mb-12">
            {GALLERY_CATEGORIES.map((cat) => {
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

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => openLightbox(index)}
                className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-100 shadow-card hover:shadow-hover cursor-pointer transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/90 text-primary flex items-center justify-center shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform">
                        <ZoomIn className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="absolute top-3.5 left-3.5">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-navy backdrop-blur-sm shadow-xs">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="font-heading font-bold text-base sm:text-lg text-navy group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm text-primary font-semibold">
                    <span>View High-Res Photo</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Lightbox Modal */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={filteredItems}
        currentIndex={currentIndex}
        onNext={handleNext}
        onPrev={handlePrev}
      />


      {/* Booking CTA */}
      <section className="w-full py-14 sm:py-16 lg:py-20">
        <div className="site-container">
          <div className="bg-navy text-white rounded-2xl sm:rounded-3xl p-8 sm:p-12 lg:p-14 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 border border-navy-light/40 w-full">
            <div className="space-y-3 max-w-xl text-center md:text-left">
              <span className="section-badge-gold">Your Turn for a Radiant Smile</span>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
                Ready to Craft Your Personalized Smile Plan?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Schedule your comprehensive aesthetic consultation with Dr. Vance and team today.
              </p>
            </div>

            <Link to="/appointment" className="btn-gold shrink-0 justify-center">
              <Calendar className="w-4 h-4" />
              <span>Book Smile Consultation</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
