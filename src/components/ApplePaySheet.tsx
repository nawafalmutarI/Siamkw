import React, { useState } from 'react';
import { X, Check, ShieldCheck, MapPin, CreditCard, ChevronRight, Phone, Mail, User, Fingerprint } from 'lucide-react';
import { Language, CartItem, ShippingAddress, PaymentStep } from '../types';
import { translations } from '../data/translations';

interface ApplePaySheetProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  lang: Language;
  onPaymentSuccess: (orderId: string, address: ShippingAddress, finalTotal: number, method: string) => void;
}

export default function ApplePaySheet({
  isOpen,
  onClose,
  cartItems,
  lang,
  onPaymentSuccess,
}: ApplePaySheetProps) {
  if (!isOpen) return null;

  const t = translations[lang];
  const isRtl = lang === 'ar';

  // Subtotal Calculation
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  // Shipping Method States
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const shippingCost = shippingMethod === 'express' ? 3 : (subtotal >= 30 ? 0 : 2);
  const total = subtotal + shippingCost;

  // Address State
  const [address, setAddress] = useState<ShippingAddress>({
    fullName: 'Nawaf Al-Mutairi',
    phone: '+965 9912 3456',
    area: 'Salmiya',
    block: '4',
    street: 'Hamad Al-Mubarak St',
    houseNumber: '12B',
    additionalDetails: 'Apt 3, Floor 1'
  });

  const [editingAddress, setEditingAddress] = useState(false);
  const [tempAddress, setTempAddress] = useState<ShippingAddress>({ ...address });

  // Payment State Sequence: 'idle' -> 'authenticating' -> 'processing' -> 'success'
  const [paymentStep, setPaymentStep] = useState<PaymentStep>('idle');

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    setAddress(tempAddress);
    setEditingAddress(false);
  };

  const startPaymentSimulation = () => {
    // 1. Authenticating
    setPaymentStep('authenticating');
    
    // 2. Processing (after 1.2s)
    setTimeout(() => {
      setPaymentStep('processing');
      
      // 3. Success (after 1.5s)
      setTimeout(() => {
        setPaymentStep('success');
        
        // 4. Finalize order and pass up (after 1.5s)
        setTimeout(() => {
          const generatedId = `SIAM-${Math.floor(100000 + Math.random() * 900000)}`;
          onPaymentSuccess(generatedId, address, total, 'Apple Pay');
        }, 1500);

      }, 1500);

    }, 1200);
  };

  return (
    <div
      id="apple-pay-sheet-backdrop"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        id="apple-pay-sheet-container"
        className="w-full max-w-lg bg-[#121212] border border-[#2d2d2d] rounded-2xl overflow-hidden shadow-2xl text-white flex flex-col max-h-[90vh]"
      >
        
        {/* Render Step-Specific Views */}
        {paymentStep === 'idle' ? (
          <>
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#2d2d2d] flex items-center justify-between">
              <button
                onClick={onClose}
                className="text-xs font-semibold text-[#8e8e93] hover:text-white transition-colors"
              >
                {t.applePay.cancel}
              </button>
              
              <div className="flex items-center space-x-1.5">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg"
                  alt="Apple Pay"
                  className="h-5 filter invert"
                />
              </div>

              <div className="w-10"></div> {/* Spacer for symmetry */}
            </div>

            {/* Content Drawer / Lists */}
            <div className="flex-grow overflow-y-auto p-5 space-y-4">
              
              {/* Card Row */}
              <div className={`p-4 bg-[#1c1c1e] rounded-xl border border-[#2d2d2d] flex items-center justify-between ${isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}>
                <div>
                  <p className="text-[10px] font-bold tracking-widest text-[#8e8e93] uppercase mb-1">{t.applePay.card}</p>
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-6 bg-gradient-to-br from-indigo-600 to-indigo-800 rounded flex items-center justify-center font-bold text-[9px] tracking-wider font-mono shadow">
                      KNET
                    </div>
                    <div>
                      <p className="text-sm font-semibold">NBK KNET Multi-Currency</p>
                      <p className="text-[11px] text-[#8e8e93] font-mono">•••• •••• •••• 7090</p>
                    </div>
                  </div>
                </div>
                <CreditCard className="text-[#8e8e93]" size={16} />
              </div>

              {/* Shipping Address Row */}
              <div className={`p-4 bg-[#1c1c1e] rounded-xl border border-[#2d2d2d] ${isRtl ? 'text-right' : 'text-left'}`}>
                <div className={`flex items-center justify-between mb-1.5 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  <p className="text-[10px] font-bold tracking-widest text-[#8e8e93] uppercase">{t.applePay.shipping}</p>
                  <button
                    onClick={() => {
                      setTempAddress({ ...address });
                      setEditingAddress(!editingAddress);
                    }}
                    className="text-xs font-bold text-amber-500 hover:text-amber-400"
                  >
                    {editingAddress ? t.applePay.cancel : t.applePay.change}
                  </button>
                </div>

                {editingAddress ? (
                  <form onSubmit={handleSaveAddress} className="space-y-3 mt-3">
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder={t.checkoutForm.fullname}
                        className="w-full bg-[#2c2c2e] text-xs border border-[#3a3a3c] rounded px-2.5 py-1.5 focus:outline-none focus:border-amber-500"
                        value={tempAddress.fullName}
                        onChange={(e) => setTempAddress({ ...tempAddress, fullName: e.target.value })}
                        required
                      />
                      <input
                        type="text"
                        placeholder={t.checkoutForm.phone}
                        className="w-full bg-[#2c2c2e] text-xs border border-[#3a3a3c] rounded px-2.5 py-1.5 focus:outline-none focus:border-amber-500"
                        value={tempAddress.phone}
                        onChange={(e) => setTempAddress({ ...tempAddress, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder={t.checkoutForm.area}
                        className="w-full bg-[#2c2c2e] text-xs border border-[#3a3a3c] rounded px-2.5 py-1.5 focus:outline-none focus:border-amber-500"
                        value={tempAddress.area}
                        onChange={(e) => setTempAddress({ ...tempAddress, area: e.target.value })}
                        required
                      />
                      <input
                        type="text"
                        placeholder={t.checkoutForm.block}
                        className="w-full bg-[#2c2c2e] text-xs border border-[#3a3a3c] rounded px-2.5 py-1.5 focus:outline-none focus:border-amber-500"
                        value={tempAddress.block}
                        onChange={(e) => setTempAddress({ ...tempAddress, block: e.target.value })}
                        required
                      />
                      <input
                        type="text"
                        placeholder={t.checkoutForm.street}
                        className="w-full bg-[#2c2c2e] text-xs border border-[#3a3a3c] rounded px-2.5 py-1.5 focus:outline-none focus:border-amber-500"
                        value={tempAddress.street}
                        onChange={(e) => setTempAddress({ ...tempAddress, street: e.target.value })}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder={t.checkoutForm.house}
                        className="w-full bg-[#2c2c2e] text-xs border border-[#3a3a3c] rounded px-2.5 py-1.5 focus:outline-none focus:border-amber-500"
                        value={tempAddress.houseNumber}
                        onChange={(e) => setTempAddress({ ...tempAddress, houseNumber: e.target.value })}
                        required
                      />
                      <input
                        type="text"
                        placeholder={t.checkoutForm.additional}
                        className="w-full bg-[#2c2c2e] text-xs border border-[#3a3a3c] rounded px-2.5 py-1.5 focus:outline-none focus:border-amber-500"
                        value={tempAddress.additionalDetails || ''}
                        onChange={(e) => setTempAddress({ ...tempAddress, additionalDetails: e.target.value })}
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2 bg-amber-500 text-neutral-950 font-bold text-xs rounded transition-colors"
                    >
                      {t.applePay.saveAddress}
                    </button>
                  </form>
                ) : (
                  <div className={`flex items-start gap-3 mt-1 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    <MapPin className="text-[#8e8e93] shrink-0 mt-0.5" size={16} />
                    <div className="text-xs">
                      <p className="font-semibold text-white">{address.fullName} ({address.phone})</p>
                      <p className="text-[#8e8e93] mt-0.5">
                        {address.area}, Block {address.block}, St {address.street}, House {address.houseNumber}
                        {address.additionalDetails && `, ${address.additionalDetails}`}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Shipping Method Row */}
              <div className={`p-4 bg-[#1c1c1e] rounded-xl border border-[#2d2d2d] ${isRtl ? 'text-right' : 'text-left'}`}>
                <p className="text-[10px] font-bold tracking-widest text-[#8e8e93] uppercase mb-2">{t.applePay.method}</p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setShippingMethod('standard')}
                    className={`p-3 rounded-lg border text-xs font-medium text-left flex flex-col justify-between transition-all ${
                      shippingMethod === 'standard'
                        ? 'bg-[#2c2c2e] border-amber-500/80 text-white'
                        : 'bg-[#121212] border-transparent text-[#8e8e93] hover:border-[#2d2d2d]'
                    }`}
                  >
                    <span className="font-semibold text-white">{lang === 'en' ? 'Standard Express' : 'توصيل قياسي'}</span>
                    <span className="text-[10px] mt-1 text-[#8e8e93]">{lang === 'en' ? 'Within 24 Hours' : 'خلال 24 ساعة'}</span>
                    <span className="text-xs font-bold font-mono text-amber-500/95 mt-1">
                      {subtotal >= 30 ? (lang === 'en' ? 'FREE' : 'مجاني') : `2 ${t.kwd}`}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShippingMethod('express')}
                    className={`p-3 rounded-lg border text-xs font-medium text-left flex flex-col justify-between transition-all ${
                      shippingMethod === 'express'
                        ? 'bg-[#2c2c2e] border-amber-500/80 text-white'
                        : 'bg-[#121212] border-transparent text-[#8e8e93] hover:border-[#2d2d2d]'
                    }`}
                  >
                    <span className="font-semibold text-white">{lang === 'en' ? 'Same Day VIP' : 'توصيل عاجل VIP'}</span>
                    <span className="text-[10px] mt-1 text-[#8e8e93]">{lang === 'en' ? 'Within 4 Hours' : 'خلال 4 ساعات'}</span>
                    <span className="text-xs font-bold font-mono text-amber-500/95 mt-1">
                      3 {t.kwd}
                    </span>
                  </button>
                </div>
              </div>

              {/* Contact Info Row */}
              <div className={`p-4 bg-[#1c1c1e] rounded-xl border border-[#2d2d2d] flex items-center justify-between ${isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}>
                <div>
                  <p className="text-[10px] font-bold tracking-widest text-[#8e8e93] uppercase mb-1">{t.applePay.contact}</p>
                  <p className="text-xs font-semibold text-white">nawafalmutari709@gmail.com</p>
                  <p className="text-[11px] text-[#8e8e93] font-mono">{address.phone}</p>
                </div>
                <Mail className="text-[#8e8e93]" size={16} />
              </div>

              {/* Invoice Breakdown */}
              <div className="p-4 bg-[#1c1c1e] rounded-xl border border-[#2d2d2d] space-y-2 text-xs font-mono">
                <div className="flex justify-between text-[#8e8e93]">
                  <span>{t.applePay.subtotal}:</span>
                  <span className="text-white font-bold">{subtotal} {t.kwd}</span>
                </div>
                <div className="flex justify-between text-[#8e8e93] border-b border-[#2d2d2d] pb-2">
                  <span>{t.applePay.shippingPrice}:</span>
                  <span className="text-white font-bold">
                    {shippingCost === 0 ? (lang === 'en' ? 'FREE' : 'مجاني') : `${shippingCost} ${t.kwd}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold pt-1">
                  <span className="text-amber-500 font-sans tracking-wide uppercase font-bold">{t.applePay.total}:</span>
                  <span className="text-white text-base font-bold">{total} {t.kwd}</span>
                </div>
              </div>

            </div>

            {/* Apple Interactive Fingerprint Scanner Action */}
            <div className="p-5 border-t border-[#2d2d2d] bg-[#121212] flex flex-col items-center">
              <button
                type="button"
                onClick={startPaymentSimulation}
                className="w-full py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-bold rounded-xl flex items-center justify-center space-x-2.5 transition-all shadow-lg active:scale-[0.98]"
              >
                <Fingerprint size={22} className="animate-[pulse_1.5s_infinite] text-amber-500" />
                <span>{t.applePay.payAction}</span>
              </button>
              
              <div className="flex items-center gap-1 mt-3 text-[10px] text-neutral-500">
                <ShieldCheck size={12} className="text-green-500/80" />
                <span>{t.applePay.simulatedNotice}</span>
              </div>
            </div>
          </>
        ) : (
          /* Process authentications / loadings */
          <div className="p-8 sm:p-12 flex flex-col items-center justify-center text-center h-[500px]">
            {paymentStep === 'authenticating' && (
              <div className="space-y-6">
                <div className="relative w-20 h-20 mx-auto">
                  {/* Glowing Ring */}
                  <div className="absolute inset-0 border-4 border-amber-500/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-t-amber-500 border-r-amber-500 rounded-full animate-spin"></div>
                </div>
                <div>
                  <h3 className="text-xl font-light tracking-wide text-white">{t.applePay.processing}</h3>
                  <p className="text-xs text-neutral-500 font-mono mt-1">Connecting NBK Secure Gateway...</p>
                </div>
              </div>
            )}

            {paymentStep === 'processing' && (
              <div className="space-y-6">
                <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                  <div className="absolute inset-0 border-4 border-neutral-800 rounded-full animate-pulse"></div>
                  <Fingerprint size={40} className="text-amber-400 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xl font-light tracking-wide text-white">Completing Secure Transaction...</h3>
                  <p className="text-xs text-neutral-500 font-mono mt-1">Deducting {total} KWD</p>
                </div>
              </div>
            )}

            {paymentStep === 'success' && (
              <div className="space-y-6 animate-fade-in">
                <div className="w-20 h-20 mx-auto bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/20 scale-110 transition-transform">
                  <Check size={44} className="text-neutral-950 stroke-[3]" />
                </div>
                <div>
                  <h3 className="text-2xl font-light tracking-wide text-green-400">{t.applePay.success}</h3>
                  <p className="text-xs text-neutral-400 font-sans mt-1">
                    {lang === 'en' ? 'Invoice generated. Enjoy your Siam fragrance!' : 'تم إصدار الفاتورة. استمتع بعبير سيام الملكي!'}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
