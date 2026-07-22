import React, { useState } from 'react';
import { Instagram, Twitter, Globe, MapPin, ArrowUp, FileCode } from 'lucide-react';

interface FooterProps {
  onOpenSpecHub: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSpecHub }) => {
  const [currency, setCurrency] = useState('USD ($)');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-white border-t border-gray-100 text-[#111111] text-xs pt-12 pb-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          
          {/* Column 1: The Experience */}
          <div className="flex flex-col space-y-3">
            <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
              The Experience
            </div>
            <div className="serif text-xl font-bold tracking-tighter text-[#111111]">
              AURA<span className="text-[#D4AF37] font-normal">.</span>SOLES
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px] uppercase tracking-wider font-semibold text-gray-600">
              <div className="flex items-center space-x-1.5"><span>○</span> <span>Comfort</span></div>
              <div className="flex items-center space-x-1.5"><span>○</span> <span>Leather</span></div>
              <div className="flex items-center space-x-1.5"><span>○</span> <span>Durability</span></div>
              <div className="flex items-center space-x-1.5"><span>○</span> <span>Luxury</span></div>
            </div>
          </div>

          {/* Column 2: Philosophy */}
          <div className="flex flex-col space-y-3">
            <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Philosophy
            </div>
            <p className="italic serif text-xs text-gray-600 leading-relaxed">
              "The quality of these shoes is unmatched. Truly affordable luxury for the modern aesthetic."
            </p>
            <div className="flex items-center space-x-2 pt-1">
              <div className="w-4 h-4 rounded-full bg-[#111111] text-white flex items-center justify-center text-[8px] font-bold">
                A
              </div>
              <span className="text-[9px] font-bold uppercase text-gray-600">
                James V. • <span className="text-[#D4AF37]">★★★★★</span>
              </span>
            </div>
          </div>

          {/* Column 3: Navigation & Spec */}
          <div className="flex flex-col space-y-3">
            <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Design & Ateliers
            </div>
            <ul className="space-y-1.5 text-[11px]">
              <li><a href="#featured-products" className="hover:text-[#D4AF37] transition-colors">Featured Collection</a></li>
              <li><a href="#why-choose-us" className="hover:text-[#D4AF37] transition-colors">Tuscan Leather Standards</a></li>
              <li><a href="#faq-section" className="hover:text-[#D4AF37] transition-colors">Sizing & Care Guide</a></li>
            </ul>
            <button
              onClick={onOpenSpecHub}
              id="footer-open-spec-btn"
              className="mt-1 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 transition-colors flex items-center gap-1.5 cursor-pointer w-fit"
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>Figma Spec</span>
            </button>
          </div>

          {/* Column 4: Assurance & Region */}
          <div className="flex flex-col space-y-3">
            <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Assurance
            </div>
            <div className="flex justify-between text-[9px] font-bold uppercase tracking-tighter text-gray-600 border-b border-gray-100 pb-2">
              <div className="text-center"><div className="mb-0.5">Free</div><div>Shipping</div></div>
              <div className="text-center"><div className="mb-0.5">Easy</div><div>Returns</div></div>
              <div className="text-center"><div className="mb-0.5">Secure</div><div>Checkout</div></div>
            </div>

            <div>
              <label htmlFor="currency-select" className="block text-[9px] font-bold uppercase text-gray-400 mb-1">
                Region & Currency
              </label>
              <select
                id="currency-select"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-[#F9F9F9] border border-gray-200 text-[#111111] text-[10px] font-semibold px-2 py-1 outline-none"
              >
                <option value="USD ($)">USD ($) - United States</option>
                <option value="EUR (€)">EUR (€) - European Union</option>
                <option value="GBP (£)">GBP (£) - United Kingdom</option>
                <option value="CAD ($)">CAD ($) - Canada</option>
              </select>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-gray-400 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} AUREUS PARIS LUXURY S.A. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <a href="#faq-section" className="hover:text-[#111111] transition-colors">Privacy</a>
            <a href="#faq-section" className="hover:text-[#111111] transition-colors">Terms</a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-[#111111] hover:text-[#D4AF37] transition-colors cursor-pointer font-bold"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
