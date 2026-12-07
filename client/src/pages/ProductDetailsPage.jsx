import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  CheckCircle2,
  XCircle,
  ShoppingBag,
  Minus,
  Plus,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((item) => item._id === id);
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">Product Not Found</h1>
        <p className="mt-2 text-sm text-slate-500">
          The product you are looking for does not exist or may have been
          removed.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
      </div>
    );
  }

  const inStock = product.stock > 0;
  const relatedProducts = PRODUCTS.filter(
    (item) => item.category === product.category && item._id !== product._id
  ).slice(0, 4);

  const handleStaticAddToCart = () => {
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-900">
          Home
        </Link>
        <span>/</span>
        <Link to="/products" className="hover:text-slate-900">
          Products
        </Link>
        <span>/</span>
        <span className="truncate font-medium text-slate-900">
          {product.name}
        </span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Image */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <span className="inline-flex w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            {product.category}
          </span>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5 text-sm">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-slate-900">
                {product.rating}
              </span>
              <span className="text-slate-500">
                ({product.numReviews} reviews)
              </span>
            </div>

            {inStock ? (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                <CheckCircle2 className="h-4 w-4" />
                In Stock ({product.stock} available)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-rose-600">
                <XCircle className="h-4 w-4" />
                Out of Stock
              </span>
            )}
          </div>

          <p className="mt-6 text-3xl font-extrabold text-slate-900">
            ${product.price.toFixed(2)}
          </p>

          <p className="mt-4 leading-relaxed text-slate-600">
            {product.description}
          </p>

          {/* Quantity & Action */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={!inStock}
                aria-label="Decrease quantity"
                className="p-3 text-slate-600 hover:text-slate-900 disabled:opacity-40"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-10 text-center text-sm font-semibold text-slate-900">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock || 1, q + 1))
                }
                disabled={!inStock}
                aria-label="Increase quantity"
                className="p-3 text-slate-600 hover:text-slate-900 disabled:opacity-40"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={!inStock}
              onClick={handleStaticAddToCart}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300 sm:flex-none sm:min-w-52"
            >
              <ShoppingBag className="h-4 w-4" />
              {inStock ? 'Add to Cart' : 'Unavailable'}
            </button>
          </div>

          {addedNotice && (
            <p className="mt-3 text-sm font-medium text-emerald-600">
              Added {quantity} &times; {product.name} (Module 1 static preview —
              persistent cart connects in Module 2).
            </p>
          )}

          {/* Specifications */}
          {product.specs && product.specs.length > 0 && (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
                Specifications
              </h2>
              <dl className="mt-4 divide-y divide-slate-100">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between py-2.5 text-sm"
                  >
                    <dt className="text-slate-500">{spec.label}</dt>
                    <dd className="font-medium text-slate-900">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-slate-200 pt-12">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Related in {product.category}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
