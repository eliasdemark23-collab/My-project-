import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Search, FileCode, Menu, X, Sparkles } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenSpecHub: () => void;
  onOpenSearch: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenSpecHub,
  onOpenSearch,
  activeSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Featured Shoes', href: '#featured-products' },
    { name: 'Why Aureus', href: '#why-choose-us' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Shipping & FAQs', href: '#faq-section' },
  ];

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200 py-3.5 shadow-sm'
          : 'bg-white py-4 border-b border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 group cursor-pointer" id="brand-logo-link">
          <div className="flex flex-col">
            <span className="serif text-xl sm:text-2xl font-bold tracking-tighter text-[#111111] group-hover:text-[#D4AF37] transition-colors uppercase">
              AUREUS<span className="text-[#D4AF37] font-normal">.</span>SOLES
            </span>
            <span className="text-[9px] tracking-[0.25em] text-gray-400 uppercase -mt-1 font-medium">
              PARIS • TUSCANY
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-[11px] uppercase tracking-widest font-semibold transition-colors relative py-1 ${
                activeSection === link.href.replace('#', '')
                  ? 'text-[#D4AF37]'
                  : 'text-[#111111] hover:text-[#D4AF37]'
              }`}
            >
              {link.name}
              {activeSection === link.href.replace('#', '') && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D4AF37]" />
              )}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Design Specs Toggle Button */}
          <button
            onClick={onOpenSpecHub}
            id="open-design-spec-btn"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#111111] hover:bg-[#D4AF37] hover:text-black text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 transition-all cursor-pointer border border-[#111111]"
            title="View Figma UX Design Specifications & System Specs"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span className="hidden md:inline">UX Spec</span>
            <span className="bg-[#D4AF37] text-black text-[9px] font-bold px-1.5 py-0.2 rounded font-mono">
              Figma
            </span>
          </button>

          {/* Search Button */}
          <button
            onClick={onOpenSearch}
            id="open-search-modal-btn"
            className="text-[#111111] hover:text-[#D4AF37] p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Search collection"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Wishlist Button */}
          <div className="relative">
            <a
              href="#featured-products"
              id="wishlist-link-btn"
              className="text-[#111111] hover:text-[#D4AF37] p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer flex items-center"
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </a>
          </div>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            id="open-cart-drawer-btn"
            className="relative bg-[#111111] hover:bg-[#D4AF37] hover:text-black text-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-widest transition-all flex items-center gap-2 cursor-pointer border border-[#111111]"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4 text-[#D4AF37] group-hover:text-black" />
            <span className="hidden sm:inline">Bag ({cartCount})</span>
            <span className="sm:hidden font-mono">({cartCount})</span>
          </button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle-btn"
            className="lg:hidden text-[#111111] hover:text-[#D4AF37] p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-6 pt-4 pb-6 mt-3 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200 shadow-lg">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-semibold uppercase tracking-widest text-[#111111] hover:text-[#D4AF37] py-2 border-b border-gray-100"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSpecHub();
            }}
            className="w-full flex items-center justify-center gap-2 bg-[#111111] text-white py-2.5 text-xs font-bold uppercase tracking-widest"
          >
            <Sparkles className="w-4 h-4 text-[#D4AF37]" /> View Figma UX Design Spec
          </button>
        </div>
      )}
    </header>
  );
};
