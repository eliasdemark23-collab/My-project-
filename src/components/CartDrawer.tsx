import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, Tag, ShoppingBag, ArrowRight, ShieldCheck, Check } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  appliedDiscountCode: string;
  onApplyDiscountCode: (code: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  appliedDiscountCode,
  onApplyDiscountCode,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [couponInput, setCouponInput] = useState(appliedDiscountCode || '');
  const [couponError, setCouponError] = useState('');
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const isDiscounted = appliedDiscountCode.toUpperCase() === 'AUREUS20';
  const discountAmount = isDiscounted ? subtotal * 0.20 : 0;
  const shippingThreshold = 150;
  const freeShipping = subtotal >= shippingThreshold || subtotal === 0;
  const shippingCost = freeShipping ? 0 : 25;
  const total = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim().toUpperCase() === 'AUREUS20') {
      onApplyDiscountCode('AUREUS20');
      setCouponError('');
    } else {
      setCouponError('Invalid code. Try "AUREUS20" for 20% OFF.');
    }
  };

  const handleCheckout = () => {
    setCheckoutComplete(true);
    setTimeout(() => {
      onClearCart();
      setCheckoutComplete(false);
      onClose();
    }, 3500);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-white border-l border-gray-200 h-full flex flex-col justify-between shadow-2xl relative text-left animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
            <h2 className="serif text-lg font-bold text-[#111111]">Shopping Bag</h2>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">({cartItems.length})</span>
          </div>

          <button
            onClick={onClose}
            id="close-cart-drawer-btn"
            className="text-[#111111] hover:text-[#D4AF37] p-1.5 transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="bg-[#F9F9F9] px-5 py-2.5 border-b border-gray-100">
          <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider mb-1">
            <span className="text-gray-500">
              {freeShipping
                ? 'Complimentary Express Shipping Unlocked'
                : `Add $${(shippingThreshold - subtotal).toFixed(0)} for Free Shipping`}
            </span>
            <span className="text-[#D4AF37]">{Math.min(100, Math.round((subtotal / shippingThreshold) * 100))}%</span>
          </div>
          <div className="w-full bg-gray-200 h-1 overflow-hidden">
            <div
              className="bg-[#111111] h-full transition-all duration-500"
              style={{ width: `${Math.min(100, (subtotal / shippingThreshold) * 100)}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {checkoutComplete ? (
            <div className="py-12 text-center space-y-3 animate-in zoom-in duration-300">
              <div className="w-12 h-12 bg-[#111111] text-[#D4AF37] rounded-full flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="serif text-2xl font-bold text-[#111111]">Order Confirmed!</h3>
              <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
                Thank you for choosing Aureus Paris. Your order <span className="font-bold text-[#111111]">#AUR-2026-8941</span> is being prepared.
              </p>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-gray-300 mx-auto" />
              <p className="text-xs text-gray-500 serif">Your shopping bag is currently empty.</p>
              <button
                onClick={onClose}
                className="bg-[#111111] text-white font-bold text-[10px] uppercase tracking-widest px-5 py-2.5 transition-colors hover:bg-[#D4AF37] hover:text-black cursor-pointer"
              >
                Explore Footwear
              </button>
            </div>
          ) : (
            cartItems.map((item, index) => (
              <div
                key={`${item.product.id}-${item.size}-${item.selectedColor}-${index}`}
                className="flex gap-3 p-3 bg-white border border-gray-100 relative group"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 object-cover bg-gray-100"
                />

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="serif font-bold text-[#111111] text-sm truncate">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(index)}
                        className="text-gray-400 hover:text-red-500 p-0.5 transition-colors cursor-pointer"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">
                      EU {item.size} • {item.selectedColor}
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-2">
                    <div className="flex items-center border border-gray-200">
                      <button
                        onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                        className="px-2 py-0.5 text-xs text-gray-500 hover:text-[#111111]"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs font-bold text-[#111111]">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                        className="px-2 py-0.5 text-xs text-gray-500 hover:text-[#111111]"
                      >
                        +
                      </button>
                    </div>

                    <span className="font-bold text-[#111111] text-xs">
                      ${item.product.price * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cartItems.length > 0 && !checkoutComplete && (
          <div className="p-5 border-t border-gray-100 bg-[#F9F9F9] space-y-3">
            
            {/* Promo Code Input */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="CODE (E.G. AUREUS20)"
                  className="w-full bg-white border border-gray-200 text-[#111111] text-[10px] font-bold uppercase tracking-wider pl-8 pr-2 py-2 outline-none placeholder:text-gray-400"
                />
              </div>
              <button
                type="submit"
                className="bg-[#111111] hover:bg-[#D4AF37] hover:text-black text-white text-[10px] font-bold uppercase tracking-widest px-3 py-2 transition-colors cursor-pointer"
              >
                Apply
              </button>
            </form>
            {couponError && <p className="text-[10px] text-red-500">{couponError}</p>}
            {isDiscounted && <p className="text-[10px] text-emerald-600 font-bold uppercase">✓ 20% Code Applied!</p>}

            {/* Calculations */}
            <div className="space-y-1 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              {isDiscounted && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>20% OFF</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{freeShipping ? 'FREE' : `$${shippingCost}`}</span>
              </div>

              <div className="flex justify-between text-sm font-bold text-[#111111] pt-2 border-t border-gray-200">
                <span className="serif">Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              id="cart-checkout-btn"
              className="w-full bg-[#111111] hover:bg-[#D4AF37] hover:text-black text-white font-bold text-[10px] uppercase tracking-widest py-3.5 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[9px] text-gray-400 uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" /> Encrypted 256-Bit SSL Checkout
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
