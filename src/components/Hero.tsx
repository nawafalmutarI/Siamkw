import React from 'react';
import { ArrowDown, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface HeroProps {
  lang: Language;
  onExploreClick: () => void;
}

export default function Hero({ lang, onExploreClick }: HeroProps) {
  const t = translations[lang];
  const isRtl = lang === 'ar';

  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden"
    >
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=1600"
          alt="Siam Premium Oud Wood"
          className="w-full h-full object-cover object-center opacity-45 scale-105 animate-[pulse_8s_infinite] transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-black/90"></div>
        <div className="absolute inset-0 bg-radial-vignette opacity-80"></div>
      </div>

      {/* Floating Sparkles and Subtle Ambient Lighting */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-neutral-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-12 flex flex-col items-center">
        
        {/* Elite Badge */}
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-full text-amber-400 text-xs font-medium tracking-[0.15em] mb-8 animate-fade-in uppercase">
          <Sparkles size={12} className="text-amber-400 animate-spin-slow" />
          <span>Siamkw Luxury Collection 2026</span>
        </div>

        {/* Elegant Display Typography */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extralight tracking-[0.1em] text-white leading-tight mb-6 max-w-4xl">
          {lang === 'en' ? (
            <>
              Elevate Your <span className="font-semibold text-amber-400 tracking-wide block sm:inline">Signature Presence</span>
            </>
          ) : (
            <>
              ارتقِ بـ <span className="font-semibold text-amber-400 tracking-wide block sm:inline">حضورك الخاص</span> والفاخر
            </>
          )}
        </h1>

        <p className="text-neutral-300 text-base sm:text-xl max-w-2xl font-light tracking-wide leading-relaxed mb-12">
          {t.featuredSubtitle}
        </p>

        {/* Call to Actions */}
        <div className={`flex flex-col sm:flex-row items-center gap-4 mb-16 w-full max-w-md justify-center ${isRtl ? 'sm:flex-row-reverse' : ''}`}>
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-400 text-neutral-950 rounded-full font-semibold tracking-wide shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <span>{lang === 'en' ? 'Shop Exclusive' : 'تسوق الحصري الآن'}</span>
          </button>
          
          <button
            onClick={() => {
              const el = document.getElementById('about');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/5 text-white border border-neutral-700 hover:border-white rounded-full font-medium tracking-wide transition-all duration-300 flex items-center justify-center"
          >
            <span>{t.about}</span>
          </button>
        </div>

        {/* Trust Badges Bar */}
        <div className={`grid grid-cols-3 gap-4 max-w-2xl w-full border-t border-neutral-900 pt-8 text-center text-[11px] sm:text-xs text-neutral-400 tracking-wide ${isRtl ? 'dir-rtl' : ''}`}>
          <div className="flex flex-col items-center">
            <ShieldCheck size={18} className="text-amber-500/80 mb-2" />
            <span className="font-medium text-neutral-200">{lang === 'en' ? '100% Original Products' : 'منتجات أصلية 100٪'}</span>
            <span className="text-[10px] text-neutral-500">{lang === 'en' ? 'Siam Authentic Guarantee' : 'ضمان أصالة سيام المعتمد'}</span>
          </div>
          <div className="flex flex-col items-center border-x border-neutral-900 px-2">
            <Zap size={18} className="text-amber-500/80 mb-2" />
            <span className="font-medium text-neutral-200">{lang === 'en' ? '24hr Express Delivery' : 'توصيل سريع خلال 24 ساعة'}</span>
            <span className="text-[10px] text-neutral-500">{lang === 'en' ? 'All regions of Kuwait' : 'لكافة مناطق ودواوين الكويت'}</span>
          </div>
          <div className="flex flex-col items-center">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg"
              alt="Apple Pay"
              className="h-4 filter invert opacity-80 mb-2.5"
            />
            <span className="font-medium text-neutral-200">{lang === 'en' ? 'Direct Apple Pay' : 'دفع فوري بـ Apple Pay'}</span>
            <span className="text-[10px] text-neutral-500">{lang === 'en' ? 'One-Click Secure Checkout' : 'كبسة زر واحدة آمنة بالكامل'}</span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 pointer-events-none opacity-50 hover:opacity-100 transition-opacity">
          <span className="text-[9px] font-mono tracking-[0.3em] uppercase text-neutral-500">
            {lang === 'en' ? 'Scroll to explore' : 'اسحب لأسفل للاستكشاف'}
          </span>
          <ArrowDown size={14} className="text-amber-500 animate-bounce" />
        </div>

      </div>
    </section>
  );
}
