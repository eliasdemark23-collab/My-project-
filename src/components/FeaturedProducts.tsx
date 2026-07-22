import React, { useState } from 'react';
import { Product } from '../types';
import { Star, Heart, Eye, ShoppingBag, Sparkles, Check } from 'lucide-react';

interface FeaturedProductsProps {
  products: Product[];
  onAddToCart: (product: Product, size: number) => void;
  onQuickView: (product: Product) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  products,
  onAddToCart,
  onQuickView,
  wishlistIds,
  onToggleWishlist,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null);

  const categories = ['All', 'Minimalist', 'High-Top', 'Urban Luxury', 'Runner'];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter((p) => p.category === selectedCategory);

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultSize = product.availableSizes[2] || product.availableSizes[0] || 42;
    onAddToCart(product, defaultSize);
    setAddedAnimationId(product.id);
    setTimeout(() => setAddedAnimationId(null), 1800);
  };

  return (
    <section id="featured-products" className="py-16 lg:py-24 bg-[#F5F5F5] border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-2 text-left">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Curated Selection
            </span>
            <h2 className="serif text-3xl sm:text-4xl font-bold text-[#111111]">
              Featured Selection
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                id={`filter-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                className={`px-3.5 py-1.5 text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer border ${
                  selectedCategory === cat
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-white text-[#111111] border-gray-200 hover:border-[#111111]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const isJustAdded = addedAnimationId === product.id;

            return (
              <div
                key={product.id}
                id={`product-card-${product.id}`}
                className="bg-white p-4 border border-gray-100 flex flex-col justify-between group transition-all duration-300 hover:border-gray-300 relative"
              >
                {/* Product Image Area */}
                <div
                  className="aspect-square bg-[#F9F9F9] mb-3 overflow-hidden relative cursor-pointer flex items-center justify-center"
                  onClick={() => onQuickView(product)}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
                  />

                  {/* Badges */}
                  <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                    {product.isBestseller && (
                      <span className="bg-[#111111] text-white text-[9px] font-bold px-2 py-0.5 uppercase tracking-widest">
                        Bestseller
                      </span>
                    )}
                    {product.isNew && (
                      <span className="bg-[#D4AF37] text-white text-[9px] font-bold px-2 py-0.5 uppercase tracking-widest">
                        New
                      </span>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product.id);
                    }}
                    id={`wishlist-btn-${product.id}`}
                    className={`absolute top-2 right-2 p-2 rounded-full transition-all cursor-pointer z-10 ${
                      isWishlisted
                        ? 'bg-[#D4AF37] text-white shadow'
                        : 'bg-white/80 text-[#111111] hover:text-[#D4AF37] hover:bg-white'
                    }`}
                    aria-label="Add to wishlist"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-white' : ''}`} />
                  </button>

                  {/* Quick View Button */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickView(product);
                      }}
                      id={`quick-view-btn-${product.id}`}
                      className="bg-white text-[#111111] text-[10px] uppercase font-bold tracking-widest px-4 py-2 border border-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                    >
                      Quick View
                    </button>
                  </div>
                </div>

                {/* Meta details */}
                <div className="flex justify-between items-start">
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 font-medium">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {product.originalPrice && (
                      <span className="text-[10px] text-gray-400 line-through">${product.originalPrice}</span>
                    )}
                    <span className="text-[11px] font-bold text-[#D4AF37]">${product.price}</span>
                  </div>
                </div>

                <div
                  onClick={() => onQuickView(product)}
                  className="serif text-base font-bold my-1 text-[#111111] hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  {product.name}
                </div>

                <p className="text-[11px] text-gray-500 line-clamp-1 mb-3">{product.subtitle}</p>

                {/* Rating & Add Button */}
                <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100">
                  <div className="flex items-center space-x-1 text-[#D4AF37] text-[10px]">
                    ★★★★★ <span className="text-gray-400 text-[9px] font-sans">({product.reviewsCount})</span>
                  </div>

                  <button
                    onClick={(e) => handleQuickAdd(product, e)}
                    id={`buy-btn-${product.id}`}
                    className={`text-[9px] uppercase font-bold tracking-wider border px-3 py-1.5 transition-colors cursor-pointer flex items-center gap-1 ${
                      isJustAdded
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white'
                    }`}
                  >
                    {isJustAdded ? (
                      <>
                        <Check className="w-3 h-3" /> Added
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3 h-3" /> Add
                      </>
                    )}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
