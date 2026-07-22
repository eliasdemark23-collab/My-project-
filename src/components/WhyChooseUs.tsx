import React, { useState } from 'react';
import { Feather, Shield, Gem, DollarSign, ChevronDown, Sparkles } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const pillars = [
    {
      id: 'comfort',
      title: 'Ergonomic Arch Comfort',
      icon: Feather,
      short: 'Zero break-in period with dual-density memory foam arch support.',
      detail: 'Engineered alongside orthopedic specialists in Milan. Our multi-layer foam footbed molds dynamically to your foot’s unique pressure points, delivering weightless all-day cushioning for 12+ hour wear without fatigue.'
    },
    {
      id: 'durability',
      title: 'Hand-Stitched Italian Durability',
      icon: Shield,
      short: 'Blake-stitched construction ensuring lifetime structural integrity.',
      detail: 'Unlike mass-produced glued sneakers, every pair of Aureus shoes uses reinforced Blake stitching attaching the Tuscan leather upper directly to the Margom rubber outsole. Resolable by fine cobblers nationwide.'
    },
    {
      id: 'leather',
      title: '100% Tuscan Premium Leather',
      icon: Gem,
      short: 'Sustainably tanned full-grain Nappa leather from certified Italian tanneries.',
      detail: 'Sourced exclusively from REACH-compliant tanneries in Santa Croce sull’Arno, Tuscany. The leather naturally develops a rich, luminous patina over time while resisting moisture, scuffs, and crease deterioration.'
    },
    {
      id: 'luxury',
      title: 'Transparent Affordable Luxury',
      icon: DollarSign,
      short: 'Direct-to-consumer model removing 4x traditional luxury markups.',
      detail: 'Traditional luxury fashion houses mark up footwear by 500–800% to pay for expensive retail storefronts and celebrity campaigns. We bypass middlemen to deliver $800-tier bench craft quality starting at $295.'
    }
  ];

  return (
    <section id="why-choose-us" className="py-16 lg:py-24 bg-[#F5F5F5] border-t border-gray-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> The Aureus Craft Standards
          </span>
          <h2 className="serif text-3xl sm:text-4xl font-bold text-[#111111]">
            Why Discerning Shoppers Choose Us
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Every millimeter is crafted with intention. Discover the four fundamental pillars that set Aureus apart.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const isExpanded = expandedIndex === index;

            return (
              <div
                key={pillar.id}
                id={`why-pillar-${pillar.id}`}
                onClick={() => setExpandedIndex(isExpanded ? null : index)}
                className={`bg-white border p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between text-left relative group ${
                  isExpanded
                    ? 'border-[#111111] shadow-md'
                    : 'border-gray-100 hover:border-gray-300'
                }`}
              >
                <div className="space-y-4">
                  {/* Icon Badge */}
                  <div className="w-10 h-10 bg-[#111111] text-[#D4AF37] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="serif text-lg font-bold text-[#111111] group-hover:text-[#D4AF37] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    {pillar.short}
                  </p>

                  {/* Expandable Detail Section */}
                  {isExpanded && (
                    <div className="pt-3 border-t border-gray-100 text-xs text-gray-500 leading-relaxed animate-in fade-in duration-200">
                      {pillar.detail}
                    </div>
                  )}
                </div>

                <div className="pt-4 flex items-center justify-between text-[10px] text-[#111111] font-bold tracking-widest uppercase mt-4">
                  <span>{isExpanded ? 'Less details' : 'Explore spec'}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-[#D4AF37]' : ''}`} />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
