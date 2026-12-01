// Pricing helpers (all client-side, mock only)

export const round2 = (n) => Math.round(n * 100) / 100;

export const fmt = (n) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

/** Highest volume tier the quantity qualifies for, or null. */
export function tierFor(product, qty) {
  let best = null;
  for (const t of product.volumeTiers || []) {
    if (qty >= t.min && (!best || t.min > best.min)) best = t;
  }
  return best;
}

/** Next tier the customer could reach by adding more units, or null. */
export function nextTierFor(product, qty) {
  return (product.volumeTiers || [])
    .filter((t) => t.min > qty)
    .sort((a, b) => a.min - b.min)[0] || null;
}

export function unitPrice(product, qty) {
  const t = tierFor(product, qty);
  return round2(product.price * (1 - (t ? t.pct : 0) / 100));
}

export const SHIPPING_METHODS = [
  { id: 'ground', label: 'Ground', detail: '3 to 5 business days', price: 8.95, freeOver: 150, days: 5 },
  { id: 'twoday', label: '2-Day', detail: '2 business days (no loose batteries)', price: 18.95, days: 2 },
  { id: 'overnight', label: 'Overnight', detail: 'Next business day (no loose batteries)', price: 34.95, days: 1 },
];

export function shippingCost(methodId, subtotal) {
  const m = SHIPPING_METHODS.find((s) => s.id === methodId) || SHIPPING_METHODS[0];
  if (m.freeOver && subtotal >= m.freeOver) return 0;
  return m.price;
}

/**
 * Totals for a list of { productId, qty } lines.
 * Order of discounts: volume pricing per line, then trade-tier discount, then shipping.
 */
export function cartTotals(items, productsById, tradePct = 0, methodId = 'ground') {
  const lines = items
    .filter((i) => productsById[i.productId])
    .map(({ productId, qty }) => {
      const product = productsById[productId];
      const unit = unitPrice(product, qty);
      return {
        product,
        qty,
        unit,
        tier: tierFor(product, qty),
        nextTier: nextTierFor(product, qty),
        lineList: round2(product.price * qty),
        lineTotal: round2(unit * qty),
      };
    });
  const merchandise = round2(lines.reduce((s, l) => s + l.lineList, 0));
  const afterVolume = round2(lines.reduce((s, l) => s + l.lineTotal, 0));
  const volumeSavings = round2(merchandise - afterVolume);
  const tradeDiscount = round2((afterVolume * tradePct) / 100);
  const subtotal = round2(afterVolume - tradeDiscount);
  const shipping = lines.length ? shippingCost(methodId, subtotal) : 0;
  const total = round2(subtotal + shipping);
  const itemCount = lines.reduce((s, l) => s + l.qty, 0);
  return { lines, merchandise, volumeSavings, tradeDiscount, subtotal, shipping, total, itemCount, methodId };
}

export function addBusinessDays(date, n) {
  const d = new Date(date);
  let added = 0;
  while (added < n) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) added++;
  }
  return d;
}

export const formatDate = (d) =>
  new Date(typeof d === 'string' && d.length === 10 ? `${d}T12:00:00` : d).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

/** Lowercase and strip spaces/dashes so "t-480", "T480" and "t 480" all match. */
export const normalize = (s) => s.toLowerCase().replace(/[\s\-_/."]+/g, '');
