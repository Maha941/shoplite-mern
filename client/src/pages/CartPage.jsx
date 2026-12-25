import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatMoney, getItemKey } from '../utils/stylingBag';

export default function CartPage() {
  const {
    items,
    subtotal,
    bundleDiscount,
    total,
    cartCount,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#c8c8c8] text-[#151413]">
          <ShoppingBag className="h-6 w-6" strokeWidth={1.4} />
        </div>
        <h1 className="mt-5 text-2xl font-normal tracking-[-0.02em] text-[#151413]">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-[#66625c]">
          Explore the runway or our full catalog to add items to your bag.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 bg-[#151413] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-[#0e0e0e]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#c8c8c8] pb-6">
        <div>
          <h1 className="text-3xl font-normal tracking-[-0.02em] text-[#151413]">
            Shopping Cart
          </h1>
          <p className="mt-1 text-sm text-[#66625c]">
            {cartCount} {cartCount === 1 ? 'item' : 'items'} in your bag
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-medium uppercase tracking-[0.14em] text-[#66625c] underline underline-offset-4 hover:text-[#151413]"
        >
          Clear Cart
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="space-y-4 lg:col-span-2">
          {items.map((entry) => {
            const key = getItemKey(entry);
            const { product, quantity, size } = entry;
            return (
              <div
                key={key}
                className="flex flex-col gap-4 border border-[#e4e4e4] bg-white p-4 sm:flex-row sm:items-center"
              >
                <div className="h-24 w-24 shrink-0 overflow-hidden bg-[#f4f3f1]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex-1">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#66625c]">
                    {product.category}
                    {size ? ` · Size ${size}` : ''}
                  </span>
                  <h3 className="mt-1 text-base font-medium text-[#151413]">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm tabular-nums text-[#151413]">
                    {formatMoney(product.price)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center border border-[#c8c8c8]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(key, quantity - 1)}
                      aria-label="Decrease quantity"
                      className="p-2 text-[#151413] hover:bg-[#f4f3f1]"
                    >
                      <Minus className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <span className="min-w-8 text-center text-sm tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(key, quantity + 1)}
                      disabled={quantity >= (product.stock || 99)}
                      aria-label="Increase quantity"
                      className="p-2 text-[#151413] hover:bg-[#f4f3f1] disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>

                  <div className="w-20 text-right text-sm font-medium tabular-nums text-[#151413]">
                    {formatMoney(product.price * quantity)}
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(key)}
                    aria-label="Remove item"
                    className="p-2 text-[#66625c] hover:text-[#151413]"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="h-fit border border-[#c8c8c8] bg-white p-6">
          <h2 className="text-lg font-medium text-[#151413]">Order Summary</h2>

          <dl className="mt-4 space-y-3 border-b border-[#e4e4e4] pb-4 text-sm tabular-nums">
            <div className="flex justify-between">
              <dt className="text-[#66625c]">Subtotal</dt>
              <dd className="text-[#151413]">{formatMoney(subtotal)}</dd>
            </div>
            {bundleDiscount > 0 && (
              <div className="flex justify-between">
                <dt className="text-[#66625c]">Bundle discount (10%)</dt>
                <dd className="text-[#151413]">
                  &minus;{formatMoney(bundleDiscount)}
                </dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[#66625c]">Shipping</dt>
              <dd className="text-[#151413]">Free</dd>
            </div>
          </dl>

          <div className="mt-4 flex justify-between text-base font-medium tabular-nums text-[#151413]">
            <span>Total</span>
            <span>{formatMoney(total)}</span>
          </div>

          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#151413] py-4 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-[#0e0e0e]"
          >
            Proceed to Checkout
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
