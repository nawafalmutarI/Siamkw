import React from 'react';
import { X, Trash2, ShoppingBag, Truck, CreditCard } from 'lucide-react';
import { CartItem, Language } from '../types';
import { translations } from '../data/translations';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  lang: Language;
  onUpdateQuantity: (productId: string, option: string, quantity: number) => void;
  onRemoveItem: (productId: string, option: string) => void;
  onTriggerApplePay: () => void;
  onTriggerStandardCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  lang,
  onUpdateQuantity,
  onRemoveItem,
  onTriggerApplePay,
  onTriggerStandardCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const t = translations[lang];
  const isRtl = lang === 'ar';

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 30; // 30 KWD for Free delivery in Kuwait
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const awayFromFree = freeShippingThreshold - subtotal;

  return (
    <div
      id="cart-drawer-overlay"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end"
    >
      {/* Drawer Container */}
      <div
        id="cart-drawer-container"
        className={`w-full max-w-md bg-neutral-900 h-full flex flex-col justify-between shadow-2xl relative border-s border-neutral-800 ${
          isRtl ? 'order-first' : ''
        }`}
      >
        {/* Header */}
        <div className="p-5 border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center space-x-2 space-x-reverse">
            <ShoppingBag className="text-amber-500" size={20} />
            <h2 className="text-lg font-semibold text-white">{t.cart}</h2>
            <span className="text-xs bg-neutral-800 text-neutral-400 font-bold px-2.5 py-0.5 rounded-full font-mono">
              {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white rounded-full hover:bg-neutral-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        {cartItems.length > 0 && (
          <div className="bg-neutral-950/60 p-4 border-b border-neutral-850">
            <div className={`flex items-center gap-2 mb-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              <Truck size={16} className={isFreeShipping ? 'text-green-400' : 'text-amber-500'} />
              <p className="text-xs text-neutral-300">
                {isFreeShipping ? t.freeShippingMet : t.freeShippingNotice}
              </p>
            </div>
            
            {/* Progress bar */}
            {!isFreeShipping && (
              <div className="space-y-1">
                <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-amber-500 h-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                  ></div>
                </div>
                <p className={`text-[10px] text-neutral-500 ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t.awayFromFreeShipping(Number(awayFromFree.toFixed(1)))}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Items List */}
        <div className="flex-grow overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
              <div className="p-4 bg-neutral-950 rounded-full border border-neutral-800">
                <ShoppingBag size={36} className="text-neutral-600" />
              </div>
              <p className="text-neutral-400 text-sm">{t.cartEmpty}</p>
              <button
                onClick={onClose}
                className="text-xs font-semibold text-amber-500 hover:text-amber-400 underline"
              >
                {t.continueShopping}
              </button>
            </div>
          ) : (
            cartItems.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.selectedOption}-${idx}`}
                className={`flex gap-3 bg-neutral-950/40 border border-neutral-850 p-3 rounded-xl hover:border-neutral-800 transition-colors ${
                  isRtl ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {/* Thumb */}
                <div className="w-20 h-24 rounded-lg overflow-hidden bg-neutral-900 flex-shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Details */}
                <div className={`flex-grow flex flex-col justify-between ${isRtl ? 'text-right' : 'text-left'}`}>
                  <div>
                    <h4 className="text-sm font-medium text-white line-clamp-1">
                      {lang === 'en' ? item.product.name : item.product.nameAr}
                    </h4>
                    {item.selectedOption && (
                      <span className="text-[10px] text-amber-500/80 font-medium font-mono mt-0.5 inline-block">
                        {item.selectedOption}
                      </span>
                    )}
                  </div>

                  {/* Quantity and Price */}
                  <div className={`flex items-center justify-between mt-2 ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                    {/* Qty edit */}
                    <div className="flex items-center border border-neutral-800 bg-neutral-950 rounded-md p-0.5">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedOption, item.quantity - 1)}
                        className="px-2 py-0.5 text-neutral-400 hover:text-white transition-colors text-xs font-mono"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs text-white font-mono font-bold min-w-[16px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedOption, item.quantity + 1)}
                        className="px-2 py-0.5 text-neutral-400 hover:text-white transition-colors text-xs font-mono"
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-0.5">
                      <span className="text-sm font-bold font-mono text-white">
                        {item.product.price * item.quantity}
                      </span>
                      <span className="text-[10px] text-amber-500 uppercase font-mono">
                        {t.kwd}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Delete */}
                <button
                  onClick={() => onRemoveItem(item.product.id, item.selectedOption)}
                  className="p-1.5 text-neutral-500 hover:text-red-400 self-start hover:bg-neutral-900 rounded-lg transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Billing Breakdown */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-neutral-800 bg-neutral-950 space-y-4">
            
            {/* Subtotal row */}
            <div className={`flex justify-between items-center ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
              <span className="text-sm text-neutral-400">{t.applePay.subtotal}</span>
              <div className="flex items-baseline gap-0.5">
                <span className="text-xl font-bold font-mono text-white">
                  {subtotal}
                </span>
                <span className="text-xs text-amber-500 font-mono font-semibold ms-0.5">
                  {t.kwd}
                </span>
              </div>
            </div>

            {/* Apple Pay & Standard Checkout triggers */}
            <div className="space-y-2.5">
              
              {/* Apple Pay Black Brand Button (Strictly following user request) */}
              <button
                id="cart-apple-pay-btn"
                onClick={onTriggerApplePay}
                className="w-full h-[52px] bg-black hover:bg-neutral-900 text-white border border-neutral-800 hover:border-neutral-700 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2 space-x-reverse cursor-pointer shadow-lg relative overflow-hidden group active:scale-[0.98]"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg"
                  alt="Apple Pay"
                  className="h-6 filter invert group-hover:scale-105 transition-transform duration-200"
                />
              </button>

              {/* Standard Checkout */}
              <button
                id="cart-standard-checkout-btn"
                onClick={onTriggerStandardCheckout}
                className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2 shadow-xl shadow-amber-500/5 active:scale-[0.98]"
              >
                <CreditCard size={16} />
                <span>{t.checkout}</span>
              </button>

              {/* KNET, Visa, MasterCard Local Kuwait Badges */}
              <div className="flex items-center justify-center gap-3 pt-2 opacity-65">
                <span className="text-[9px] font-mono tracking-wider uppercase text-neutral-500">
                  {t.footer.secured}
                </span>
                <div className="flex gap-1.5 items-center">
                  <span className="text-[10px] font-bold text-amber-500 border border-neutral-800 px-1 py-0.5 rounded font-mono">KNET</span>
                  <span className="text-[10px] font-bold text-neutral-400 border border-neutral-800 px-1 py-0.5 rounded font-mono">VISA</span>
                  <span className="text-[10px] font-bold text-neutral-400 border border-neutral-800 px-1 py-0.5 rounded font-mono">M/C</span>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
