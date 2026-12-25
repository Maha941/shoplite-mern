import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function ProductCard({ product, index }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [added, setAdded] = useState(false);
  const inStock = product.stock > 0;

  const handleQuickAdd = async () => {
    if (!inStock) return;
    try {
      await addToCart(product, 1);
      setAdded(true);
      showToast(`Added "${product.name}" to cart`, 'success');
      setTimeout(() => setAdded(false), 1500);
    } catch (err) {
      showToast(
        err.response?.data?.message || 'Unable to add item to cart',
        'error'
      );
    }
  };

  return (
    <article className="group relative flex flex-col border-b border-[#c8c8c8] bg-white pb-5 transition-colors">
      <Link
        to={`/products/${product._id}`}
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#f4f3f1]"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {typeof index === 'number' && (
          <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[10px] font-semibold tabular-nums text-[#151413] backdrop-blur-sm transition-colors group-hover:bg-[#151413] group-hover:text-white">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
        {!inStock && (
          <span className="absolute left-3 top-3 bg-[#151413] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-white">
            Sold Out
          </span>
        )}
      </Link>

      <div className="mt-4 flex flex-1 items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] uppercase tracking-[0.16em] text-[#66625c]">
            {product.category}
          </p>
          <Link
            to={`/products/${product._id}`}
            className="mt-1 inline-block max-w-full"
          >
            <h3 className="truncate text-[14px] font-medium leading-snug text-[#151413] underline-offset-4 group-hover:underline">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1.5 text-[13px] tabular-nums text-[#151413]">
            ${product.price.toFixed(2)}
          </p>
        </div>

        <button
          type="button"
          disabled={!inStock}
          onClick={handleQuickAdd}
          aria-label={`Add ${product.name} to cart`}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
            added
              ? 'border-[#151413] bg-[#151413] text-white'
              : inStock
                ? 'border-[#c8c8c8] bg-white text-[#151413] hover:border-[#151413] hover:bg-[#151413] hover:text-white'
                : 'cursor-not-allowed border-[#e4e4e4] text-[#b0aba3]'
          }`}
        >
          {added ? (
            <Check className="h-4 w-4" strokeWidth={1.8} />
          ) : (
            <Plus className="h-4 w-4" strokeWidth={1.4} />
          )}
        </button>
      </div>

      {/* Animated hairline accent */}
      <span className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[1px] origin-left scale-x-0 bg-[#151413] transition-transform duration-500 ease-out group-hover:scale-x-100" />
    </article>
  );
}
