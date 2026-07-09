import React, { useState } from 'react';
import { X, ShoppingBag, Star, Shield, Award, Calendar, Sparkles } from 'lucide-react';
import { Product, Language } from '../types';
import { translations } from '../data/translations';

interface ProductDetailsModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onAddToCart: (product: Product, option: string) => void;
}

export default function ProductDetailsModal({
  product,
  isOpen,
  onClose,
  lang,
  onAddToCart,
}: ProductDetailsModalProps) {
  if (!isOpen || !product) return null;

  const t = translations[lang];
  const isRtl = lang === 'ar';
  
  const options = product.volumeOrSize || [];
  const [selectedOption, setSelectedOption] = useState(options[0] || '');
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product, selectedOption);
    }
    onClose();
  };

  const activeNotes = isRtl ? product.notesAr : product.notes;

  return (
    <div
      id="product-details-modal"
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="relative bg-neutral-900 border border-neutral-800 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-none">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} z-10 p-2 bg-black/60 hover:bg-amber-500 hover:text-neutral-950 text-white rounded-full transition-colors`}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Left Side: Product Images */}
        <div className="w-full md:w-1/2 bg-neutral-950 flex items-center justify-center relative min-h-[300px] md:min-h-0">
          <img
            src={product.image}
            alt={lang === 'en' ? product.name : product.nameAr}
            className="w-full h-full object-cover max-h-[40vh] md:max-h-[600px]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 to-transparent"></div>
        </div>

        {/* Right Side: Product Details & Controls */}
        <div className={`w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between max-h-[50vh] md:max-h-[600px] ${isRtl ? 'text-right' : 'text-left'}`}>
          <div>
            {/* Category Tag */}
            <span className="text-xs font-mono tracking-widest text-amber-500 uppercase font-medium block mb-2">
              {product.categoryAr}
            </span>
            
            {/* Product Name */}
            <h2 className="text-2xl sm:text-3xl font-extralight text-white tracking-wide mb-3">
              {lang === 'en' ? product.name : product.nameAr}
            </h2>

            {/* Ratings Summary */}
            <div className={`flex items-center space-x-2 space-x-reverse mb-4 ${isRtl ? 'justify-start' : 'justify-start'}`}>
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                    className="stroke-[1.5]"
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-white">{product.rating}</span>
              <span className="text-xs text-neutral-500 font-mono">({product.reviewsCount} {lang === 'en' ? 'reviews' : 'تقييم'})</span>
            </div>

            {/* Price tag */}
            <div className="mb-6 flex items-baseline">
              <span className="text-3xl font-mono font-extrabold text-amber-400">
                {product.price}
              </span>
              <span className="text-sm font-semibold text-neutral-400 ms-1.5 uppercase">
                {t.kwd}
              </span>
            </div>

            {/* Description */}
            <p className="text-neutral-300 text-sm leading-relaxed font-light mb-6">
              {lang === 'en' ? product.description : product.descriptionAr}
            </p>

            {/* Fragrance Pyramid Notes (If Fragrance/Oud) */}
            {activeNotes && (
              <div className="mb-6 bg-neutral-950/50 rounded-xl p-4 border border-neutral-850">
                <h4 className="text-xs font-semibold tracking-wider text-neutral-300 mb-3 flex items-center gap-1.5 uppercase">
                  <Sparkles size={12} className="text-amber-500" />
                  <span>{t.productDetails.notes}</span>
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between border-b border-neutral-900 pb-1.5">
                    <span className="text-neutral-500">{t.productDetails.topNotes}:</span>
                    <span className="text-neutral-200 text-right font-medium">{activeNotes.top}</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-900 pb-1.5">
                    <span className="text-neutral-500">{t.productDetails.middleNotes}:</span>
                    <span className="text-neutral-200 text-right font-medium">{activeNotes.middle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">{t.productDetails.baseNotes}:</span>
                    <span className="text-neutral-200 text-right font-medium">{activeNotes.base}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Size / Volume Selectors */}
            {options.length > 0 && (
              <div className="mb-6">
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block mb-2">
                  {t.productDetails.volume}
                </span>
                <div className="flex flex-wrap gap-2">
                  {options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedOption(opt)}
                      className={`px-4 py-2 text-xs font-medium rounded-lg border transition-all ${
                        selectedOption === opt
                          ? 'border-amber-500 bg-amber-500/10 text-amber-400'
                          : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="border-t border-neutral-850 pt-6 mt-6">
            <div className={`flex items-center gap-4 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              
              {/* Quantity Increment */}
              <div className="flex items-center border border-neutral-800 bg-neutral-950 rounded-lg p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-neutral-400 hover:text-white transition-colors font-mono"
                >
                  -
                </button>
                <span className="px-3 text-sm text-white font-mono font-bold min-w-[20px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-neutral-400 hover:text-white transition-colors font-mono"
                >
                  +
                </button>
              </div>

              {/* Add to Cart Primary Button */}
              <button
                onClick={handleAdd}
                className="flex-grow py-3.5 px-6 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold rounded-lg transition-colors flex items-center justify-center space-x-2 space-x-reverse"
              >
                <ShoppingBag size={18} />
                <span>{t.addToCart}</span>
              </button>
            </div>

            {/* Brand authentic tag */}
            <div className={`mt-4 flex items-center gap-1.5 text-[10px] text-neutral-500 ${isRtl ? 'justify-end' : 'justify-start'}`}>
              <Shield size={12} className="text-amber-500/60" />
              <span>{t.productDetails.certifiedAuthentic}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
