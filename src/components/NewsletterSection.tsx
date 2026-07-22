import React, { useState } from 'react';
import { Mail, Tag, Check, Sparkles, ArrowRight } from 'lucide-react';

interface NewsletterSectionProps {
  onSubscribeSuccess: (email: string, discountCode: string) => void;
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({ onSubscribeSuccess }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [discountCode, setDiscountCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    const code = 'AUREUS20';
    setDiscountCode(code);
    setSubscribed(true);
    onSubscribeSuccess(email, code);
  };

  return (
    <section id="newsletter-signup" className="py-16 lg:py-20 bg-[#F5F5F5] border-t border-gray-200 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-gray-200 p-8 sm:p-12 shadow-sm text-center sm:text-left">
          
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Offer Copy */}
            <div className="lg:col-span-7 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Stay Inspired
              </span>

              <h2 className="serif text-3xl sm:text-4xl font-bold text-[#111111]">
                Unlock <span className="text-[#D4AF37] italic font-normal">20% OFF</span> Your First Order
              </h2>

              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Join our newsletter for weekly drops, exclusive early access to hand-numbered releases, and Italian leather care guides.
              </p>
            </div>

            {/* Right Column: Input Form */}
            <div className="lg:col-span-5 bg-[#F9F9F9] p-6 border border-gray-100">
              {subscribed ? (
                <div className="space-y-3 text-center animate-in zoom-in-95 duration-300">
                  <div className="w-10 h-10 bg-[#111111] text-[#D4AF37] rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="serif text-lg font-bold text-[#111111]">Welcome to Aureus!</h3>
                    <p className="text-xs text-gray-500">Your 20% OFF coupon code is activated:</p>
                  </div>

                  <div className="bg-white border border-[#111111] p-2.5 font-mono text-base font-bold text-[#D4AF37] flex items-center justify-center gap-2">
                    <Tag className="w-4 h-4 text-[#111111]" /> {discountCode}
                  </div>

                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                    Discount automatically applied at checkout.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} id="newsletter-form" className="space-y-4">
                  <div className="space-y-1.5 text-left">
                    <label htmlFor="newsletter-email" className="block text-[10px] font-bold uppercase tracking-widest text-gray-400">
                      Email Address
                    </label>
                    <div className="flex border-b border-[#111111] pb-1">
                      <input
                        type="email"
                        id="newsletter-email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your.email@domain.com"
                        className="bg-transparent text-xs text-[#111111] outline-none w-full placeholder:text-gray-400 py-1"
                      />
                      <button
                        type="submit"
                        id="newsletter-submit-btn"
                        className="text-[10px] font-bold uppercase tracking-widest bg-[#111111] text-white px-3 py-1 hover:bg-[#D4AF37] hover:text-black transition-colors cursor-pointer shrink-0"
                      >
                        JOIN
                      </button>
                    </div>
                  </div>

                  <p className="text-[9px] text-gray-400 text-left">
                    Weekly drops and exclusive early access. Unsubscribe anytime.
                  </p>
                </form>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
