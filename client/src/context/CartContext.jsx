import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';
import {
  UNIFIED_CART_KEY,
  calculateBundleDiscount,
  getItemKey,
  updateCounters,
} from '../utils/stylingBag';

const CartContext = createContext(null);

const readGuestCart = () => {
  try {
    const raw = localStorage.getItem(UNIFIED_CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState(readGuestCart);
  const [loading, setLoading] = useState(false);

  const saveGuestItems = useCallback((nextItems) => {
    try {
      localStorage.setItem(UNIFIED_CART_KEY, JSON.stringify(nextItems));
    } catch {
      // ignore storage errors
    }
    setItems(nextItems);
    updateCounters(nextItems);
    window.dispatchEvent(
      new CustomEvent('runway:bag-change', { detail: nextItems })
    );
  }, []);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      const guest = readGuestCart();
      setItems(guest);
      updateCounters(guest);
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.get('/cart');
      const serverItems = data.cart?.items || [];
      const localRunway = readGuestCart().filter((i) => i.source === 'runway');
      const merged = [...serverItems, ...localRunway];
      setItems(merged);
      updateCounters(merged);
    } catch {
      const guest = readGuestCart();
      setItems(guest);
      updateCounters(guest);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  // Listen to RunwayHero / StylingBagDialog updates
  useEffect(() => {
    const onBagChange = () => {
      const guest = readGuestCart();
      setItems(guest);
      updateCounters(guest);
    };
    window.addEventListener('runway:bag-change', onBagChange);
    return () => window.removeEventListener('runway:bag-change', onBagChange);
  }, []);

  const addToCart = async (product, quantity = 1, meta = {}) => {
    const key = meta.size ? `${product._id}::${meta.size}` : product._id;

    if (isAuthenticated && meta.source !== 'runway') {
      try {
        const { data } = await api.post('/cart', {
          productId: product._id,
          quantity,
        });
        const serverItems = data.cart?.items || [];
        setItems(serverItems);
        updateCounters(serverItems);
        return;
      } catch {
        // Fallback to local cart if backend DB is offline
      }
    }

    const current = readGuestCart();
    const existing = current.find((item) => getItemKey(item) === key);
    let next;
    if (existing) {
      next = current.map((item) =>
        getItemKey(item) === key
          ? {
              ...item,
              quantity: Math.min(product.stock || 99, item.quantity + quantity),
            }
          : item
      );
    } else {
      next = [...current, { product, quantity, ...meta }];
    }
    saveGuestItems(next);
  };

  const updateQuantity = async (itemKeyOrId, quantity) => {
    const current = readGuestCart();
    const target = current.find(
      (item) => getItemKey(item) === itemKeyOrId || item.product?._id === itemKeyOrId
    );

    if (isAuthenticated && target && target.source !== 'runway') {
      try {
        const { data } = await api.put(`/cart/${target.product._id}`, { quantity });
        setItems(data.cart?.items || []);
        return;
      } catch {
        // fallback to local
      }
    }

    const next =
      quantity <= 0
        ? current.filter(
            (item) =>
              getItemKey(item) !== itemKeyOrId && item.product?._id !== itemKeyOrId
          )
        : current.map((item) =>
            getItemKey(item) === itemKeyOrId || item.product?._id === itemKeyOrId
              ? { ...item, quantity: Math.min(item.product?.stock || 99, quantity) }
              : item
          );
    saveGuestItems(next);
  };

  const removeFromCart = async (itemKeyOrId) => {
    const current = readGuestCart();
    const target = current.find(
      (item) => getItemKey(item) === itemKeyOrId || item.product?._id === itemKeyOrId
    );

    if (isAuthenticated && target && target.source !== 'runway') {
      try {
        const { data } = await api.delete(`/cart/${target.product._id}`);
        setItems(data.cart?.items || []);
        return;
      } catch {
        // fallback to local
      }
    }

    const next = current.filter(
      (item) =>
        getItemKey(item) !== itemKeyOrId && item.product?._id !== itemKeyOrId
    );
    saveGuestItems(next);
  };

  const clearCart = async () => {
    if (isAuthenticated) {
      try {
        await api.delete('/cart');
      } catch {
        // fallback to local
      }
    }
    saveGuestItems([]);
  };

  const cartCount = useMemo(
    () => items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + (Number(item.product?.price) || 0) * (item.quantity || 0),
        0
      ),
    [items]
  );

  const bundleDiscount = useMemo(() => calculateBundleDiscount(items), [items]);

  const total = useMemo(
    () => Math.max(0, Math.round((subtotal - bundleDiscount) * 100) / 100),
    [subtotal, bundleDiscount]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        loading,
        cartCount,
        subtotal,
        bundleDiscount,
        total,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
