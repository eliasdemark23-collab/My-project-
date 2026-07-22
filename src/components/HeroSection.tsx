import React from 'react';
import { ArrowRight, ShieldCheck, Truck, Award, Sparkles, Tag } from 'lucide-react';
import heroImage from '../assets/images/luxury_sneaker_hero_1784684055852.jpg';

interface HeroSectionProps {
  onShopNowClick: () => void;
  onOpenSpecHub: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onShopNowClick, onOpenSpecHub }) => {
  return (
    <section id="hero-section" className="relative min-h-[85vh] flex items-center bg-[#111111] text-white overflow-hidden py-16 lg:py-20">
      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Editorial Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            {/* Promo Offer Pill */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-[#D4AF37]/50 px-3.5 py-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                20% OFF FIRST ORDER
              </span>
              <span className="text-gray-400 text-xs">•</span>
              <span className="text-[10px] font-mono font-bold text-white tracking-widest">
                AUREUS20
              </span>
            </div>

            {/* Editorial Headline */}
            <div className="space-y-4">
              <h1 className="serif text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.1] text-white tracking-tight">
                Step Into<br />
                <span className="italic font-normal text-gold">Excellence</span>
              </h1>
              <p className="text-gray-300 text-sm sm:text-base max-w-lg leading-relaxed font-light">
                Handcrafted Italian leather silhouettes sculpted in Tuscany with 24k gold hardware. Designed for the modern visionary.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onShopNowClick}
                id="hero-shop-now-btn"
                className="bg-white text-[#111111] px-10 py-4 text-[11px] font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-white transition-colors duration-300 cursor-pointer flex items-center gap-3"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#why-choose-us"
                id="hero-learn-more-btn"
                className="border border-white/30 text-white px-8 py-4 text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-[#111111] transition-colors duration-300 flex items-center gap-2"
              >
                Our Philosophy
              </a>
            </div>

            {/* Micro-Badges */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg text-[10px] uppercase tracking-widest text-gray-400">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Tuscan Leather</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Free Express Shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>30-Day Guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative overflow-hidden border border-white/10 group shadow-2xl bg-[#000000]">
                <img
                  src={heroImage}
                  alt="Aureus Luxury Sneaker Lifestyle"
                  referrerPolicy="no-referrer"
                  className="w-full h-[450px] sm:h-[520px] object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                
                {/* Floating Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-[#111111]/90 backdrop-blur-md p-4 border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-semibold block">
                      Limited Edition
                    </span>
                    <h3 className="serif text-base font-bold text-white">Aureus Shadow Low</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-400 line-through mr-2">$425</span>
                    <span className="text-base font-semibold text-[#D4AF37]">$340</span>
                  </div>
                </div>

                <div className="absolute top-4 right-4 bg-[#D4AF37] text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Handcrafted
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
