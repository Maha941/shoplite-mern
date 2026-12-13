import { Link } from 'react-router-dom';
import { Store } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Summary */}
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
                <Store className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold text-slate-900">ShopLite</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              A fast, clean mini e-commerce storefront built on the MERN stack
              for everyday essentials—curated electronics, fashion, home goods,
              and accessories.
            </p>
          </div>

          {/* Store Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Store
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/" className="hover:text-brand-600">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-brand-600">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Electronics"
                  className="hover:text-brand-600"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Fashion"
                  className="hover:text-brand-600"
                >
                  Fashion
                </Link>
              </li>
            </ul>
          </div>

          {/* Project Info */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Project Details
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>Project Code: MERN07</li>
              <li>Track: MERN Stack</li>
              <li>Module 2: Core Logic &amp; Data</li>
              <li>Zynvex Solutions — Batch 6</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} ShopLite. All rights reserved.</p>
          <p>Built by Mahjbeen (ZYNVEX-CERT-2597)</p>
        </div>
      </div>
    </footer>
  );
}
