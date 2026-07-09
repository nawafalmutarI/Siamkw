import React, { useState, useEffect } from 'react';
import { ShoppingBag, Globe, Menu, X, Search, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  cartCount: number;
  onOpenCart: () => void;
  onNavigateToSection: (section: string) => void;
  activeSection: string;
}

export default function Navbar({
  lang,
  setLang,
  cartCount,
  onOpenCart,
  onNavigateToSection,
  activeSection,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const t = translations[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (section: string) => {
    onNavigateToSection(section);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-neutral-900/90 backdrop-blur-md shadow-lg border-b border-neutral-800 py-3'
          : 'bg-gradient-to-b from-black/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* Mobile Menu Toggle (Left on LTR, Right on RTL) */}
          <div className="flex md:hidden items-center">
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-amber-400 p-2 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Navigation Links - Desktop Left (RTL Right) */}
          <nav
            id="desktop-nav"
            className={`hidden md:flex items-center space-x-8 ${
              isRtl ? 'space-x-reverse' : ''
            }`}
          >
            <button
              onClick={() => handleNavClick('hero')}
              className={`text-sm font-medium tracking-wide uppercase transition-colors ${
                activeSection === 'hero' ? 'text-amber-400' : 'text-neutral-300 hover:text-white'
              }`}
            >
              {t.home}
            </button>
            <button
              onClick={() => handleNavClick('shop')}
              className={`text-sm font-medium tracking-wide uppercase transition-colors ${
                activeSection === 'shop' ? 'text-amber-400' : 'text-neutral-300 hover:text-white'
              }`}
            >
              {t.shop}
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`text-sm font-medium tracking-wide uppercase transition-colors ${
                activeSection === 'about' ? 'text-amber-400' : 'text-neutral-300 hover:text-white'
              }`}
            >
              {t.about}
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`text-sm font-medium tracking-wide uppercase transition-colors ${
                activeSection === 'contact' ? 'text-amber-400' : 'text-neutral-300 hover:text-white'
              }`}
            >
              {t.contact}
            </button>
          </nav>

          {/* Logo - Centered for ultimate prestige symmetry */}
          <div className="flex-grow flex justify-center items-center md:absolute md:left-1/2 md:-translate-x-1/2">
            <button
              onClick={() => handleNavClick('hero')}
              className="flex flex-col items-center group focus:outline-none"
            >
              <span className="text-3xl font-light tracking-[0.25em] text-white font-sans group-hover:text-amber-400 transition-colors duration-300">
                {t.brandName}
              </span>
              <span className="text-[9px] font-medium tracking-[0.5em] text-amber-500/90 -mt-1 uppercase">
                {t.brandSubtitle}
              </span>
            </button>
          </div>

          {/* Actions - Right (RTL Left) */}
          <div className={`flex items-center space-x-4 ${isRtl ? 'space-x-reverse' : ''}`}>
            
            {/* Language Switcher */}
            <button
              id="lang-toggle-btn"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="flex items-center space-x-1 text-neutral-300 hover:text-amber-400 transition-colors px-2 py-1 rounded-md border border-neutral-800 hover:border-amber-500/30 bg-neutral-950/40 text-xs font-mono"
            >
              <Globe size={14} />
              <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
            </button>

            {/* Cart Icon */}
            <button
              id="cart-toggle-btn"
              onClick={onOpenCart}
              className="relative p-2 text-neutral-300 hover:text-amber-400 transition-all focus:outline-none"
              aria-label="View Cart"
            >
              <ShoppingBag size={22} className="stroke-[1.75]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-neutral-950 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-neutral-950/95 backdrop-blur-lg border-b border-neutral-800">
          <div className={`px-4 pt-4 pb-6 space-y-4 flex flex-col ${isRtl ? 'items-end text-right' : 'items-start text-left'}`}>
            <button
              onClick={() => handleNavClick('hero')}
              className={`w-full py-2 text-lg font-medium border-b border-neutral-900 ${
                activeSection === 'hero' ? 'text-amber-400' : 'text-neutral-300'
              }`}
            >
              {t.home}
            </button>
            <button
              onClick={() => handleNavClick('shop')}
              className={`w-full py-2 text-lg font-medium border-b border-neutral-900 ${
                activeSection === 'shop' ? 'text-amber-400' : 'text-neutral-300'
              }`}
            >
              {t.shop}
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`w-full py-2 text-lg font-medium border-b border-neutral-900 ${
                activeSection === 'about' ? 'text-amber-400' : 'text-neutral-300'
              }`}
            >
              {t.about}
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`w-full py-2 text-lg font-medium ${
                activeSection === 'contact' ? 'text-amber-400' : 'text-neutral-300'
              }`}
            >
              {t.contact}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
