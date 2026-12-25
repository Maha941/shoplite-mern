import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, RefreshCw, Tag } from 'lucide-react';
import api from '../api/axios';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { RUNWAY_LOOKS } from '../data/runwayData';
import RunwayHero from '../components/RunwayHero';
import ProductCard from '../components/ProductCard';

const DEPARTMENTS = [
  {
    name: 'Fashion',
    num: '01',
    subtitle: 'Footwear, layers & everyday carry',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
  },
  {
    name: 'Electronics',
    num: '02',
    subtitle: 'Studio audio & wireless gear',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
  },
  {
    name: 'Accessories',
    num: '03',
    subtitle: 'Timepieces & polarized eyewear',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
  },
  {
    name: 'Home & Living',
    num: '04',
    subtitle: 'Ceramic lighting & desk objects',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format,compress&fm=webp&fit=crop&w=600&q=72',
  },
];

const SERVICE_ITEMS = [
  {
    icon: Truck,
    title: 'Express Dispatch',
    desc: 'Same-day processing & tracked delivery',
  },
  {
    icon: ShieldCheck,
    title: 'Curated Authentic',
    desc: 'Every silhouette inspected before ship',
  },
  {
    icon: RefreshCw,
    title: '14-Day Returns',
    desc: 'Simple exchanges on unworn pieces',
  },
  {
    icon: Tag,
    title: 'Bundle Save 10%',
    desc: 'Complete any 3-piece runway look',
  },
];

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState(() =>
    PRODUCTS.filter((p) => p.featured)
  );

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/products?featured=true');
        if (data.products && data.products.length > 0) {
          setFeaturedProducts(data.products);
        }
      } catch {
        // Fallback to static catalog when DB is offline
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="bg-white text-[#151413]">
      {/* 1. EXACT RUNWAY 3D HERO SECTION */}
      <RunwayHero />

      {/* 2. EDITORIAL SERVICE STRIP */}
      <section className="border-b border-[#c8c8c8] bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-y divide-[#e4e4e4] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {SERVICE_ITEMS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col items-start gap-2.5 px-5 py-7 sm:px-7 lg:px-10"
            >
              <Icon className="h-4 w-4 text-[#151413]" strokeWidth={1.4} />
              <div>
                <h3 className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#151413]">
                  {title}
                </h3>
                <p className="mt-1 text-[12px] leading-snug text-[#66625c]">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SHOP BY DEPARTMENT */}
      <section className="border-b border-[#c8c8c8] bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-24 lg:px-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#66625c]">
                Directory &mdash; {CATEGORIES.length - 1} Departments
              </p>
              <h2 className="mt-2 text-[28px] font-normal leading-tight tracking-[-0.02em] text-[#151413] sm:text-[38px]">
                Shop by Department.
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex min-h-[44px] items-center gap-2 self-start text-[12px] font-medium uppercase tracking-[0.14em] text-[#151413] underline underline-offset-4 transition hover:opacity-70 sm:self-auto"
            >
              View full catalog
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DEPARTMENTS.map((dept) => (
              <Link
                key={dept.name}
                to={`/products?category=${encodeURIComponent(dept.name)}`}
                className="group relative flex flex-col border border-[#e4e4e4] bg-white transition hover:border-[#151413]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f4f3f1]">
                  <img
                    src={dept.image}
                    alt={dept.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 bg-white/90 px-2 py-1 text-[10px] font-semibold tabular-nums tracking-[0.14em] text-[#151413] backdrop-blur-sm">
                    {dept.num}
                  </span>
                </div>
                <div className="flex items-end justify-between gap-3 p-5">
                  <div>
                    <h3 className="text-[16px] font-medium tracking-[-0.01em] text-[#151413]">
                      {dept.name}
                    </h3>
                    <p className="mt-1 text-[12px] text-[#66625c]">
                      {dept.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#151413] transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.4}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED EDIT */}
      <section className="border-b border-[#c8c8c8] bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-24 lg:px-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#66625c]">
                Curated Edit &mdash; Season 06
              </p>
              <h2 className="mt-2 text-[28px] font-normal leading-tight tracking-[-0.02em] text-[#151413] sm:text-[38px]">
                Featured Pieces.
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex min-h-[44px] items-center gap-2 self-start text-[12px] font-medium uppercase tracking-[0.14em] text-[#151413] underline underline-offset-4 transition hover:opacity-70 sm:self-auto"
            >
              See all products
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, idx) => (
              <ProductCard key={product._id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. LOOKBOOK STRIP (MOBILE-FIRST SNAP SCROLL) */}
      <section className="border-b border-[#c8c8c8] bg-[#f7f6f4]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-20 lg:px-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#66625c]">
                Runway Archive &mdash; 01 to 06
              </p>
              <h2 className="mt-2 text-[26px] font-normal tracking-[-0.02em] text-[#151413] sm:text-[34px]">
                Six Looks, One Stage.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex min-h-[44px] items-center gap-2 self-start text-[12px] font-medium uppercase tracking-[0.14em] text-[#151413] underline underline-offset-4 transition hover:opacity-70 sm:self-auto"
            >
              Back to runway
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0">
            {RUNWAY_LOOKS.map((look) => (
              <button
                key={look.key}
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="group w-[68vw] max-w-[240px] shrink-0 snap-start border border-[#e4e4e4] bg-white p-3 text-left transition hover:border-[#151413] lg:w-auto lg:max-w-none"
              >
                <div className="aspect-[9/14] w-full overflow-hidden bg-white">
                  <img
                    src={look.image640}
                    alt={look.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 border-t border-[#e4e4e4] pt-2.5">
                  <p className="text-[10px] tabular-nums tracking-[0.16em] text-[#66625c]">
                    LOOK {look.num}
                  </p>
                  <p className="mt-0.5 truncate text-[13px] font-medium text-[#151413]">
                    {look.name}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EDITORIAL CAMPAIGN BANNER */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-center px-5 py-16 sm:px-8 md:py-24 lg:px-14">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#66625c]">
              KOVA Studio Philosophy
            </p>
            <h2 className="mt-4 max-w-md text-[32px] font-normal leading-[1.08] tracking-[-0.02em] text-[#151413] sm:text-[44px]">
              Built for phones first. Styled for the street.
            </h2>
            <p className="mt-5 max-w-md text-[13px] leading-relaxed text-[#66625c]">
              Every silhouette, size sheet, and checkout step is engineered for
              thumb-friendly speed without sacrificing editorial clarity. Open
              your styling bag anytime to download your shortlist or shop the
              full catalog directly.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/products"
                className="inline-flex min-h-[54px] items-center justify-center gap-3 bg-[#151413] px-8 text-[13px] font-medium tracking-[0.02em] text-white transition hover:bg-[#0e0e0e]"
              >
                Explore Collection
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent('runway:open-bag'))
                }
                className="inline-flex min-h-[54px] items-center justify-center border border-[#151413] bg-white px-8 text-[13px] font-medium tracking-[0.02em] text-[#151413] transition hover:bg-[#f4f3f1]"
              >
                Open Styling Bag
              </button>
            </div>
          </div>

          <div className="relative min-h-[360px] overflow-hidden bg-[#f4f3f1] lg:min-h-[520px]">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format,compress&fm=webp&fit=crop&w=960&q=72"
              alt="KOVA minimalist retail space"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
