import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Search, User, LogOut, Package, Shield } from 'lucide-react';
import KovaLogo from './KovaLogo';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { updateCounters } from '../utils/stylingBag';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { cartCount } = useCart();

  useEffect(() => {
    updateCounters();
  }, [cartCount]);

  const handleOpenBag = () => {
    window.dispatchEvent(new CustomEvent('runway:open-bag'));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
    setSearchOpen(false);
    setMenuOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <>
      <header className="site-header shopify-section-group-header-group">
        <Link to="/" className="brand" aria-label="KOVA Runway home">
          <KovaLogo />
        </Link>

        <nav aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/products">Products</NavLink>
          {isAuthenticated ? (
            <>
              {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
              <NavLink to="/orders">Orders</NavLink>
              <button
                type="button"
                onClick={handleLogout}
                className="cursor-pointer border-0 bg-transparent py-3 text-[#151413] hover:underline hover:underline-offset-4"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Sign Up</NavLink>
            </>
          )}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className="site-header-icon-btn"
            aria-label="Search catalog"
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </button>

          <button
            id="open-bag"
            type="button"
            className="site-header-bag"
            aria-label="Open styling bag"
            onClick={handleOpenBag}
          >
            <svg
              width="22"
              height="24"
              viewBox="0 0 24 26"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              aria-hidden="true"
            >
              <path d="M4 8h16l1 16H3L4 8zM8 8V6a4 4 0 0 1 8 0v2" />
            </svg>
            <span data-cart-count>{cartCount}</span>
          </button>

          <button
            type="button"
            className="site-header-icon-btn md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </header>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-b border-[#e4e4e4] bg-white px-5 py-4 md:px-10">
          <form
            onSubmit={handleSearch}
            className="mx-auto flex max-w-2xl items-center gap-3"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#66625c]"
                strokeWidth={1.5}
              />
              <input
                type="text"
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search silhouettes, footwear, outerwear..."
                className="w-full border border-[#c8c8c8] bg-white py-2.5 pl-10 pr-4 text-sm text-[#151413] placeholder:text-[#66625c] focus:border-[#151413] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-[#151413] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition hover:bg-[#0e0e0e]"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="p-2 text-[#66625c] hover:text-[#151413]"
              aria-label="Close search"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Slide-Down Drawer */}
      {menuOpen && (
        <div className="fixed inset-x-0 top-[68px] z-50 border-b border-[#c8c8c8] bg-white px-5 py-6 shadow-xl md:hidden">
          <form onSubmit={handleSearch} className="mb-5 flex gap-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="flex-1 border border-[#c8c8c8] bg-white px-3.5 py-2.5 text-sm text-[#151413] placeholder:text-[#66625c] focus:border-[#151413] focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#151413] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-white"
            >
              Go
            </button>
          </form>

          <div className="flex flex-col divide-y divide-[#e4e4e4] text-[15px]">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[48px] items-center justify-between font-medium text-[#151413]"
            >
              <span>Home</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#66625c]">
                01
              </span>
            </Link>
            <Link
              to="/products"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[48px] items-center justify-between font-medium text-[#151413]"
            >
              <span>Products</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#66625c]">
                02
              </span>
            </Link>
            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[48px] items-center justify-between font-medium text-[#151413]"
            >
              <span>Cart ({cartCount})</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#66625c]">
                03
              </span>
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 border-t border-[#e4e4e4] pt-5">
            {isAuthenticated ? (
              <>
                <Link
                  to="/orders"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-[#c8c8c8] px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#151413]"
                >
                  <Package className="h-3.5 w-3.5" />
                  Orders
                </Link>
                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex flex-1 items-center justify-center gap-2 border border-[#c8c8c8] px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#151413]"
                  >
                    <Shield className="h-3.5 w-3.5" />
                    Admin
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#151413] px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out ({user?.name?.split(' ')[0]})
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-[#151413] px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#151413]"
                >
                  <User className="h-3.5 w-3.5" />
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex flex-1 items-center justify-center bg-[#151413] px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white"
                >
                  Join KOVA
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
