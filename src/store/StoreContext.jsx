import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { account, productsById, sampleOrders } from '../data/mockData';
import { cartTotals } from '../utils/pricing';

// All state lives in memory only. Refreshing the page resets the demo.
const StoreContext = createContext(null);

const withTotals = (order) => ({
  ...order,
  totals: cartTotals(order.items, productsById, account.discountPct, order.shippingMethod),
});

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]); // [{ productId, qty }]
  const [orders, setOrders] = useState(() => sampleOrders.map(withTotals));
  const [lastOrder, setLastOrder] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const notify = useCallback((message) => {
    setToast({ message, key: Date.now() });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3500);
  }, []);

  const addToCart = useCallback(
    (productId, qty = 1, { silent = false } = {}) => {
      const p = productsById[productId];
      if (!p) return;
      setCart((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        const newQty = Math.min(p.stock, (existing ? existing.qty : 0) + qty);
        if (existing) return prev.map((i) => (i.productId === productId ? { ...i, qty: newQty } : i));
        return [...prev, { productId, qty: Math.min(p.stock, qty) }];
      });
      if (!silent) notify(`Added ${qty} × ${p.name} to your cart.`);
    },
    [notify]
  );

  const updateQty = useCallback((productId, qty) => {
    const p = productsById[productId];
    const clean = Math.max(1, Math.min(p.stock, Number.isFinite(qty) ? Math.floor(qty) : 1));
    setCart((prev) => prev.map((i) => (i.productId === productId ? { ...i, qty: clean } : i)));
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const reorder = useCallback(
    (order) => {
      order.items.forEach((i) => addToCart(i.productId, i.qty, { silent: true }));
      notify(`Items from order ${order.id} were added to your cart.`);
    },
    [addToCart, notify]
  );

  const placeOrder = useCallback(
    ({ shippingMethod, payment, shipTo, poNumber }) => {
      const order = withTotals({
        id: `RST-${10600 + Math.floor(Math.random() * 400)}`,
        date: new Date().toISOString().slice(0, 10),
        status: 'Processing',
        tracking: null,
        shippingMethod,
        payment,
        poNumber,
        shipTo,
        items: cart.map((i) => ({ ...i })),
        invoice: {
          id: `INV-${20600 + Math.floor(Math.random() * 400)}`,
          due: null,
          status: payment.startsWith('Invoice') ? 'Open' : 'Paid',
        },
      });
      setOrders((prev) => [order, ...prev]);
      setLastOrder(order);
      setCart([]);
      return order;
    },
    [cart]
  );

  const totals = useMemo(() => cartTotals(cart, productsById, account.discountPct, 'ground'), [cart]);

  const value = {
    cart,
    totals,
    addToCart,
    updateQty,
    removeFromCart,
    orders,
    reorder,
    placeOrder,
    lastOrder,
    toast,
    notify,
    dismissToast: () => setToast(null),
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
