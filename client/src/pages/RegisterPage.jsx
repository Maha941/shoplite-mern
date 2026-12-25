import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import KovaLogo from '../components/KovaLogo';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await register(name, email, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || 'Registration failed. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="min-h-[calc(100svh-88px)] bg-white">
      <div className="mx-auto grid min-h-[calc(100svh-88px)] max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Visual (Desktop) */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#151413] p-12 text-white lg:col-span-6 lg:flex xl:p-16">
          <img
            src="https://reel-ref-try-the-look.vercel.app/assets/model-5-640.webp"
            srcSet="https://reel-ref-try-the-look.vercel.app/assets/model-5-640.webp 640w, https://reel-ref-try-the-look.vercel.app/assets/original-look-5.webp 1080w"
            sizes="(min-width: 1024px) 480px, 1px"
            decoding="async"
            alt="KOVA Runway look"
            className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[86%] w-auto object-contain object-bottom opacity-95"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151413] via-[#151413]/25 to-[#151413]/60" />

          <div className="relative z-10">
            <KovaLogo inverted size="lg" />
            <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-white/60">
              Join KOVA &mdash; Season 06
            </p>
          </div>

          <div className="relative z-10 max-w-md">
            <h2 className="text-[36px] font-normal leading-[1.08] tracking-[-0.02em] text-white xl:text-[42px]">
              Save your looks. Move faster.
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-white/75">
              Create your KOVA account to save your bag, enjoy 10% off 3-piece
              runway bundles, and track every order in one place.
            </p>
          </div>
        </div>

        {/* Right Sign-Up Form */}
        <div className="flex flex-col justify-center px-5 py-12 sm:px-10 lg:col-span-6 lg:px-16 xl:px-24">
          <div className="mx-auto w-full max-w-[420px]">
            <div className="mb-8 lg:hidden">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#66625c]">
                KOVA Studio &mdash; Account
              </p>
            </div>

            <p className="hidden text-[10px] uppercase tracking-[0.22em] text-[#66625c] lg:block">
              Create Account
            </p>
            <h1 className="mt-2 text-[34px] font-normal leading-tight tracking-[-0.02em] text-[#151413] sm:text-[40px]">
              Join KOVA.
            </h1>
            <p className="mt-2 text-[13px] leading-relaxed text-[#66625c]">
              Set up your profile to save your bag, speed through checkout, and
              manage orders.
            </p>

            {error && (
              <div
                role="alert"
                className="mt-6 flex items-start gap-2.5 border border-rose-300 bg-rose-50 px-4 py-3 text-[12px] text-rose-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="reg-name"
                  className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#66625c]"
                >
                  Full name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-2 w-full border-0 border-b border-[#c8c8c8] bg-transparent py-3 text-[14px] text-[#151413] placeholder:text-[#9c968e] transition-colors focus:border-[#151413] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#66625c]"
                >
                  Email address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full border-0 border-b border-[#c8c8c8] bg-transparent py-3 text-[14px] text-[#151413] placeholder:text-[#9c968e] transition-colors focus:border-[#151413] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-password"
                  className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#66625c]"
                >
                  Password
                </label>
                <div className="relative mt-2">
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    className="w-full border-0 border-b border-[#c8c8c8] bg-transparent py-3 pr-11 text-[14px] text-[#151413] placeholder:text-[#9c968e] transition-colors focus:border-[#151413] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-[#66625c] transition hover:text-[#151413]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" strokeWidth={1.5} />
                    ) : (
                      <Eye className="h-4 w-4" strokeWidth={1.5} />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-confirm"
                  className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#66625c]"
                >
                  Confirm password
                </label>
                <input
                  id="reg-confirm"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="mt-2 w-full border-0 border-b border-[#c8c8c8] bg-transparent py-3 text-[14px] text-[#151413] placeholder:text-[#9c968e] transition-colors focus:border-[#151413] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="group mt-2 inline-flex min-h-[54px] w-full items-center justify-center gap-3 bg-[#151413] px-6 text-[12px] font-medium uppercase tracking-[0.16em] text-white transition hover:bg-[#0e0e0e] disabled:opacity-60"
              >
                <span>{submitting ? 'Creating account...' : 'Create Account'}</span>
                {!submitting && (
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                )}
              </button>
            </form>

            <div className="mt-8 border-t border-[#e4e4e4] pt-6">
              <p className="text-[13px] text-[#66625c]">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-medium text-[#151413] underline underline-offset-4 transition hover:opacity-70"
                >
                  Sign in
                </Link>
              </p>
              <p className="mt-3 text-[12px] text-[#66625c]">
                Just browsing?{' '}
                <Link
                  to="/checkout"
                  className="text-[#151413] underline underline-offset-4 transition hover:opacity-70"
                >
                  Continue to checkout as guest
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
