import React, { useState, useEffect } from 'react';
import { Product, CartItem } from './types';
import { PRODUCTS } from './data/products';

import { PromoBanner } from './components/PromoBanner';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedProducts } from './components/FeaturedProducts';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ShippingTrustSection } from './components/ShippingTrustSection';
import { FaqSection } from './components/FaqSection';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';

import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { DesignSpecHub } from './components/DesignSpecHub';
import { SearchModal } from './components/SearchModal';

import { Tag, Sparkles, Check, X } from 'lucide-react';

export default function App() {
  // Cart & Wishlist State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    // Default starter cart item to demonstrate immediate functionality
    return [
      {
        product: PRODUCTS[0],
        size: 42,
        selectedColor: 'Onyx Black',
        quantity: 1,
      },
    ];
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(['aureus-01', 'aureus-02']);
  const [appliedDiscountCode, setAppliedDiscountCode] = useState<string>('AUREUS20');

  // Modal Visibility Controls
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSpecHubOpen, setIsSpecHubOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Active Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Active section tracking for smooth scroll highlight
  const [activeSection, setActiveSection] = useState<string>('featured-products');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['featured-products', 'why-choose-us', 'testimonials', 'faq-section'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Add item to cart handler
  const handleAddToCart = (product: Product, size: number, color?: string, qty = 1) => {
    const selectedColor = color || product.colors[0]?.name || 'Onyx Black';

    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size && item.selectedColor === selectedColor
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += qty;
        return updated;
      }

      return [...prev, { product, size, selectedColor, quantity: qty }];
    });

    showToast(`Added ${product.name} (EU ${size}) to your Shopping Bag.`);
  };

  const handleUpdateCartQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
      return;
    }
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
    showToast('Item removed from shopping bag.');
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      if (prev.includes(productId)) {
        showToast('Removed from wishlist.');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Added to your wishlist favorites!');
        return [...prev, productId];
      }
    });
  };

  const handleApplyCoupon = (code: string) => {
    setAppliedDiscountCode(code);
    showToast(`Coupon code ${code} activated! 20% OFF applied.`);
  };

  const handleNewsletterSuccess = (email: string, code: string) => {
    handleApplyCoupon(code);
    showToast(`Welcome! 20% discount code ${code} unlocked for ${email}.`);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F5F5F5] text-[#111111] font-sans antialiased selection:bg-[#D4AF37] selection:text-white">
      
      {/* 20% OFF Announcement Banner */}
      <PromoBanner onApplyCoupon={handleApplyCoupon} />

      {/* Main Header / Navbar */}
      <Navbar
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSpecHub={() => setIsSpecHubOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Page Content */}
      <main id="main-content">
        {/* Hero Section */}
        <HeroSection
          onShopNowClick={() => {
            const el = document.getElementById('featured-products');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenSpecHub={() => setIsSpecHubOpen(true)}
        />

        {/* Featured Products */}
        <FeaturedProducts
          products={PRODUCTS}
          onAddToCart={handleAddToCart}
          onQuickView={(p) => setQuickViewProduct(p)}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
        />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* Shipping & Trust Guarantees */}
        <ShippingTrustSection />

        {/* FAQ Section */}
        <FaqSection />

        {/* Newsletter Signup */}
        <NewsletterSection onSubscribeSuccess={handleNewsletterSuccess} />
      </main>

      {/* Footer */}
      <Footer onOpenSpecHub={() => setIsSpecHubOpen(true)} />

      {/* Modals & Drawers */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        appliedDiscountCode={appliedDiscountCode}
        onApplyDiscountCode={handleApplyCoupon}
        onClearCart={() => setCartItems([])}
      />

      <DesignSpecHub
        isOpen={isSpecHubOpen}
        onClose={() => setIsSpecHubOpen(false)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />

      {/* Global Interactive Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#161616] border border-[#D4AF37] text-white text-xs sm:text-sm px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5 duration-300 max-w-sm">
          <div className="w-7 h-7 bg-[#D4AF37] text-black rounded-full flex items-center justify-center shrink-0 font-bold">
            <Check className="w-4 h-4" />
          </div>
          <p className="flex-1 font-medium">{toastMessage}</p>
          <button
            onClick={() => setToastMessage(null)}
            className="text-gray-400 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
}
