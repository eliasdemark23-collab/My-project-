import React, { useState } from 'react';
import { DESIGN_SPEC_DATA } from '../data/designSpecData';
import { X, Copy, Check, Palette, Type, Layout, Sparkles, Layers, ShieldCheck, Download, Code } from 'lucide-react';

interface DesignSpecHubProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DesignSpecHub: React.FC<DesignSpecHubProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'colors' | 'typography' | 'spacing' | 'components' | 'figma' | 'rationale'>('colors');
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedToken(label);
    setTimeout(() => setCopiedToken(null), 2500);
  };

  const downloadJsonSpec = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(DESIGN_SPEC_DATA, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "Aureus_Luxury_Footwear_Figma_Design_Spec.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="bg-[#0f0f0f] border border-[#333333] rounded-2xl max-w-5xl w-full h-[88vh] flex flex-col overflow-hidden shadow-2xl relative text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-6 border-b border-[#222222] bg-[#141414] flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#D4AF37] bg-[#1f1a0e] px-2.5 py-1 rounded border border-[#D4AF37]/30 inline-flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" /> Principal UX Designer Spec • Figma System
            </span>
            <h2 className="font-serif-luxury text-2xl font-bold text-white mt-1">
              Aureus Paris — Design Specification Specification
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={downloadJsonSpec}
              className="bg-[#222222] hover:bg-[#D4AF37] hover:text-black text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Download full JSON specification"
            >
              <Download className="w-3.5 h-3.5" /> Export JSON
            </button>

            <button
              onClick={onClose}
              id="close-design-spec-modal-btn"
              className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-[#222] transition-colors cursor-pointer"
              aria-label="Close specification"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#121212] border-b border-[#222222] px-6 flex flex-wrap gap-2 pt-3">
          {[
            { id: 'colors', label: 'Color Palette & Tokens', icon: Palette },
            { id: 'typography', label: 'Typography Scale', icon: Type },
            { id: 'spacing', label: 'Spacing & Layout Grid', icon: Layout },
            { id: 'components', label: 'Figma Auto Layout Components', icon: Layers },
            { id: 'figma', label: 'Figma Variables & Setup', icon: Code },
            { id: 'rationale', label: 'UX Rationale & WCAG', icon: ShieldCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider transition-all border-b-2 cursor-pointer ${
                  isActive
                    ? 'border-[#D4AF37] text-[#D4AF37] bg-[#1a1810]/60'
                    : 'border-transparent text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Content Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8 bg-[#0a0a0a]">
          
          {/* TAB 1: COLOR PALETTE */}
          {activeTab === 'colors' && (
            <div className="space-y-6">
              <div className="max-w-2xl">
                <h3 className="font-serif-luxury text-xl font-bold text-white mb-1">Luxury Brand Color Palette</h3>
                <p className="text-xs text-gray-400">Strictly formulated for maximum brand prestige, obsidian depth, and WCAG AA contrast legibility.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {DESIGN_SPEC_DATA.colorPalette.map((color) => (
                  <div key={color.name} className="bg-[#121212] border border-[#222222] rounded-xl p-4 space-y-3">
                    <div
                      className="w-full h-24 rounded-lg border border-white/10 flex items-end p-3 relative group"
                      style={{ backgroundColor: color.hex }}
                    >
                      <button
                        onClick={() => copyToClipboard(color.hex, color.name)}
                        className="absolute top-2 right-2 bg-black/70 text-white hover:text-[#D4AF37] p-1.5 rounded transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
                        title="Copy HEX code"
                      >
                        {copiedToken === color.name ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                      <span className="font-mono text-xs font-bold px-2 py-1 bg-black/80 text-white rounded">
                        {color.hex}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-serif-luxury text-sm font-bold text-white">{color.name}</h4>
                      <p className="text-xs text-gray-400">{color.role}</p>
                    </div>

                    <div className="pt-2 border-t border-[#222] flex justify-between items-center text-[10px] font-mono text-gray-500">
                      <span>Figma Token:</span>
                      <span className="text-[#D4AF37]">{color.figmaVariable}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: TYPOGRAPHY SCALE */}
          {activeTab === 'typography' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif-luxury text-xl font-bold text-white mb-1">Editorial Font Pairing & Scale</h3>
                <p className="text-xs text-gray-400">Pairing Playfair Display (editorial serif) with Inter (functional sans-serif).</p>
              </div>

              <div className="space-y-4">
                {DESIGN_SPEC_DATA.fontPairing.scale.map((spec) => (
                  <div key={spec.level} className="bg-[#121212] border border-[#222222] rounded-xl p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222] pb-2">
                      <span className="text-xs font-bold font-mono text-[#D4AF37]">{spec.level}</span>
                      <span className="text-[11px] font-mono text-gray-400">Figma Text Style: {spec.figmaStyle}</span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-4 text-white">
                      <span className="text-sm font-semibold">{spec.size}</span>
                      <span className="text-xs text-gray-400">{spec.weight}</span>
                      <span className="text-xs text-gray-400">Line Height: {spec.lineHeight}</span>
                    </div>

                    <div className="pt-1">
                      <p className="font-serif-luxury text-xl text-gray-200 truncate">
                        Sculpted from Tuscan leather with 24k gold hardware.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SPACING & GRID */}
          {activeTab === 'spacing' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif-luxury text-xl font-bold text-white mb-1">4px Baseline Spacing System</h3>
                <p className="text-xs text-gray-400">Rigid mathematical rhythm for Auto Layout padding and grid gaps.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {DESIGN_SPEC_DATA.spacingSystem.map((sp) => (
                  <div key={sp.token} className="bg-[#121212] border border-[#222222] rounded-xl p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#D4AF37]">{sp.token}</span>
                      <span className="font-mono text-xs text-white bg-[#222] px-2 py-0.5 rounded">{sp.valuePx}px</span>
                    </div>
                    <p className="text-xs text-gray-400">{sp.usage}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#222]">
                <h4 className="font-serif-luxury text-base font-bold text-white mb-3">Responsive Breakpoint Columns</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {DESIGN_SPEC_DATA.responsiveBreakpoints.map((bp) => (
                    <div key={bp.device} className="bg-[#121212] border border-[#222] p-4 rounded-xl text-xs space-y-1">
                      <span className="font-bold text-[#D4AF37] block">{bp.device} ({bp.width})</span>
                      <p className="text-gray-300">Columns: {bp.columns} cols</p>
                      <p className="text-gray-400">Margins: {bp.margin} | Gutter: {bp.gutter}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: FIGMA AUTO LAYOUT COMPONENTS */}
          {activeTab === 'components' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif-luxury text-xl font-bold text-white mb-1">Reusable Figma Components & Variants</h3>
                <p className="text-xs text-gray-400">Component specs with exact Auto Layout settings for UI designers.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DESIGN_SPEC_DATA.figmaArchitecture.components.map((comp) => (
                  <div key={comp.name} className="bg-[#121212] border border-[#222222] rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between border-b border-[#222] pb-2">
                      <span className="font-serif-luxury font-bold text-base text-white">{comp.name}</span>
                      <span className="text-[10px] font-mono bg-[#1a1810] text-[#D4AF37] px-2 py-0.5 rounded border border-[#D4AF37]/30">
                        Component
                      </span>
                    </div>
                    <div className="text-xs space-y-1.5 text-gray-300">
                      <p><strong className="text-gray-400 font-mono">Auto Layout:</strong> {comp.autoLayout}</p>
                      <p><strong className="text-gray-400 font-mono">Variants:</strong> {comp.variantProperties}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: FIGMA VARIABLES */}
          {activeTab === 'figma' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif-luxury text-xl font-bold text-white mb-1">Figma Design System Variables</h3>
                <p className="text-xs text-gray-400">Tokens ready to import directly into Figma Variable Collections.</p>
              </div>

              <div className="bg-[#121212] border border-[#222222] rounded-xl p-6 font-mono text-xs text-[#D4AF37] space-y-2">
                {DESIGN_SPEC_DATA.figmaArchitecture.variables.map((v, i) => (
                  <div key={i} className="flex justify-between items-center py-1 border-b border-[#1a1a1a]">
                    <span>{v}</span>
                    <button
                      onClick={() => copyToClipboard(v, `v-${i}`)}
                      className="text-xs text-gray-400 hover:text-white p-1"
                    >
                      {copiedToken === `v-${i}` ? 'Copied!' : 'Copy Token'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: RATIONALE & WCAG */}
          {activeTab === 'rationale' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif-luxury text-xl font-bold text-white mb-1">UX Design Rationale & Conversion Strategy</h3>
                <p className="text-xs text-gray-400">Why each element was structured for maximum conversion and brand luxury.</p>
              </div>

              <div className="space-y-4">
                {DESIGN_SPEC_DATA.designRationale.map((rat, idx) => (
                  <div key={idx} className="bg-[#121212] border border-[#222222] rounded-xl p-4 flex gap-3 items-start">
                    <span className="w-6 h-6 rounded-full bg-[#1a1810] border border-[#D4AF37]/50 text-[#D4AF37] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{rat}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#222222] bg-[#141414] text-right">
          <button
            onClick={onClose}
            className="bg-[#D4AF37] hover:bg-[#c3a02f] text-black font-bold text-xs uppercase px-6 py-2.5 rounded-lg transition-colors"
          >
            Close Specification Hub
          </button>
        </div>

      </div>
    </div>
  );
};
