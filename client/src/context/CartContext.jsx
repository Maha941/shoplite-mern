import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);
const GUEST_CART_KEY = 'shoplite_guest_cart';

const readGuestCart = () => {
  try {
    const raw = localStorage.getItem(GUEST_CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState(readGuestCart);
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setItems(readGuestCart());
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.get('/cart');
      setItems(data.cart?.items || []);
    } catch {
      // Keep current items if backend is temporarily unreachable
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const saveGuestItems = (nextItems) => {
    localStorage.setItem(GUEST_CART_KEY, JSON.stringify(nextItems));
    setItems(nextItems);
  };

  const addToCart = async (product, quantity = 1) => {
    if (isAuthenticated) {
      const { data } = await api.post('/cart', {
        productId: product._id,
        quantity,
      });
      setItems(data.cart?.items || []);
      return;
    }

    const current = readGuestCart();
    const existing = current.find((item) => item.product._id === product._id);
    let next;
    if (existing) {
      next = current.map((item) =>
        item.product._id === product._id
          ? {
              ...item,
              quantity: Math.min(product.stock || 99, item.quantity + quantity),
            }
          : item
      );
    } else {
      next = [...current, { product, quantity }];
    }
    saveGuestItems(next);
  };

  const updateQuantity = async (productId, quantity) => {
    if (isAuthenticated) {
      const { data } = await api.put(`/cart/${productId}`, { quantity });
      setItems(data.cart?.items || []);
      return;
    }

    const current = readGuestCart();
    const next =
      quantity <= 0
        ? current.filter((item) => item.product._id !== productId)
        : current.map((item) =>
            item.product._id === productId ? { ...item, quantity } : item
          );
    saveGuestItems(next);
  };

  const removeFromCart = async (productId) => {
    if (isAuthenticated) {
      const { data } = await api.delete(`/cart/${productId}`);
      setItems(data.cart?.items || []);
      return;
    }

    const next = readGuestCart().filter((item) => item.product._id !== productId);
    saveGuestItems(next);
  };

  const clearCart = async () => {
    if (isAuthenticated) {
      await api.delete('/cart');
      setItems([]);
      return;
    }
    saveGuestItems([]);
  };

  const cartCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + (item.product?.price || 0) * item.quantity,
        0
      ),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        loading,
        cartCount,
        subtotal,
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
