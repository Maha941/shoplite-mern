import { NATIVE_CATALOG } from '../data/runwayData';

export const UNIFIED_CART_KEY = 'shoplite_guest_cart';
export const LOCAL_ORDERS_KEY = 'kova_orders_v1';

const MONEY_FMT = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

let catalogCache = null;
let toastTimer = null;

export function formatMoney(amount) {
  return MONEY_FMT.format(Number(amount) || 0);
}

export function getItemKey(item) {
  const id = item?.product?._id || item?.product?.id || '';
  return item?.size ? `${id}::${item.size}` : id;
}

export function calculateBundleDiscount(items = []) {
  const runwayItems = items.filter((item) => item?.source === 'runway');
  const runwayQty = runwayItems.reduce((sum, item) => sum + (item.quantity || 0), 0);
  if (runwayQty < 3) return 0;
  const runwayTotal = runwayItems.reduce(
    (sum, item) => sum + (Number(item.product?.price) || 0) * (item.quantity || 0),
    0
  );
  return Math.round(runwayTotal * 0.1 * 100) / 100;
}

export function getCatalog() {
  if (catalogCache) return catalogCache;
  if (!NATIVE_CATALOG || !Array.isArray(NATIVE_CATALOG.items)) {
    throw new Error('The product list could not load.');
  }
  const byVariant = new Map();
  for (const item of NATIVE_CATALOG.items) {
    if (
      typeof item.id !== 'string' ||
      typeof item.name !== 'string' ||
      !Number.isFinite(item.price) ||
      item.price < 0 ||
      !Array.isArray(item.variants)
    ) {
      throw new Error('The product list is unavailable.');
    }
    for (const v of item.variants) {
      if (
        !Number.isSafeInteger(v.id) ||
        typeof v.a !== 'boolean' ||
        !Array.isArray(v.o) ||
        !v.o.every((x) => typeof x === 'string')
      ) {
        throw new Error('The product list is unavailable.');
      }
      byVariant.set(v.id, { item, variant: v });
    }
  }
  catalogCache = { items: NATIVE_CATALOG.items, byVariant };
  return catalogCache;
}

export function readBag() {
  try {
    const raw = localStorage.getItem(UNIFIED_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeBag(entries) {
  try {
    localStorage.setItem(UNIFIED_CART_KEY, JSON.stringify(entries.slice(0, 50)));
  } catch {
    // ignore storage errors
  }
  updateCounters(entries);
  window.dispatchEvent(new CustomEvent('runway:bag-change', { detail: entries }));
}

export function updateCounters(entries = readBag()) {
  const total = entries.reduce((sum, e) => sum + (Number(e.quantity) || 0), 0);
  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = String(total);
  });
}

export function showBagToast(text) {
  const el = document.getElementById('bag-status');
  if (!el) return;
  el.textContent = text;
  el.classList.add('is-on');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove('is-on');
  }, 2500);
}

export function addToStylingBag(items) {
  const { byVariant } = getCatalog();
  const bag = readBag();

  for (const req of items) {
    const id = Number(req.id);
    const qty = Math.max(1, Math.min(20, Number(req.quantity) || 1));
    const match = byVariant.get(id);
    if (!match || !match.variant.a) {
      throw new Error('Please choose an available size.');
    }
    const size = match.variant.o.join(' / ');
    const product = {
      _id: `rw-${match.item.id}`,
      name: match.item.name,
      category: 'Runway Collection',
      price: match.item.price,
      image: match.item.image,
      stock: 20,
      url: match.item.url,
    };
    const key = `${product._id}::${size}`;
    const existing = bag.find((e) => getItemKey(e) === key);
    if (existing) {
      existing.quantity = Math.min(20, existing.quantity + qty);
    } else if (bag.length < 50) {
      bag.push({
        product,
        quantity: qty,
        size,
        variantId: id,
        source: 'runway',
      });
    }
  }

  writeBag(bag);
  showBagToast(items.length > 1 ? 'Full look added to bag' : 'Added to bag');
  return bag;
}

export function removeFromStylingBag(itemKey) {
  const next = readBag().filter((e) => getItemKey(e) !== itemKey);
  writeBag(next);
  return next;
}
