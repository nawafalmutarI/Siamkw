import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Sparkles, Send, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface FooterProps {
  lang: Language;
}

export default function Footer({ lang }: FooterProps) {
  const t = translations[lang];
  const isRtl = lang === 'ar';

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer
      id="main-footer"
      className="bg-neutral-950 border-t border-neutral-900 text-neutral-400 py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Segment: Newsletter and Logo */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pb-12 border-b border-neutral-900">
          
          {/* Brand Info */}
          <div className={`space-y-4 ${isRtl ? 'text-right lg:col-span-1' : 'text-left lg:col-span-1'}`}>
            <div className="flex flex-col items-start">
              <span className="text-3xl font-light tracking-[0.25em] text-white">
                {t.brandName}
              </span>
              <span className="text-[10px] font-medium tracking-[0.5em] text-amber-500/90 -mt-1 uppercase">
                {t.brandSubtitle}
              </span>
            </div>
            <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-sm">
              {lang === 'en'
                ? 'Siamkw represents the finest level of olfactory craft and modest luxury in Kuwait, delivering unforgettable signature presence.'
                : 'تمثل علامة سيام أرقى مستويات الابتكار العطري والأزياء الفاخرة في الكويت، لنهدي حضوراً مميزاً لعملائنا النخبة.'}
            </p>
          </div>

          {/* Newsletter Box */}
          <div className={`lg:col-span-2 space-y-4 ${isRtl ? 'text-right' : 'text-left'}`}>
            <h4 className="text-sm font-semibold tracking-wider text-neutral-200 uppercase flex items-center gap-1.5 justify-start">
              <Sparkles size={14} className="text-amber-500" />
              <span>{t.footer.newsletter}</span>
            </h4>
            <p className="text-sm text-neutral-400 font-light">{t.footer.newsletterSub}</p>
            
            {subscribed ? (
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400 text-xs inline-block">
                {lang === 'en' ? 'Thank you! You have joined Siam Club.' : 'شكراً لك! تم انضمامك إلى قائمة سيام الخاصة بنجاح.'}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex max-w-md w-full bg-neutral-900 rounded-xl overflow-hidden border border-neutral-800 focus-within:border-amber-500/50">
                <input
                  type="email"
                  placeholder="nawaf@example.com"
                  className="bg-transparent text-xs text-white px-4 py-3 flex-grow focus:outline-none placeholder-neutral-600"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-400 text-neutral-950 px-5 flex items-center justify-center transition-colors"
                  aria-label="Subscribe"
                >
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Middle Segment: Links */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 py-12 ${isRtl ? 'text-right' : 'text-left'}`}>
          
          {/* Quick links */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-widest">{t.home}</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-amber-400 transition-colors"
                >
                  {t.home}
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-amber-400 transition-colors"
                >
                  {t.shop}
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-amber-400 transition-colors"
                >
                  {t.about}
                </button>
              </li>
            </ul>
          </div>

          {/* Customer service links */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-widest">{t.footer.customerCare}</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="hover:text-amber-400 cursor-pointer transition-colors">{t.footer.deliveryInfo}</span>
              </li>
              <li>
                <span className="hover:text-amber-400 cursor-pointer transition-colors">
                  {lang === 'en' ? 'Track My Order' : 'تتبع طلبي في الكويت'}
                </span>
              </li>
              <li>
                <span className="hover:text-amber-400 cursor-pointer transition-colors">
                  {lang === 'en' ? 'Privacy Policy' : 'سياسة الخصوصية والأمان'}
                </span>
              </li>
            </ul>
          </div>

          {/* Social connections */}
          <div className="space-y-4 col-span-2 md:col-span-2">
            <h5 className="text-xs font-bold text-white uppercase tracking-widest">{t.footer.contactUs}</h5>
            <div className="space-y-3 text-xs">
              
              <div className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                <MapPin size={14} className="text-amber-500 shrink-0" />
                <span>Salmiya Shopping District, Block 4, Kuwait City</span>
              </div>

              <div className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                <Phone size={14} className="text-amber-500 shrink-0" />
                <span className="font-mono">+965 2200 1234 (Siamkw Care)</span>
              </div>

              <div className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                <Instagram size={14} className="text-amber-500 shrink-0" />
                <span className="hover:text-amber-400 cursor-pointer">@siam.kw (Official IG)</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Segment: Copyright & Payments */}
        <div className={`pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${isRtl ? 'sm:flex-row-reverse' : ''}`}>
          
          <div className="text-center sm:text-left">
            <p>&copy; 2026 {t.footer.rights} Custom Domain Integrated.</p>
          </div>

          {/* Supported payment badges - highlighting Apple Pay & KNET specifically */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="px-3 py-1 bg-black text-white text-[11px] font-bold border border-neutral-850 rounded font-mono tracking-widest flex items-center gap-1">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg"
                alt="Apple Pay"
                className="h-3.5 filter invert"
              />
            </div>
            <div className="px-2 py-1 bg-indigo-950 text-indigo-400 text-[10px] font-extrabold border border-indigo-900/50 rounded font-mono">
              KNET
            </div>
            <div className="px-2 py-1 bg-neutral-900 text-neutral-300 text-[10px] font-bold border border-neutral-800 rounded font-mono">
              VISA
            </div>
            <div className="px-2 py-1 bg-neutral-900 text-neutral-300 text-[10px] font-bold border border-neutral-800 rounded font-mono">
              MASTERCARD
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}
