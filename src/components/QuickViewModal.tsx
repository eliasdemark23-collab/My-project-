import React, { useState } from 'react';
import { Product } from '../types';
import { X, Star, ShoppingBag, Check, ShieldCheck, Truck, Sparkles } from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: number, color: string, qty: number) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<number>(product.availableSizes[2] || product.availableSizes[0] || 42);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || 'Onyx Black');
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState<boolean>(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white border border-gray-200 max-w-4xl w-full overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col md:flex-row text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          id="close-quickview-btn"
          className="absolute top-4 right-4 z-20 bg-[#111111] text-white p-2 transition-colors hover:bg-[#D4AF37] hover:text-black cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Column: Image Showcase */}
        <div className="md:w-1/2 bg-[#F9F9F9] relative p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-gray-100">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-72 md:h-96 object-cover"
          />
          <div className="absolute top-4 left-4 bg-[#111111] text-[#D4AF37] text-[9px] font-bold px-2 py-0.5 uppercase tracking-widest">
            Bench-Crafted
          </div>
        </div>

        {/* Right Column: Details & Selection */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-5">
          <div>
            <div className="flex items-center justify-between text-[10px] text-gray-400 mb-1">
              <span className="uppercase tracking-widest font-bold">{product.category}</span>
              <div className="flex items-center gap-1 text-[#D4AF37]">
                <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                <span className="font-bold text-[#111111]">{product.rating}</span>
                <span className="text-gray-400">({product.reviewsCount})</span>
              </div>
            </div>

            <h2 className="serif text-2xl sm:text-3xl font-bold text-[#111111]">
              {product.name}
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">{product.subtitle}</p>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-[#111111]">${product.price}</span>
              {product.originalPrice && (
                <span className="text-xs text-gray-400 line-through">${product.originalPrice}</span>
              )}
            </div>
          </div>

          <p className="text-xs text-gray-600 leading-relaxed">
            {product.description}
          </p>

          {/* Color Selection */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
              Color: <strong className="text-[#111111]">{selectedColor}</strong>
            </span>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c.name)}
                  className={`w-7 h-7 rounded-full border transition-all cursor-pointer flex items-center justify-center ${
                    selectedColor === c.name ? 'border-[#111111] ring-1 ring-[#111111]' : 'border-gray-300 opacity-80'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                >
                  {selectedColor === c.name && <Check className={`w-3 h-3 ${c.hex === '#FFFFFF' ? 'text-black' : 'text-white'}`} />}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
              <span className="text-gray-400">Select EU Size</span>
              <span className="text-[#D4AF37] hover:underline cursor-pointer">Fit Guide</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {product.availableSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1.5 text-xs font-bold transition-all cursor-pointer border ${
                    selectedSize === size
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white text-[#111111] border-gray-200 hover:border-[#111111]'
                  }`}
                >
                  EU {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Bag CTA */}
          <div className="pt-2 flex items-center gap-3">
            <div className="flex items-center border border-gray-200 bg-white">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-2.5 py-2 text-gray-500 hover:text-[#111111]"
              >
                -
              </button>
              <span className="px-2 text-xs font-bold text-[#111111]">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-2.5 py-2 text-gray-500 hover:text-[#111111]"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAdd}
              id="modal-add-to-cart-btn"
              className={`flex-1 py-3 font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer ${
                added
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#111111] hover:bg-[#D4AF37] hover:text-black text-white'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" /> Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Add to Shopping Bag (${product.price * quantity})
                </>
              )}
            </button>
          </div>

          <div className="pt-3 border-t border-gray-100 grid grid-cols-2 gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
            <span className="flex items-center gap-1.5"><Truck className="w-3.5 h-3.5 text-[#D4AF37]" /> Free Express Shipping</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" /> 30-Day Risk-Free Trial</span>
          </div>

        </div>
      </div>
    </div>
  );
};
