import React, { useState } from 'react';
import { Product } from '../types';
import { Search, X, Star, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');

  const filtered = query.trim() === ''
    ? products
    : products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white border border-gray-200 max-w-2xl w-full p-6 shadow-2xl relative text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="relative flex-1 mr-4">
            <Search className="w-4 h-4 text-[#D4AF37] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search footwear collection..."
              className="w-full bg-[#F9F9F9] border border-gray-200 focus:border-[#111111] text-[#111111] text-xs pl-9 pr-4 py-2.5 outline-none placeholder:text-gray-400 font-semibold"
            />
          </div>

          <button
            onClick={onClose}
            className="text-[#111111] hover:text-[#D4AF37] p-1.5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="mt-4 max-h-96 overflow-y-auto space-y-2">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            Found {filtered.length} matching shoes
          </p>

          {filtered.map((p) => (
            <div
              key={p.id}
              onClick={() => {
                onSelectProduct(p);
                onClose();
              }}
              className="flex items-center gap-4 p-3 bg-white hover:bg-[#F9F9F9] border border-gray-100 hover:border-gray-300 transition-all cursor-pointer group"
            >
              <img
                src={p.image}
                alt={p.name}
                referrerPolicy="no-referrer"
                className="w-12 h-12 object-cover bg-gray-100"
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="serif font-bold text-[#111111] text-xs group-hover:text-[#D4AF37] transition-colors truncate">
                    {p.name}
                  </h4>
                  <span className="text-[9px] font-bold uppercase tracking-wider bg-[#111111] text-white px-1.5 py-0.5">
                    {p.category}
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 truncate mt-0.5">{p.subtitle}</p>
              </div>

              <div className="text-right flex items-center gap-3">
                <span className="font-bold text-[#111111] text-xs">${p.price}</span>
                <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#111111] group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
