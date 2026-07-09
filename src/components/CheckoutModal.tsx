import React, { useState } from 'react';
import { X, CreditCard, ShoppingBag, ShieldCheck } from 'lucide-react';
import { Language, CartItem, ShippingAddress } from '../types';
import { translations } from '../data/translations';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  lang: Language;
  onCheckoutSuccess: (orderId: string, address: ShippingAddress, finalTotal: number, method: string) => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  lang,
  onCheckoutSuccess,
}: CheckoutModalProps) {
  if (!isOpen) return null;

  const t = translations[lang];
  const isRtl = lang === 'ar';

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingCost = subtotal >= 30 ? 0 : 2;
  const total = subtotal + shippingCost;

  const [address, setAddress] = useState<ShippingAddress>({
    fullName: '',
    phone: '',
    area: '',
    block: '',
    street: '',
    houseNumber: '',
    additionalDetails: ''
  });

  const [paymentMethod, setPaymentMethod] = useState<'knet' | 'card'>('knet');
  const [processing, setProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate payment processor (1.8 seconds)
    setTimeout(() => {
      const generatedId = `SIAM-${Math.floor(100000 + Math.random() * 900000)}`;
      onCheckoutSuccess(
        generatedId,
        address,
        total,
        paymentMethod === 'knet' ? 'KNET Local' : 'Credit Card Visa/MC'
      );
      setProcessing(false);
    }, 1800);
  };

  return (
    <div
      id="checkout-modal-overlay"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div
        id="checkout-modal-container"
        className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} p-2 hover:bg-neutral-800 text-neutral-400 hover:text-white rounded-full transition-colors`}
          disabled={processing}
        >
          <X size={18} />
        </button>

        {processing ? (
          /* Processing screen */
          <div className="h-[400px] flex flex-col items-center justify-center text-center space-y-6">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 border-4 border-amber-500/10 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-t-amber-500 rounded-full animate-spin"></div>
            </div>
            <div>
              <h3 className="text-xl font-light text-white">
                {paymentMethod === 'knet' ? 'Connecting KNET Local Portal...' : 'Authorizing Card Details...'}
              </h3>
              <p className="text-xs text-neutral-500 font-mono mt-1">
                Please do not close this window. Secure SSL payment in progress...
              </p>
            </div>
          </div>
        ) : (
          /* Main Checkout Form */
          <form onSubmit={handleSubmit} className={`space-y-6 ${isRtl ? 'text-right' : 'text-left'}`}>
            <div>
              <h2 className="text-2xl font-light text-white tracking-wide flex items-center gap-2">
                <ShoppingBag className="text-amber-500" size={22} />
                <span>{t.checkoutForm.title}</span>
              </h2>
              <p className="text-xs text-neutral-400 mt-1">
                {t.freeShippingNotice}
              </p>
            </div>

            {/* Grid 2-columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Delivery Details */}
              <div className="space-y-4">
                <h3 className="text-xs font-semibold text-amber-500 uppercase tracking-widest border-b border-neutral-800 pb-2">
                  {t.checkoutForm.shippingDetails}
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] text-neutral-400 mb-1">{t.checkoutForm.fullname}</label>
                    <input
                      type="text"
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                      value={address.fullName}
                      onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-neutral-400 mb-1">{t.checkoutForm.phone}</label>
                    <input
                      type="tel"
                      placeholder="+965"
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                      value={address.phone}
                      onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-neutral-400 mb-1">{t.checkoutForm.area}</label>
                      <input
                        type="text"
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                        value={address.area}
                        onChange={(e) => setAddress({ ...address, area: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-neutral-400 mb-1">{t.checkoutForm.block}</label>
                      <input
                        type="text"
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                        value={address.block}
                        onChange={(e) => setAddress({ ...address, block: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-neutral-400 mb-1">{t.checkoutForm.street}</label>
                      <input
                        type="text"
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                        value={address.street}
                        onChange={(e) => setAddress({ ...address, street: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-neutral-400 mb-1">{t.checkoutForm.house}</label>
                      <input
                        type="text"
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                        value={address.houseNumber}
                        onChange={(e) => setAddress({ ...address, houseNumber: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-neutral-400 mb-1">{t.checkoutForm.additional}</label>
                    <input
                      type="text"
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                      value={address.additionalDetails}
                      onChange={(e) => setAddress({ ...address, additionalDetails: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Payment Methods & Invoice */}
              <div className="space-y-4 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="text-xs font-semibold text-amber-500 uppercase tracking-widest border-b border-neutral-800 pb-2">
                    {t.checkoutForm.paymentMethod}
                  </h3>

                  {/* Payment selections */}
                  <div className="grid grid-cols-1 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('knet')}
                      className={`p-3 rounded-xl border flex items-center gap-3 justify-between text-xs transition-all ${
                        paymentMethod === 'knet'
                          ? 'bg-amber-500/10 border-amber-500 text-white'
                          : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-5 rounded bg-indigo-600 text-[8px] font-bold text-white font-mono flex items-center justify-center">KNET</div>
                        <span className="font-semibold text-white">{t.checkoutForm.knet}</span>
                      </div>
                      <span className="text-[10px] text-neutral-500">Local Bank Debit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-3 rounded-xl border flex items-center gap-3 justify-between text-xs transition-all ${
                        paymentMethod === 'card'
                          ? 'bg-amber-500/10 border-amber-500 text-white'
                          : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <CreditCard size={16} className="text-amber-500" />
                        <span className="font-semibold text-white">{t.checkoutForm.creditCard}</span>
                      </div>
                      <span className="text-[10px] text-neutral-500">Visa / Mastercard</span>
                    </button>
                  </div>

                  {/* KNET Portal Details simulation if active */}
                  {paymentMethod === 'knet' && (
                    <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-850 space-y-1.5 text-[11px] text-neutral-400">
                      <p className="font-bold text-neutral-300">⚡ KNET Fast-Path checkout enabled</p>
                      <p>You will be securely redirected to the KNET gateway portal. Standard charges: 0.000 KWD.</p>
                    </div>
                  )}

                  {/* Card fields if active */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-2 mt-2 p-3 bg-neutral-950 rounded-lg border border-neutral-850">
                      <input
                        type="text"
                        placeholder="Card Number (•••• •••• •••• ••••)"
                        className="w-full bg-neutral-900 border border-neutral-800 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none"
                        required
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full bg-neutral-900 border border-neutral-800 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none"
                          required
                        />
                        <input
                          type="text"
                          placeholder="CVV"
                          className="w-full bg-neutral-900 border border-neutral-800 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none"
                          required
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Subtotals & Trigger */}
                <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-850 space-y-4">
                  <div className="space-y-1 text-xs font-mono">
                    <div className="flex justify-between text-neutral-400">
                      <span>{t.applePay.subtotal}:</span>
                      <span className="text-white">{subtotal} {t.kwd}</span>
                    </div>
                    <div className="flex justify-between text-neutral-400 pb-1 border-b border-neutral-850">
                      <span>{t.applePay.shippingPrice}:</span>
                      <span>{shippingCost === 0 ? (lang === 'en' ? 'FREE' : 'مجاني') : `${shippingCost} ${t.kwd}`}</span>
                    </div>
                    <div className="flex justify-between text-sm font-semibold pt-1">
                      <span className="text-amber-500 font-sans tracking-wide uppercase font-bold">{t.applePay.total}:</span>
                      <span className="text-white text-base font-bold">{total} {t.kwd}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 rounded-lg font-bold text-xs transition-colors flex items-center justify-center gap-1.5 uppercase"
                  >
                    <span>{t.checkoutForm.placeOrder}</span>
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-neutral-500">
                    <ShieldCheck size={12} className="text-green-500" />
                    <span>Secure SSL Encrypted Gateway</span>
                  </div>
                </div>

              </div>

            </div>
          </form>
        )}

      </div>
    </div>
  );
}
