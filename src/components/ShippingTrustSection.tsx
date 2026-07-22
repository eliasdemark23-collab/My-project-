import React from 'react';
import { Truck, RotateCcw, Lock, Headphones, Check } from 'lucide-react';

export const ShippingTrustSection: React.FC = () => {
  const trustItems = [
    {
      icon: Truck,
      title: 'Free Express Worldwide Shipping',
      description: 'Complimentary DHL Express on orders $150+. Delivered in 2-4 business days with signature tracking.',
      badge: 'Free Over $150'
    },
    {
      icon: RotateCcw,
      title: '30-Day Easy Returns & Exchanges',
      description: 'Try your shoes risk-free at home. Free return shipping labels provided with instant refund processing.',
      badge: 'Zero Risk'
    },
    {
      icon: Lock,
      title: '256-Bit Encrypted Secure Checkout',
      description: 'Bank-level SSL encryption supporting Apple Pay, Google Pay, Visa, Mastercard, and Klarna installment options.',
      badge: 'SSL Certified'
    },
    {
      icon: Headphones,
      title: '24/7 Personal Concierge Support',
      description: 'Dedicated footwear specialists available around the clock via live chat, email, or telephone sizing support.',
      badge: '24/7 Live'
    }
  ];

  return (
    <section id="shipping-trust-section" className="py-12 bg-[#F5F5F5] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-100 p-6 transition-all duration-300 text-left space-y-3 hover:border-gray-300"
              >
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 bg-[#111111] text-[#D4AF37] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-[#D4AF37]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="serif font-bold text-[#111111] text-sm">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-500 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex items-center gap-1.5 text-[10px] text-gray-400 pt-1 font-semibold uppercase tracking-wider">
                  <Check className="w-3 h-3 text-[#D4AF37]" />
                  <span>Guaranteed Assurance</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
