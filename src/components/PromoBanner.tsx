import React, { useState } from 'react';
import { Tag, Copy, Check, X, Sparkles } from 'lucide-react';

interface PromoBannerProps {
  onApplyCoupon: (code: string) => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({ onApplyCoupon }) => {
  const [copied, setCopied] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const code = 'AUREUS20';

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    onApplyCoupon(code);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div id="promo-banner" className="bg-[#111111] text-white py-2 px-4 relative z-50 text-[10px] sm:text-[11px] tracking-[0.2em] uppercase font-semibold">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 mx-auto sm:mx-0">
          <span className="bg-[#D4AF37] text-black font-bold px-2 py-0.5 rounded text-[9px] tracking-widest uppercase flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Offer
          </span>
          <span className="text-gray-200">
            20% OFF Your First Order • Use Code:
          </span>
          <button
            onClick={handleCopy}
            id="copy-promo-code-btn"
            className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-[#D4AF37] hover:text-black border border-[#D4AF37]/60 text-[#D4AF37] px-2.5 py-0.5 rounded transition-all cursor-pointer font-bold tracking-widest"
            title="Click to copy coupon code"
          >
            <Tag className="w-3 h-3" />
            {code}
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          </button>
        </div>

        <div className="hidden md:flex items-center gap-6 text-[10px] text-gray-400 tracking-widest uppercase">
          <span>Complimentary Express Worldwide Shipping</span>
          <span>30-Day Easy Returns</span>
          <button
            onClick={() => setDismissed(true)}
            className="text-gray-400 hover:text-white p-1 transition-colors"
            aria-label="Close promo banner"
            id="dismiss-promo-banner-btn"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
