import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Grid2x2,
  X,
} from 'lucide-react';
import api from '../api/axios';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';

const PRICE_PRESETS = [
  { id: 'all', label: 'All Prices', min: '', max: '' },
  { id: 'under50', label: 'Under $50', min: '', max: '50' },
  { id: '50to100', label: '$50–$100', min: '50', max: '100' },
  { id: 'over100', label: '$100+', min: '100', max: '' },
];

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialQuery = searchParams.get('q') || '';

  const [products, setProducts] = useState(PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState('featured');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [pageSize, setPageSize] = useState(8);
  const [cols, setCols] = useState(4);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/products');
        if (data.products && data.products.length > 0) {
          setProducts(data.products);
        }
      } catch {
        // Fallback to static catalog if API/DB is offline
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All';
    const paramQ = searchParams.get('q') || '';
    setSelectedCategory(CATEGORIES.includes(paramCat) ? paramCat : 'All');
    setSearchQuery(paramQ);
    setPage(1);
  }, [searchParams]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setPage(1);
    const next = new URLSearchParams(searchParams);
    if (category === 'All') next.delete('category');
    else next.set('category', category);
    setSearchParams(next);
  };

  const activePreset = PRICE_PRESETS.find(
    (p) => p.min === minPrice && p.max === maxPrice
  )?.id;

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const min = minPrice !== '' ? Number(minPrice) : null;
    const max = maxPrice !== '' ? Number(maxPrice) : null;

    const list = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      const matchesMin = min === null || product.price >= min;
      const matchesMax = max === null || product.price <= max;
      const matchesRating = (product.rating || 0) >= minRating;
      const matchesStock = !inStockOnly || product.stock > 0;
      return (
        matchesCategory &&
        matchesQuery &&
        matchesMin &&
        matchesMax &&
        matchesRating &&
        matchesStock
      );
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'reviews')
      return [...list].sort((a, b) => (b.numReviews || 0) - (a.numReviews || 0));
    if (sortBy === 'name-asc')
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [
    products,
    selectedCategory,
    searchQuery,
    sortBy,
    minPrice,
    maxPrice,
    minRating,
    inStockOnly,
  ]);

  const activeFilterCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0) +
    (minPrice !== '' || maxPrice !== '' ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const resetAllFilters = () => {
    setSearchQuery('');
    setMinPrice('');
    setMaxPrice('');
    setMinRating(0);
    setInStockOnly(false);
    setSortBy('featured');
    handleCategoryChange('All');
  };

  return (
    <div className="bg-white text-[#151413]">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 md:py-16 lg:px-14">
        {/* Editorial Header */}
        <div className="flex flex-col gap-3 border-b border-[#c8c8c8] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#66625c]">
              Collection &mdash; {CATEGORIES.length - 1} Departments
            </p>
            <h1 className="mt-2 text-[32px] font-normal leading-tight tracking-[-0.02em] text-[#151413] sm:text-[42px]">
              All Products.
            </h1>
          </div>
          <p className="text-[11px] uppercase tracking-[0.16em] tabular-nums text-[#66625c]">
            Showing {paginatedProducts.length} of {filteredProducts.length} pieces
          </p>
        </div>

        {/* Filters & Controls */}
        <div className="mt-7 flex flex-col gap-5">
          {/* Category Pills + Search/Sort */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className={`min-h-[40px] rounded-full border px-4 text-[11px] font-medium uppercase tracking-[0.13em] transition ${
                      active
                        ? 'border-[#151413] bg-[#151413] text-white'
                        : 'border-[#c8c8c8] bg-white text-[#151413] hover:border-[#151413]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#66625c]"
                  strokeWidth={1.5}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search products..."
                  className="w-full border border-[#c8c8c8] bg-white py-2.5 pl-9 pr-4 text-[13px] text-[#151413] placeholder:text-[#9c968e] focus:border-[#151413] focus:outline-none sm:w-52"
                />
              </div>

              <div className="flex items-center gap-2">
                <SlidersHorizontal
                  className="h-4 w-4 shrink-0 text-[#66625c]"
                  strokeWidth={1.5}
                />
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Sort products"
                  className="w-full border border-[#c8c8c8] bg-white px-3 py-2.5 text-[13px] text-[#151413] focus:border-[#151413] focus:outline-none sm:w-auto"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="reviews">Most Reviewed</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Secondary Filter Bar: Price Presets, Custom Range, Rating, In Stock, Grid Toggle, Page Size */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border border-[#e4e4e4] bg-[#f7f6f4] px-4 py-3 text-[12px]">
            {/* Price Presets */}
            <div className="flex flex-wrap items-center gap-1.5">
              {PRICE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setMinPrice(preset.min);
                    setMaxPrice(preset.max);
                    setPage(1);
                  }}
                  className={`border px-2.5 py-1 text-[11px] font-medium transition ${
                    activePreset === preset.id
                      ? 'border-[#151413] bg-[#151413] text-white'
                      : 'border-[#c8c8c8] bg-white text-[#151413] hover:border-[#151413]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Custom Price */}
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                min="0"
                value={minPrice}
                onChange={(e) => {
                  setMinPrice(e.target.value);
                  setPage(1);
                }}
                placeholder="Min $"
                className="w-20 border border-[#c8c8c8] bg-white px-2 py-1 text-[12px] text-[#151413] placeholder:text-[#9c968e] focus:border-[#151413] focus:outline-none"
              />
              <span className="text-[#66625c]">&ndash;</span>
              <input
                type="number"
                min="0"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(e.target.value);
                  setPage(1);
                }}
                placeholder="Max $"
                className="w-20 border border-[#c8c8c8] bg-white px-2 py-1 text-[12px] text-[#151413] placeholder:text-[#9c968e] focus:border-[#151413] focus:outline-none"
              />
            </div>

            {/* Rating */}
            <select
              value={minRating}
              onChange={(e) => {
                setMinRating(Number(e.target.value));
                setPage(1);
              }}
              aria-label="Filter by minimum rating"
              className="border border-[#c8c8c8] bg-white px-2.5 py-1 text-[12px] text-[#151413] focus:border-[#151413] focus:outline-none"
            >
              <option value={0}>Any Rating</option>
              <option value={4.5}>4.5+ Rated</option>
              <option value={4.8}>4.8+ Rated</option>
            </select>

            {/* In Stock */}
            <label className="flex cursor-pointer items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#151413]">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => {
                  setInStockOnly(e.target.checked);
                  setPage(1);
                }}
                className="h-4 w-4 accent-[#151413]"
              />
              In Stock
            </label>

            {/* Right utilities */}
            <div className="ml-auto flex items-center gap-3">
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#151413] underline underline-offset-4 hover:opacity-70"
                >
                  <X className="h-3 w-3" strokeWidth={1.6} />
                  Clear ({activeFilterCount})
                </button>
              )}

              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                aria-label="Items per page"
                className="border border-[#c8c8c8] bg-white px-2 py-1 text-[11px] text-[#151413] focus:border-[#151413] focus:outline-none"
              >
                <option value={8}>8 / page</option>
                <option value={12}>12 / page</option>
                <option value={20}>20 / page</option>
              </select>

              <div className="hidden items-center border border-[#c8c8c8] bg-white lg:flex">
                <button
                  type="button"
                  onClick={() => setCols(4)}
                  aria-label="4 column grid"
                  className={`p-1.5 transition ${
                    cols === 4
                      ? 'bg-[#151413] text-white'
                      : 'text-[#66625c] hover:text-[#151413]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => setCols(2)}
                  aria-label="2 column grid"
                  className={`p-1.5 transition ${
                    cols === 2
                      ? 'bg-[#151413] text-white'
                      : 'text-[#66625c] hover:text-[#151413]'
                  }`}
                >
                  <Grid2x2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {paginatedProducts.length > 0 ? (
          <>
            <div
              className={`mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 ${
                cols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-2'
              }`}
            >
              {paginatedProducts.map((product, idx) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  index={(safePage - 1) * pageSize + idx}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex min-h-[40px] items-center gap-1 border border-[#c8c8c8] bg-white px-4 text-[11px] font-medium uppercase tracking-[0.12em] text-[#151413] transition hover:border-[#151413] disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setPage(num)}
                    className={`h-10 min-w-10 border px-3 text-[12px] font-medium tabular-nums transition ${
                      safePage === num
                        ? 'border-[#151413] bg-[#151413] text-white'
                        : 'border-[#c8c8c8] bg-white text-[#151413] hover:border-[#151413]'
                    }`}
                  >
                    {num}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex min-h-[40px] items-center gap-1 border border-[#c8c8c8] bg-white px-4 text-[11px] font-medium uppercase tracking-[0.12em] text-[#151413] transition hover:border-[#151413] disabled:opacity-40"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-14 border border-dashed border-[#c8c8c8] bg-white p-12 text-center">
            <h3 className="text-lg font-normal text-[#151413]">
              No products found
            </h3>
            <p className="mt-1 text-sm text-[#66625c]">
              Try clearing your filters or selecting another category.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-6 bg-[#151413] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition hover:bg-[#0e0e0e]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
