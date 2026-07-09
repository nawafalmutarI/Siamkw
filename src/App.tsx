import React, { useState, useEffect } from 'react';
import { Sparkles, ShoppingBag, ArrowRight, ShieldCheck, CheckCircle2, ChevronRight, Phone, MapPin, Instagram, Globe, SlidersHorizontal, Search, Send, FileText, Check } from 'lucide-react';

import { Product, CartItem, ShippingAddress, Language } from './types';
import { products, getProductsByCategory, getFeaturedProducts } from './data/products';
import { translations } from './data/translations';

// Component Imports
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import CartDrawer from './components/CartDrawer';
import ApplePaySheet from './components/ApplePaySheet';
import CheckoutModal from './components/CheckoutModal';
import Footer from './components/Footer';

export default function App() {
  // Global State - defaulting to 'ar' for customized Arab/Kuwaiti experience
  const [lang, setLang] = useState<Language>('ar');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  // Navigation Section State
  const [activeSection, setActiveSection] = useState('hero');

  // Modal checkout states
  const [applePayOpen, setApplePayOpen] = useState(false);
  const [standardCheckoutOpen, setStandardCheckoutOpen] = useState(false);
  
  // Post-purchase invoice data state
  const [orderSuccessData, setOrderSuccessData] = useState<{
    orderId: string;
    address: ShippingAddress;
    finalTotal: number;
    method: string;
    date: string;
  } | null>(null);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('siam_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }
  }, []);

  // Sync cart to localStorage
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('siam_cart', JSON.stringify(newCart));
  };

  // Scroll section detector
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero-section', 'shop', 'about', 'contact'];
      const scrollPos = window.scrollY + 160;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId === 'hero-section' ? 'hero' : sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = translations[lang];
  const isRtl = lang === 'ar';

  // Cart operations
  const handleAddToCart = (product: Product, option: string) => {
    const existingIndex = cart.findIndex(
      (item) => item.product.id === product.id && item.selectedOption === option
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += 1;
      saveCart(updated);
    } else {
      saveCart([...cart, { product, quantity: 1, selectedOption: option }]);
    }
    
    // Open cart drawer immediately to provide slick tactile feedback
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, option: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId, option);
      return;
    }
    const updated = cart.map((item) =>
      item.product.id === productId && item.selectedOption === option
        ? { ...item, quantity }
        : item
    );
    saveCart(updated);
  };

  const handleRemoveItem = (productId: string, option: string) => {
    const updated = cart.filter(
      (item) => !(item.product.id === productId && item.selectedOption === option)
    );
    saveCart(updated);
  };

  const handleClearCart = () => {
    saveCart([]);
    localStorage.removeItem('siam_cart');
  };

  // Triggers
  const handleOpenApplePay = () => {
    setCartOpen(false);
    setApplePayOpen(true);
  };

  const handleOpenStandardCheckout = () => {
    setCartOpen(false);
    setStandardCheckoutOpen(true);
  };

  // Successful payment routing
  const handleOrderConfirmed = (orderId: string, address: ShippingAddress, finalTotal: number, method: string) => {
    const formattedDate = new Date().toLocaleDateString(lang === 'ar' ? 'ar-KW' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    setOrderSuccessData({
      orderId,
      address,
      finalTotal,
      method,
      date: formattedDate
    });

    // Clear cart and close active checkout modals
    handleClearCart();
    setApplePayOpen(false);
    setStandardCheckoutOpen(false);
  };

  // Filter and search computation
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const nameMatch = lang === 'en' ? product.name : product.nameAr;
    const descMatch = lang === 'en' ? product.description : product.descriptionAr;
    
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      query === '' ||
      nameMatch.toLowerCase().includes(query) ||
      descMatch.toLowerCase().includes(query) ||
      product.categoryAr.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navigateToSection = (sectionId: string) => {
    const mapping: Record<string, string> = {
      hero: 'hero-section',
      shop: 'shop',
      about: 'about',
      contact: 'contact'
    };
    
    const target = mapping[sectionId];
    if (target) {
      const el = document.getElementById(target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(sectionId);
      }
    }
  };

  // Contact form submission state
  const [contactFormSubmitted, setContactFormSubmitted] = useState(false);
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactFormSubmitted(true);
    setTimeout(() => {
      setContactFormSubmitted(false);
      const form = e.target as HTMLFormElement;
      form.reset();
    }, 4000);
  };

  return (
    <div id="root-app-container" className={`min-h-screen bg-neutral-950 text-white selection:bg-amber-500 selection:text-neutral-950 font-sans ${isRtl ? 'dir-rtl' : 'dir-ltr'}`}>
      
      {/* Premium Sticky Navigation */}
      <Navbar
        lang={lang}
        setLang={setLang}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onNavigateToSection={navigateToSection}
        activeSection={activeSection}
      />

      {/* Hero Header */}
      <Hero lang={lang} onExploreClick={() => navigateToSection('shop')} />

      {/* MAIN LAYOUT SECTION */}
      <main className="relative z-10">

        {/* 1. SHOP SECTION */}
        <section id="shop" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-14">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-extralight tracking-wider text-white uppercase mb-4">
              {t.featuredTitle}
            </h2>
            <div className="w-16 h-[2px] bg-amber-500 mx-auto mb-5"></div>
            <p className="text-neutral-400 text-sm sm:text-base font-light">
              {lang === 'en'
                ? 'Discover our prestigious collections crafted with meticulous traditional methods and curated for the refined taste of Kuwait.'
                : 'اكتشف مجموعاتنا الفاخرة المحضرة بأساليب متوارثة فائقة الدقة والمنتقاة بعناية تامة لتلائم أصحاب الذوق الرفيع بالكويت.'}
            </p>
          </div>

          {/* Search & Filtering Utilities */}
          <div className="mb-12 space-y-6">
            
            {/* Bilingual Search Box */}
            <div className="max-w-md mx-auto relative">
              <input
                id="shop-search-input"
                type="text"
                placeholder={t.searchPlaceholder}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-full px-5 py-3 text-xs text-white focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 shadow-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className={`absolute top-3.5 text-neutral-500 ${isRtl ? 'left-4' : 'right-4'}`} size={16} />
            </div>

            {/* Premium Gold-styled Categories Bar */}
            <div className="flex flex-wrap items-center justify-center gap-2 border-y border-neutral-900/60 py-4 max-w-5xl mx-auto">
              {(['all', 'fragrance', 'oud_bakhoor', 'apparel', 'accessories'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${
                    selectedCategory === cat
                      ? 'bg-amber-500 text-neutral-950 font-bold shadow-lg shadow-amber-500/10'
                      : 'bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-850 border border-neutral-850'
                  }`}
                >
                  {t.categories[cat]}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-neutral-900/20 rounded-2xl border border-neutral-900 max-w-md mx-auto">
              <p className="text-neutral-500 text-sm font-light">
                {lang === 'en' ? 'No collections found matching your search.' : 'لم يتم العثور على أي منتجات تطابق بحثك.'}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="text-xs text-amber-500 hover:text-amber-400 font-semibold underline mt-2"
              >
                {lang === 'en' ? 'Clear Filters' : 'إعادة ضبط التصفية'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  lang={lang}
                  onAddToCart={handleAddToCart}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              ))}
            </div>
          )}
        </section>

        {/* 2. ABOUT US (STORY) SECTION */}
        <section id="about" className="py-24 bg-neutral-900/40 border-y border-neutral-900 scroll-mt-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              {/* Text Side */}
              <div className={`space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
                <span className="text-xs font-mono tracking-widest text-amber-500 uppercase block">
                  {lang === 'en' ? 'ESTABLISHED IN KUWAIT' : 'تأسست في أرض الكويت'}
                </span>
                <h2 className="text-3xl sm:text-5xl font-extralight text-white leading-tight">
                  {t.aboutUs.title}
                </h2>
                <div className="w-12 h-[2px] bg-amber-500"></div>

                <div className="space-y-4 text-neutral-300 text-sm sm:text-base font-light leading-relaxed">
                  <p>{t.aboutUs.text1}</p>
                  <p>{t.aboutUs.text2}</p>
                  <p>{t.aboutUs.text3}</p>
                </div>

                {/* Local Craftsmanship Stat Badge */}
                <div className={`grid grid-cols-2 gap-4 border-t border-neutral-800 pt-6 mt-8 ${isRtl ? 'text-right' : 'text-left'}`}>
                  <div>
                    <p className="text-3xl font-mono font-bold text-amber-400">100%</p>
                    <p className="text-xs text-neutral-400 font-medium">{lang === 'en' ? 'Kuwaiti Brand Ownership' : 'ملكية كويتية محلية'}</p>
                  </div>
                  <div>
                    <p className="text-3xl font-mono font-bold text-amber-400">24h</p>
                    <p className="text-xs text-neutral-400 font-medium">{lang === 'en' ? 'Local Dispatch Speed' : 'سرعة تلبية وتوصيل قياسية'}</p>
                  </div>
                </div>
              </div>

              {/* Graphic/Image Side */}
              <div className="relative group rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl aspect-[4/3] sm:aspect-[16/10] lg:aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=800"
                  alt="Siam Premium Oud Smoldering"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent"></div>
                <div className={`absolute bottom-6 ${isRtl ? 'right-6 text-right' : 'left-6 text-left'} z-10 p-4 bg-neutral-950/80 backdrop-blur-md border border-neutral-850 rounded-xl max-w-xs`}>
                  <p className="text-xs font-mono tracking-widest text-amber-500 uppercase font-bold mb-1">Our Formulation</p>
                  <p className="text-[11px] text-neutral-400 font-light">
                    {lang === 'en' ? 'Every scent is blended with premium organic Cambodian oils.' : 'يتم خلط كل نوتة بأجود زيوت العود الكمبودي العضوية.'}
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 3. CONTACT SECTION */}
        <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto scroll-mt-14">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl font-extralight text-white uppercase mb-4">
              {t.contact}
            </h2>
            <div className="w-12 h-[2px] bg-amber-500 mx-auto"></div>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
            {contactFormSubmitted ? (
              <div className="text-center py-12 space-y-4 animate-fade-in">
                <div className="w-16 h-16 bg-green-500/10 border border-green-500/30 text-green-400 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-green-500/5">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-xl font-medium text-white">
                  {lang === 'en' ? 'Message Received!' : 'وصلت رسالتك بنجاح!'}
                </h3>
                <p className="text-neutral-400 text-xs sm:text-sm max-w-sm mx-auto font-light leading-relaxed">
                  {lang === 'en'
                    ? 'Our Kuwait customer experience specialist will reach back to you via email or phone within 2 hours.'
                    : 'سيتواصل معك أخصائي العناية بالعملاء في الكويت عبر البريد الإلكتروني أو الهاتف خلال ساعتين كحد أقصى.'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className={`space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-neutral-400 mb-1.5">{t.checkoutForm.fullname}</label>
                    <input
                      type="text"
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/20"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-neutral-400 mb-1.5">{lang === 'en' ? 'Email Address' : 'البريد الإلكتروني'}</label>
                    <input
                      type="email"
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/20"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-neutral-400 mb-1.5">{lang === 'en' ? 'Inquiry Details' : 'تفاصيل الاستفسار أو الرسالة'}</label>
                  <textarea
                    rows={4}
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/20"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-neutral-950 rounded-lg font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-xl shadow-amber-500/10 uppercase"
                >
                  <Send size={14} />
                  <span>{lang === 'en' ? 'Send Message' : 'إرسال الرسالة الآن'}</span>
                </button>
              </form>
            )}
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <Footer lang={lang} />

      {/* DRAWERS & MODALS MOUNT STAGES */}

      {/* Quick View Modal */}
      <ProductDetailsModal
        product={quickViewProduct}
        isOpen={quickViewProduct !== null}
        onClose={() => setQuickViewProduct(null)}
        lang={lang}
        onAddToCart={handleAddToCart}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        lang={lang}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onTriggerApplePay={handleOpenApplePay}
        onTriggerStandardCheckout={handleOpenStandardCheckout}
      />

      {/* Apple Pay Sheet Modal */}
      <ApplePaySheet
        isOpen={applePayOpen}
        onClose={() => setApplePayOpen(false)}
        cartItems={cart}
        lang={lang}
        onPaymentSuccess={handleOrderConfirmed}
      />

      {/* Standard Checkout Modal */}
      <CheckoutModal
        isOpen={standardCheckoutOpen}
        onClose={() => setStandardCheckoutOpen(false)}
        cartItems={cart}
        lang={lang}
        onCheckoutSuccess={(id, addr, tot, meth) => handleOrderConfirmed(id, addr, tot, meth)}
      />

      {/* POST-PURCHASE INVOICE RECEIPT OVERLAY (Strictly professional confirmation of checkout fulfillment) */}
      {orderSuccessData && (
        <div
          id="invoice-receipt-overlay"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            id="invoice-receipt-container"
            className="w-full max-w-xl bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl text-white flex flex-col p-6 sm:p-10 animate-fade-in text-center relative"
          >
            
            {/* Confirmed Indicator */}
            <div className="w-16 h-16 bg-green-500/10 border border-green-500/30 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-500/5">
              <Check size={36} className="stroke-[2.5]" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-extralight text-white mb-2">
              {lang === 'en' ? 'Order Confirmed!' : 'تم تأكيد طلبك بنجاح!'}
            </h2>
            <p className="text-neutral-400 text-xs sm:text-sm font-light max-w-md mx-auto mb-8">
              {lang === 'en'
                ? 'Your secure transaction has processed correctly. An invoice receipt is available below and has been sent to your email.'
                : 'تمت معالجة معاملتك الآمنة بنجاح كامل. الفاتورة الرسمية متوفرة أدناه وقد تم إرسال نسخة منها لبريدك الإلكتروني.'}
            </p>

            {/* Official Looking Invoice Card */}
            <div className={`bg-neutral-950 border border-neutral-850 rounded-2xl p-5 sm:p-6 text-xs text-neutral-400 space-y-4 font-mono ${isRtl ? 'text-right' : 'text-left'}`}>
              
              <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
                <span className="font-sans text-neutral-500 font-bold tracking-wider text-[10px] uppercase">{lang === 'en' ? 'SIAM INVOICE' : 'فاتورة سيام المعتمدة'}</span>
                <span className="text-amber-500 font-bold">{orderSuccessData.orderId}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 border-b border-neutral-900 pb-3">
                <div>
                  <p className="text-neutral-500 font-sans mb-0.5 uppercase text-[9px] font-bold tracking-wider">{lang === 'en' ? 'DATE' : 'التاريخ والوقت'}</p>
                  <p className="text-neutral-200 font-semibold">{orderSuccessData.date}</p>
                </div>
                <div>
                  <p className="text-neutral-500 font-sans mb-0.5 uppercase text-[9px] font-bold tracking-wider">{lang === 'en' ? 'METHOD' : 'طريقة الدفع'}</p>
                  <p className="text-neutral-200 font-semibold">{orderSuccessData.method}</p>
                </div>
              </div>

              <div className="border-b border-neutral-900 pb-3">
                <p className="text-neutral-500 font-sans mb-0.5 uppercase text-[9px] font-bold tracking-wider">{lang === 'en' ? 'DELIVERY DESTINATION (KUWAIT)' : 'عنوان التوصيل (الكويت)'}</p>
                <p className="text-neutral-200 font-semibold">{orderSuccessData.address.fullName} ({orderSuccessData.address.phone})</p>
                <p className="text-[11px] text-neutral-400 mt-1">
                  {orderSuccessData.address.area}, Block {orderSuccessData.address.block}, St {orderSuccessData.address.street}, House {orderSuccessData.address.houseNumber}
                </p>
              </div>

              <div className="flex items-center justify-between text-sm font-sans font-bold text-white pt-1">
                <span>{lang === 'en' ? 'AMOUNT PAID' : 'الإجمالي المدفوع'}:</span>
                <span className="text-amber-400 font-mono text-base">{orderSuccessData.finalTotal} {t.kwd}</span>
              </div>

            </div>

            {/* Print or continue */}
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
              <button
                onClick={() => {
                  window.print();
                }}
                className="w-full sm:w-auto px-6 py-3 bg-neutral-800 hover:bg-neutral-750 text-white font-medium text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
              >
                <FileText size={14} />
                <span>{lang === 'en' ? 'Download PDF Invoice' : 'تحميل الفاتورة PDF'}</span>
              </button>
              
              <button
                onClick={() => setOrderSuccessData(null)}
                className="w-full sm:w-auto px-8 py-3 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs rounded-xl transition-all"
              >
                <span>{lang === 'en' ? 'Continue Shopping' : 'العودة للتسوق مجدداً'}</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
