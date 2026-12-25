import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Banknote,
  Smartphone,
} from 'lucide-react';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import {
  LOCAL_ORDERS_KEY,
  formatMoney,
  getItemKey,
} from '../utils/stylingBag';

const PAYMENT_OPTIONS = [
  { id: 'Cash on Delivery', label: 'Cash on Delivery', icon: Banknote },
  { id: 'Card', label: 'Credit / Debit Card', icon: CreditCard },
  { id: 'Wallet', label: 'EasyPaisa / JazzCash', icon: Smartphone },
];

export default function CheckoutPage() {
  const { items, subtotal, bundleDiscount, total, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();

  const [shippingAddress, setShippingAddress] = useState({
    fullName: user?.name || '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Pakistan',
    phone: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
  });
  const [walletPhone, setWalletPhone] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  if (placedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16 sm:px-6">
        <div className="border border-[#c8c8c8] bg-white p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#151413] text-white">
            <CheckCircle2 className="h-6 w-6" strokeWidth={1.6} />
          </div>
          <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-[#66625c]">
            Order Confirmed &middot; {placedOrder.id}
          </p>
          <h1 className="mt-2 text-2xl font-normal tracking-[-0.02em] text-[#151413] sm:text-3xl">
            Thank you for your order.
          </h1>
          <p className="mt-2 text-sm text-[#66625c]">
            Payment Method: <strong className="text-[#151413]">{placedOrder.paymentMethod}</strong>
          </p>

          <div className="mt-6 border-t border-[#e4e4e4] pt-5 text-left text-sm">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#66625c]">
              Shipping To
            </p>
            <p className="mt-1.5 font-medium text-[#151413]">
              {placedOrder.shippingAddress.fullName}
            </p>
            <p className="text-[#66625c]">
              {placedOrder.shippingAddress.address},{' '}
              {placedOrder.shippingAddress.city}{' '}
              {placedOrder.shippingAddress.postalCode},{' '}
              {placedOrder.shippingAddress.country}
            </p>
            <p className="text-[#66625c]">{placedOrder.shippingAddress.phone}</p>

            <div className="mt-5 space-y-2 border-t border-[#e4e4e4] pt-4 tabular-nums">
              {placedOrder.items.map((item) => (
                <div key={getItemKey(item)} className="flex justify-between">
                  <span className="text-[#66625c]">
                    {item.product.name}
                    {item.size ? ` (Size ${item.size})` : ''} &times;{' '}
                    {item.quantity}
                  </span>
                  <span className="text-[#151413]">
                    {formatMoney(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
              {placedOrder.bundleDiscount > 0 && (
                <div className="flex justify-between text-[#151413]">
                  <span>Bundle discount (10%)</span>
                  <span>&minus;{formatMoney(placedOrder.bundleDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#e4e4e4] pt-2 text-base font-medium text-[#151413]">
                <span>Total</span>
                <span>{formatMoney(placedOrder.total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex flex-1 items-center justify-center bg-[#151413] py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-[#0e0e0e]"
            >
              Back to Runway
            </Link>
            <Link
              to="/products"
              className="inline-flex flex-1 items-center justify-center border border-[#151413] bg-white py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#151413] transition hover:bg-[#f4f3f1]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-normal tracking-[-0.02em] text-[#151413]">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-[#66625c]">
          Add items to your bag before proceeding to checkout.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 bg-[#151413] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-white hover:bg-[#0e0e0e]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Back to Runway
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    setShippingAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');

    if (paymentMethod === 'Card') {
      if (!cardDetails.number.trim() || !cardDetails.expiry.trim() || !cardDetails.cvv.trim()) {
        setError('Please enter your card number, expiry date, and CVV.');
        return;
      }
    }
    if (paymentMethod === 'Wallet' && !walletPhone.trim()) {
      setError('Please enter your EasyPaisa / JazzCash mobile number.');
      return;
    }

    setSubmitting(true);
    let orderId = `KOVA-${Date.now().toString().slice(-6)}`;

    try {
      if (isAuthenticated && items.every((i) => i.source !== 'runway')) {
        try {
          const { data } = await api.post('/orders', {
            shippingAddress,
            paymentMethod,
          });
          if (data.order?._id) orderId = data.order._id;
        } catch {
          // Backend DB offline — fall back to local order confirmation
        }
      }

      const orderRecord = {
        id: orderId,
        createdAt: new Date().toISOString(),
        shippingAddress,
        paymentMethod,
        items,
        subtotal,
        bundleDiscount,
        total,
        status: 'Confirmed',
      };

      try {
        const existing = JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || '[]');
        localStorage.setItem(
          LOCAL_ORDERS_KEY,
          JSON.stringify([orderRecord, ...existing].slice(0, 20))
        );
      } catch {
        // ignore storage errors
      }

      await clearCart();
      setPlacedOrder(orderRecord);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Could not place order. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-normal tracking-[-0.02em] text-[#151413]">
        Checkout
      </h1>
      <p className="mt-1 text-sm text-[#66625c]">
        Enter your shipping and payment details to place your order.
      </p>

      {error && (
        <div className="mt-6 flex items-start gap-2 border border-rose-300 bg-rose-50 p-3.5 text-sm text-rose-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form
        onSubmit={handlePlaceOrder}
        className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3"
      >
        {/* Shipping + Payment Form */}
        <div className="space-y-8 border border-[#c8c8c8] bg-white p-6 lg:col-span-2">
          <div>
            <h2 className="text-lg font-medium text-[#151413]">
              Shipping Information
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#66625c]">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={shippingAddress.fullName}
                  onChange={handleChange}
                  className="mt-1.5 w-full border border-[#c8c8c8] px-3.5 py-2.5 text-sm focus:border-[#151413] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#66625c]">
                  Street Address
                </label>
                <input
                  type="text"
                  name="address"
                  required
                  value={shippingAddress.address}
                  onChange={handleChange}
                  placeholder="House #, Street, Area"
                  className="mt-1.5 w-full border border-[#c8c8c8] px-3.5 py-2.5 text-sm focus:border-[#151413] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#66625c]">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  required
                  value={shippingAddress.city}
                  onChange={handleChange}
                  className="mt-1.5 w-full border border-[#c8c8c8] px-3.5 py-2.5 text-sm focus:border-[#151413] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#66625c]">
                  Postal Code
                </label>
                <input
                  type="text"
                  name="postalCode"
                  required
                  value={shippingAddress.postalCode}
                  onChange={handleChange}
                  className="mt-1.5 w-full border border-[#c8c8c8] px-3.5 py-2.5 text-sm focus:border-[#151413] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#66625c]">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  required
                  value={shippingAddress.country}
                  onChange={handleChange}
                  className="mt-1.5 w-full border border-[#c8c8c8] px-3.5 py-2.5 text-sm focus:border-[#151413] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#66625c]">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={shippingAddress.phone}
                  onChange={handleChange}
                  placeholder="+92 300 0000000"
                  className="mt-1.5 w-full border border-[#c8c8c8] px-3.5 py-2.5 text-sm focus:border-[#151413] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-[#e4e4e4] pt-6">
            <h2 className="text-lg font-medium text-[#151413]">
              Payment Details
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {PAYMENT_OPTIONS.map(({ id, label, icon: Icon }) => (
                <label
                  key={id}
                  className={`flex cursor-pointer items-center gap-2.5 border px-4 py-3 text-sm transition ${
                    paymentMethod === id
                      ? 'border-[#151413] bg-[#151413] text-white'
                      : 'border-[#c8c8c8] bg-white text-[#151413] hover:border-[#151413]'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={id}
                    checked={paymentMethod === id}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="sr-only"
                  />
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  <span className="text-xs font-medium">{label}</span>
                </label>
              ))}
            </div>

            {paymentMethod === 'Card' && (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#66625c]">
                    Card Number
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="4242 4242 4242 4242"
                    value={cardDetails.number}
                    onChange={(e) =>
                      setCardDetails((p) => ({ ...p, number: e.target.value }))
                    }
                    className="mt-1.5 w-full border border-[#c8c8c8] px-3.5 py-2.5 text-sm focus:border-[#151413] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#66625c]">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    placeholder="MM / YY"
                    value={cardDetails.expiry}
                    onChange={(e) =>
                      setCardDetails((p) => ({ ...p, expiry: e.target.value }))
                    }
                    className="mt-1.5 w-full border border-[#c8c8c8] px-3.5 py-2.5 text-sm focus:border-[#151413] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#66625c]">
                    CVV
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="123"
                    maxLength={4}
                    value={cardDetails.cvv}
                    onChange={(e) =>
                      setCardDetails((p) => ({ ...p, cvv: e.target.value }))
                    }
                    className="mt-1.5 w-full border border-[#c8c8c8] px-3.5 py-2.5 text-sm focus:border-[#151413] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'Wallet' && (
              <div className="mt-5">
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#66625c]">
                  EasyPaisa / JazzCash Account Number
                </label>
                <input
                  type="tel"
                  placeholder="03XX XXXXXXX"
                  value={walletPhone}
                  onChange={(e) => setWalletPhone(e.target.value)}
                  className="mt-1.5 w-full border border-[#c8c8c8] px-3.5 py-2.5 text-sm focus:border-[#151413] focus:outline-none"
                />
              </div>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="h-fit border border-[#c8c8c8] bg-white p-6">
          <h2 className="text-lg font-medium text-[#151413]">Order Summary</h2>
          <ul className="mt-4 divide-y divide-[#e4e4e4]">
            {items.map((entry) => (
              <li
                key={getItemKey(entry)}
                className="flex items-center justify-between py-3 text-sm"
              >
                <span className="truncate pr-3 text-[#66625c]">
                  {entry.product.name}
                  {entry.size ? ` (Size ${entry.size})` : ''} &times;{' '}
                  {entry.quantity}
                </span>
                <span className="tabular-nums text-[#151413]">
                  {formatMoney(entry.product.price * entry.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 border-t border-[#e4e4e4] pt-4 text-sm tabular-nums">
            <div className="flex justify-between">
              <span className="text-[#66625c]">Subtotal</span>
              <span className="text-[#151413]">{formatMoney(subtotal)}</span>
            </div>
            {bundleDiscount > 0 && (
              <div className="flex justify-between">
                <span className="text-[#66625c]">Bundle discount (10%)</span>
                <span className="text-[#151413]">
                  &minus;{formatMoney(bundleDiscount)}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#66625c]">Shipping</span>
              <span className="text-[#151413]">Free</span>
            </div>
          </div>

          <div className="mt-4 flex justify-between border-t border-[#e4e4e4] pt-4 text-base font-medium tabular-nums text-[#151413]">
            <span>Total</span>
            <span>{formatMoney(total)}</span>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#151413] py-4 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-[#0e0e0e] disabled:opacity-60"
          >
            <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />
            {submitting ? 'Placing Order...' : `Place Order — ${formatMoney(total)}`}
          </button>
        </div>
      </form>
    </div>
  );
}
