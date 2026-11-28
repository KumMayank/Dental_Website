import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  ShieldCheck,
  Sun,
  Anchor,
  HeartPulse,
  Smile,
  Gem,
  Crown,
  Baby,
  Scissors,
  Layers,
  AlertCircle
} from 'lucide-react';

const ICON_MAP = {
  ShieldCheck,
  Sparkles,
  Sun,
  Anchor,
  HeartPulse,
  Smile,
  Gem,
  Crown,
  Baby,
  Scissors,
  Layers,
  AlertCircle
};

export default function ServiceCard({ service }) {
  const IconComponent = ICON_MAP[service.icon] || Sparkles;

  return (
    <div className="bg-white rounded-2xl border border-slate-100 hover:border-primary/30 shadow-card hover:shadow-hover transition-all duration-300 flex flex-col h-full overflow-hidden group">
      {/* Service Image Container with Aspect Ratio 16/10 */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 shrink-0">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-80" />
        
        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-primary backdrop-blur-sm shadow-xs">
            {service.category}
          </span>
        </div>

        {/* Service Floating Icon */}
        <div className="absolute -bottom-3 right-4 w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-soft border-2 border-white group-hover:bg-primary-hover group-hover:scale-110 transition-all duration-300">
          <IconComponent className="w-5 h-5" />
        </div>
      </div>

      {/* Card Content with Equal Height Spacing */}
      <div className="p-6 pt-6 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-heading font-bold text-lg text-navy group-hover:text-primary transition-colors mb-2">
            {service.title}
          </h3>

          <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-2">
            {service.shortDescription}
          </p>

          {/* Quick Key Benefits */}
          <ul className="space-y-1.5 mb-5 text-xs text-slate-700">
            {service.benefits.slice(0, 2).map((benefit, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                <span className="line-clamp-1">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Card Footer Actions */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <Clock className="w-3.5 h-3.5 text-accent" />
            <span>{service.duration}</span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/services/${service.slug}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
            >
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
