import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import KovaLogo from './KovaLogo';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#151413] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-20 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <Link to="/" aria-label="KOVA home" className="inline-block">
              <KovaLogo inverted size="lg" />
            </Link>
            <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-[#a8a29a]">
              Curated streetwear, footwear, and everyday essentials. Styled head
              to toe in seasonal runway drops built for effortless movement.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 max-w-sm">
              <label
                htmlFor="kova-newsletter"
                className="block text-[10px] uppercase tracking-[0.2em] text-[#a8a29a]"
              >
                Dispatch &mdash; Join the drop list
              </label>
              <div className="mt-3 flex border-b border-white/25 pb-2 focus-within:border-white">
                <input
                  id="kova-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="min-w-0 flex-1 bg-transparent text-[13px] text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="inline-flex min-h-[36px] min-w-[36px] items-center justify-end text-white transition hover:translate-x-1"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
              {subscribed && (
                <p className="mt-2.5 text-[11px] text-white/80">
                  You&rsquo;re on the list. Early access notifications enabled.
                </p>
              )}
            </form>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-12">
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#a8a29a]">
                Explore
              </h3>
              <ul className="mt-5 space-y-3 text-[13px]">
                <li>
                  <Link to="/" className="text-white/85 transition hover:text-white hover:underline underline-offset-4">
                    Runway
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="text-white/85 transition hover:text-white hover:underline underline-offset-4">
                    All Products
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=Fashion" className="text-white/85 transition hover:text-white hover:underline underline-offset-4">
                    Fashion
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=Accessories" className="text-white/85 transition hover:text-white hover:underline underline-offset-4">
                    Accessories
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#a8a29a]">
                Departments
              </h3>
              <ul className="mt-5 space-y-3 text-[13px]">
                <li>
                  <Link to="/products?category=Electronics" className="text-white/85 transition hover:text-white hover:underline underline-offset-4">
                    Electronics
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=Home%20%26%20Living" className="text-white/85 transition hover:text-white hover:underline underline-offset-4">
                    Home &amp; Living
                  </Link>
                </li>
                <li>
                  <a
                    href="https://nike-makknzjs.myshopify.com/pages/nike-orbit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/85 transition hover:text-white hover:underline underline-offset-4"
                  >
                    Nike Orbit ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://nike-makknzjs.myshopify.com/pages/scene-rail"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/85 transition hover:text-white hover:underline underline-offset-4"
                  >
                    Hand Rail Pro ↗
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#a8a29a]">
                Client Care
              </h3>
              <ul className="mt-5 space-y-3 text-[13px]">
                <li>
                  <Link to="/cart" className="text-white/85 transition hover:text-white hover:underline underline-offset-4">
                    Shopping Cart
                  </Link>
                </li>
                <li>
                  <Link to="/orders" className="text-white/85 transition hover:text-white hover:underline underline-offset-4">
                    Track Order
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="text-white/85 transition hover:text-white hover:underline underline-offset-4">
                    Sign In
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent('runway:open-bag'))}
                    className="text-white/85 transition hover:text-white hover:underline underline-offset-4"
                  >
                    Styling Bag
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-7 text-[11px] text-[#a8a29a] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} KOVA Studio. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6 uppercase tracking-[0.14em]">
            <span>Worldwide Shipping</span>
            <span>14-Day Returns</span>
            <span>Secure Checkout</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
