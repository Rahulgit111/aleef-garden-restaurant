import React, { useState } from 'react';
import { CartItem, RestaurantSettings } from '../types';
import { addCustomerOrder } from '../services/dataService';
import {
  calculateCartTotal,
  formatOrderWhatsAppMessage,
  buildWhatsAppLink,
} from '../utils/restaurantLogic';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Send,
  AlertTriangle,
  Bike,
  Store,
  CheckCircle2,
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  settings: RestaurantSettings;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  settings,
}) => {
  const [orderType, setOrderType] = useState<'Pickup' | 'Delivery'>('Pickup');
  const [customerName, setCustomerName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [orderSent, setOrderSent] = useState(false);

  if (!isOpen) return null;

  const { subtotal, totalItems, hasSoldOutItems } = calculateCartTotal(cartItems);

  const handleOrderWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!customerName.trim() || customerName.trim().length < 2) {
      errors.customerName = 'Please enter your name';
    }

    const cleanPhone = contactNumber.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      errors.contactNumber = 'Please enter a valid 10-digit phone number';
    }

    if (orderType === 'Delivery' && (!deliveryAddress.trim() || deliveryAddress.trim().length < 6)) {
      errors.deliveryAddress = 'Please enter full delivery address in Panruti';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    if (hasSoldOutItems) {
      errors.cart = 'Please remove sold-out items before ordering';
      setFormErrors(errors);
      return;
    }

    setFormErrors({});

    // Save order to customer order history
    try {
      addCustomerOrder({
        orderType,
        customerName: customerName.trim(),
        contactNumber: customerName.trim(),
        deliveryAddress: orderType === 'Delivery' ? deliveryAddress.trim() : undefined,
        notes: notes.trim() || undefined,
        items: [...cartItems],
        subtotal,
        totalItems,
      });
    } catch (err) {
      console.warn('Failed to record order history', err);
    }

    // Generate formatted WhatsApp message
    const message = formatOrderWhatsAppMessage({
      restaurantName: settings.name,
      items: cartItems,
      orderType,
      customerName,
      contactNumber,
      deliveryAddress: orderType === 'Delivery' ? deliveryAddress : undefined,
      notes: notes || undefined,
    });

    const waLink = buildWhatsAppLink(settings.whatsapp, message);
    window.open(waLink, '_blank', 'noopener,noreferrer');
    setOrderSent(true);
  };

  const handleReset = () => {
    setOrderSent(false);
    onClearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-neutral-100 flex items-center justify-between bg-[#fbfdfa]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#245C3B]" />
            <h2 className="text-lg font-serif-heading font-bold text-[#242424]">Your Food Cart</h2>
            <span className="text-xs bg-[#EAF2E8] text-[#245C3B] font-semibold px-2 py-0.5 rounded-full">
              {totalItems} {totalItems === 1 ? 'item' : 'items'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderSent ? (
          /* Order Dispatched Feedback */
          <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#EAF2E8] text-[#245C3B] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="text-xl font-serif-heading font-bold text-[#242424] mb-2">
              WhatsApp Order Prepared!
            </h3>
            <p className="text-xs text-neutral-600 mb-6 max-w-xs leading-relaxed">
              We opened WhatsApp with your complete order breakdown. Please send the message to Aleef Garden Restaurant to begin kitchen preparation.
            </p>
            <button
              onClick={handleReset}
              className="px-6 py-2.5 rounded-xl bg-[#245C3B] text-white text-xs font-semibold hover:bg-[#1a442b]"
            >
              Continue Browsing Menu
            </button>
          </div>
        ) : cartItems.length === 0 ? (
          /* Empty Cart State */
          <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
            <div className="w-14 h-14 rounded-full bg-neutral-100 text-neutral-400 flex items-center justify-center mb-3">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-neutral-700 mb-1">Your cart is empty</h3>
            <p className="text-xs text-neutral-400 max-w-xs mb-6">
              Explore our dum biryanis, Arabian tandoori grills and starters to add items to your cart.
            </p>
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-[#245C3B] text-white text-xs font-semibold hover:bg-[#1a442b]"
            >
              Explore Menu
            </button>
          </div>
        ) : (
          /* Cart Items & Checkout Form */
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {/* Sold-out Warning Alert if present */}
            {hasSoldOutItems && (
              <div className="bg-amber-50 border border-amber-300 p-3 rounded-xl flex items-start gap-2.5 text-xs text-amber-900">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Sold-out item in cart!</p>
                  <p className="text-[11px] text-amber-800">
                    An item in your cart was marked SOLD OUT by the restaurant. Please remove it before placing the order.
                  </p>
                </div>
              </div>
            )}

            {/* List of Cart Items */}
            <div className="space-y-3">
              {cartItems.map((cartItem) => {
                const item = cartItem.item;
                const isSoldOut = item.isSoldOut;

                return (
                  <div
                    key={item.id}
                    className={`p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                      isSoldOut ? 'bg-neutral-100 border-neutral-300 opacity-70' : 'bg-[#fbfdfa] border-neutral-200'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className={`w-12 h-12 rounded-lg object-cover shrink-0 ${isSoldOut ? 'grayscale' : ''}`}
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`w-3 h-3 border rounded-xs shrink-0 flex items-center justify-center ${
                              item.isVeg ? 'border-emerald-600' : 'border-red-600'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                              }`}
                            />
                          </span>
                          <h4 className="text-xs font-bold text-neutral-800 truncate" title={item.name}>
                            {item.name}
                          </h4>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-extrabold text-[#245C3B] font-mono tabular-nums">
                            ₹{item.price * cartItem.quantity}
                          </span>
                          <span className="text-[10px] text-neutral-400">
                            (₹{item.price} each)
                          </span>
                        </div>
                        {isSoldOut && (
                          <span className="text-[10px] font-bold text-[#C83B3B] block">
                            * Currently Sold Out
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center border border-neutral-200 rounded-lg bg-white overflow-hidden">
                        <button
                          onClick={() => onUpdateQuantity(item.id, cartItem.quantity - 1)}
                          className="p-1 hover:bg-neutral-100 text-neutral-600"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-neutral-800 font-mono">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, cartItem.quantity + 1)}
                          disabled={isSoldOut}
                          className={`p-1 text-neutral-600 ${
                            isSoldOut ? 'opacity-30 cursor-not-allowed' : 'hover:bg-neutral-100'
                          }`}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="p-1 text-neutral-400 hover:text-red-600 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Clear Cart Button */}
            <div className="flex justify-end">
              <button
                onClick={onClearCart}
                className="text-[11px] text-neutral-400 hover:text-neutral-700 underline"
              >
                Clear all items
              </button>
            </div>

            {/* Order Preference Toggle */}
            <div className="pt-2 border-t border-neutral-100">
              <label className="block text-xs font-bold text-neutral-700 uppercase mb-2">
                Order Preference *
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setOrderType('Pickup')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                    orderType === 'Pickup'
                      ? 'bg-[#EAF2E8] text-[#245C3B] border-[#245C3B]'
                      : 'bg-white text-neutral-600 border-neutral-200'
                  }`}
                >
                  <Store className="w-4 h-4" />
                  <span>Dine-in / Pickup</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('Delivery')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                    orderType === 'Delivery'
                      ? 'bg-[#EAF2E8] text-[#245C3B] border-[#245C3B]'
                      : 'bg-white text-neutral-600 border-neutral-200'
                  }`}
                >
                  <Bike className="w-4 h-4" />
                  <span>Panruti Delivery</span>
                </button>
              </div>
            </div>

            {/* Customer Contact Details */}
            <form onSubmit={handleOrderWhatsApp} className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Customer Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anand Kumar"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#3D8153]"
                />
                {formErrors.customerName && (
                  <p className="text-[11px] text-red-600 mt-0.5">{formErrors.customerName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Contact Number (WhatsApp) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#3D8153]"
                />
                {formErrors.contactNumber && (
                  <p className="text-[11px] text-red-600 mt-0.5">{formErrors.contactNumber}</p>
                )}
              </div>

              {orderType === 'Delivery' && (
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Panruti Delivery Address *
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder="House/Door no, Street name, Landmark in Panruti..."
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#3D8153]"
                  />
                  {formErrors.deliveryAddress && (
                    <p className="text-[11px] text-red-600 mt-0.5">{formErrors.deliveryAddress}</p>
                  )}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Special Notes / Cooking Instructions (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Extra raita, mild spicy, packing instructions"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#3D8153]"
                />
              </div>

              {formErrors.cart && (
                <p className="text-xs text-red-600 font-semibold">{formErrors.cart}</p>
              )}
            </form>
          </div>
        )}

        {/* Drawer Bottom Bar with Totals & WhatsApp CTA */}
        {cartItems.length > 0 && !orderSent && (
          <div className="p-4 sm:p-5 border-t border-neutral-200 bg-[#fbfdfa]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs text-neutral-500 block">Subtotal ({totalItems} items)</span>
                <span className="text-2xl font-extrabold text-[#245C3B] font-mono tabular-nums">
                  ₹{subtotal}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-neutral-500 block">Order Mode</span>
                <span className="text-xs font-bold text-neutral-800">
                  {orderType === 'Delivery' ? 'Panruti Delivery' : 'Pickup at Restaurant'}
                </span>
              </div>
            </div>

            <button
              onClick={handleOrderWhatsApp}
              disabled={hasSoldOutItems}
              className={`w-full py-3.5 px-4 rounded-xl text-white font-bold text-sm transition-all duration-200 shadow-md flex items-center justify-center gap-2 ${
                hasSoldOutItems
                  ? 'bg-neutral-300 cursor-not-allowed text-neutral-500'
                  : 'bg-[#245C3B] hover:bg-[#1a442b] active:scale-98'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>Order via WhatsApp (₹{subtotal})</span>
            </button>

            <p className="text-[11px] text-neutral-400 text-center mt-2">
              No online payment required. Pay via cash or UPI upon pickup/delivery.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
