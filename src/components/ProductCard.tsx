import React from 'react';
import { Eye, ShoppingBag, Star, Sparkles } from 'lucide-react';
import { Product, Language } from '../types';
import { translations } from '../data/translations';

interface ProductCardProps {
  product: Product;
  lang: Language;
  onAddToCart: (product: Product, option: string) => void;
  onQuickView: (product: Product) => void;
  key?: React.Key;
}

export default function ProductCard({
  product,
  lang,
  onAddToCart,
  onQuickView,
}: ProductCardProps) {
  const t = translations[lang];
  const isRtl = lang === 'ar';

  const defaultOption = product.volumeOrSize ? product.volumeOrSize[0] : '';

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative bg-neutral-900 border border-neutral-800 hover:border-amber-500/30 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col h-full"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-[4/5] w-full bg-neutral-950 overflow-hidden">
        
        {/* Subtle premium gradient layer */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity"></div>
        
        <img
          src={product.image}
          alt={lang === 'en' ? product.name : product.nameAr}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
        />

        {/* Featured Badges / Tags */}
        {product.isFeatured && (
          <div className={`absolute top-3 ${isRtl ? 'right-3' : 'left-3'} z-20 flex items-center space-x-1 space-x-reverse bg-amber-500/90 text-neutral-950 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider`}>
            <Sparkles size={10} />
            <span>{lang === 'en' ? 'LIMITED' : 'حصري'}</span>
          </div>
        )}

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
          <button
            onClick={() => onQuickView(product)}
            className="p-3 bg-white hover:bg-amber-400 text-neutral-950 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all"
            title={t.quickView}
          >
            <Eye size={18} className="stroke-[2.2]" />
          </button>
          
          <button
            onClick={() => onAddToCart(product, defaultOption)}
            className="p-3 bg-amber-500 hover:bg-amber-400 text-neutral-950 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all"
            title={t.addToCart}
          >
            <ShoppingBag size={18} className="stroke-[2.2]" />
          </button>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow">
        <span className="text-[10px] font-mono tracking-[0.2em] text-amber-500/90 uppercase mb-1.5 block">
          {lang === 'en' ? product.categoryAr : product.categoryAr}
        </span>
        
        <h3 className="text-base font-medium text-white group-hover:text-amber-400 transition-colors line-clamp-1 mb-1.5">
          {lang === 'en' ? product.name : product.nameAr}
        </h3>

        {/* Star Ratings */}
        <div className="flex items-center space-x-1 space-x-reverse mb-3">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                className="stroke-[1.5]"
              />
            ))}
          </div>
          <span className="text-[10px] text-neutral-500 font-mono">({product.reviewsCount})</span>
        </div>

        {/* Bottom Price and Quick Add */}
        <div className="mt-auto pt-3 border-t border-neutral-850 flex items-center justify-between">
          <div>
            <span className="text-lg font-mono font-bold text-white">
              {product.price}
            </span>
            <span className="text-xs text-amber-500 font-medium ms-1">
              {t.kwd}
            </span>
          </div>

          <button
            onClick={() => onAddToCart(product, defaultOption)}
            className="text-xs font-semibold text-neutral-300 hover:text-amber-400 transition-colors flex items-center gap-1 sm:opacity-0 group-hover:opacity-100"
          >
            <ShoppingBag size={14} />
            <span>{t.addToCart}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
