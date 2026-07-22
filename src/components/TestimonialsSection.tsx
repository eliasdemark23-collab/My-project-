import React from 'react';
import { TESTIMONIALS } from '../data/testimonials';
import { Star, CheckCircle, Quote, Sparkles } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-white border-t border-gray-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Philosophy & Praise
          </span>
          <h2 className="serif text-3xl sm:text-4xl font-bold text-[#111111]">
            Loved By Modern Visionaries
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm">
            Over 2,400+ five-star reviews from creators, tech executives, and footwear enthusiasts.
          </p>
        </div>

        {/* 3 Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              id={`testimonial-card-${review.id}`}
              className="bg-[#F9F9F9] border border-gray-100 p-6 flex flex-col justify-between text-left transition-all duration-300 hover:border-gray-300 relative"
            >
              <div className="space-y-3">
                {/* Star Rating */}
                <div className="flex items-center gap-1 text-[#D4AF37] text-xs">
                  ★★★★★ <span className="text-[10px] font-bold text-[#111111] ml-2">5.0</span>
                </div>

                {/* Comment */}
                <p className="serif italic text-xs sm:text-sm text-gray-700 leading-relaxed">
                  "{review.comment}"
                </p>
              </div>

              {/* Author Details Footer */}
              <div className="pt-4 mt-6 border-t border-gray-200/60 flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.author}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover border border-[#D4AF37]"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#111111] truncate">
                      {review.author}
                    </span>
                    <CheckCircle className="w-3 h-3 text-[#D4AF37] shrink-0" />
                  </div>
                  <p className="text-[10px] text-gray-400 truncate">{review.role}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
