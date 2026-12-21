import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function ProductCard({ product }) {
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
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        to={`/products/${product._id}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 backdrop-blur-sm">
          {product.category}
        </span>
        {!inStock && (
          <span className="absolute right-3 top-3 rounded-full bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white">
            Out of Stock
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span className="font-semibold text-slate-700">{product.rating}</span>
          <span>({product.numReviews})</span>
        </div>

        <Link to={`/products/${product._id}`} className="mt-2">
          <h3 className="line-clamp-1 text-base font-semibold text-slate-900 transition-colors group-hover:text-brand-600">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-slate-500">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
          <span className="text-lg font-bold text-slate-900">
            ${product.price.toFixed(2)}
          </span>
          <button
            type="button"
            disabled={!inStock}
            onClick={handleQuickAdd}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-600 hover:text-white disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
          >
            {added ? (
              <>
                <Check className="h-3.5 w-3.5" /> Added
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                {inStock ? 'Add' : 'Sold Out'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
