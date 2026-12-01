import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { Breadcrumbs, GradeBadge, ProductImage, QtyStepper, btn, usePageTitle } from '../components/ui';
import { account } from '../data/mockData';
import { useStore } from '../store/StoreContext';
import { SHIPPING_METHODS, fmt } from '../utils/pricing';

export function OrderSummaryRows({ totals, shippingLabel = 'Shipping estimate (Ground)' }) {
  const ground = SHIPPING_METHODS[0];
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between">
        <dt className="text-gray-700">Items ({totals.itemCount}) at list price</dt>
        <dd className="text-gray-900">{fmt(totals.merchandise)}</dd>
      </div>
      {totals.volumeSavings > 0 && (
        <div className="flex justify-between text-brand-700">
          <dt>Volume discounts</dt>
          <dd>−{fmt(totals.volumeSavings)}</dd>
        </div>
      )}
      {totals.tradeDiscount > 0 && (
        <div className="flex justify-between text-brand-700">
          <dt>
            {account.tier} trade discount ({account.discountPct}%)
          </dt>
          <dd>−{fmt(totals.tradeDiscount)}</dd>
        </div>
      )}
      <div className="flex justify-between border-t border-gray-200 pt-2 font-semibold">
        <dt className="text-gray-900">Subtotal</dt>
        <dd className="text-gray-900">{fmt(totals.subtotal)}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-gray-700">{shippingLabel}</dt>
        <dd className="text-gray-900">{totals.shipping === 0 ? 'FREE' : fmt(totals.shipping)}</dd>
      </div>
      {totals.methodId === 'ground' && totals.subtotal < ground.freeOver && totals.subtotal > 0 && (
        <p className="text-xs text-gray-600">Add {fmt(ground.freeOver - totals.subtotal)} more for free ground shipping.</p>
      )}
      <div className="flex justify-between">
        <dt className="text-gray-700">Sales tax</dt>
        <dd className="text-gray-900">{fmt(0)}</dd>
      </div>
      <p className="text-xs text-gray-600">Resale certificate on file. No tax charged.</p>
      <div className="flex justify-between border-t border-gray-200 pt-3 text-lg font-bold">
        <dt className="text-gray-900">Estimated total</dt>
        <dd className="text-gray-900">{fmt(totals.total)}</dd>
      </div>
    </dl>
  );
}

export default function Cart() {
  usePageTitle('Cart');
  const { totals, updateQty, removeFromCart } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} />
      <h1 className="text-3xl font-bold text-gray-900">Your cart</h1>

      {totals.lines.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed border-gray-300 p-12 text-center">
          <Icon name="cart" className="mx-auto h-12 w-12 text-gray-400" />
          <p className="mt-3 text-lg font-semibold text-gray-900">Your cart is empty.</p>
          <p className="mt-1 text-gray-600">Find parts by laptop model, or browse by category.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link to="/shop-by-model" className={btn.primary}>
              Shop by Model
            </Link>
            <Link to="/parts" className={btn.secondary}>
              Browse all parts
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
          <section aria-labelledby="cart-items-title">
            <h2 id="cart-items-title" className="sr-only">
              Items in your cart
            </h2>
            <ul className="divide-y divide-gray-200 border-y border-gray-200">
              {totals.lines.map(({ product: p, qty, unit, tier, nextTier, lineTotal }) => (
                <li key={p.id} className="flex gap-4 py-5">
                  <Link to={`/product/${p.id}`} className="w-20 shrink-0 sm:w-28" tabIndex={-1} aria-hidden="true">
                    <ProductImage product={p} className="aspect-square" iconSize="h-8 w-8" />
                  </Link>
                  <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-gray-900">
                        <Link to={`/product/${p.id}`} className="hover:text-brand-700 hover:underline">
                          {p.name}
                        </Link>
                      </h3>
                      <p className="font-mono text-xs text-gray-600">{p.sku}</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <GradeBadge grade={p.grade} />
                        <span className="text-xs text-gray-600">{p.stock} available</span>
                      </div>
                      <p className="mt-2 text-sm text-gray-700">
                        {fmt(unit)} each
                        {tier && (
                          <span className="ml-1 font-medium text-brand-700">
                            ({tier.min}+ price, {tier.pct}% off {fmt(p.price)})
                          </span>
                        )}
                      </p>
                      {nextTier && nextTier.min - qty <= p.stock - qty && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-gray-600">
                          <Icon name="tag" className="h-3.5 w-3.5" />
                          Add {nextTier.min - qty} more to save {nextTier.pct}% on each unit.
                        </p>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <QtyStepper value={qty} onChange={(v) => updateQty(p.id, v)} max={p.stock} label={`Quantity of ${p.name}`} />
                      <p className="text-base font-bold text-gray-900">{fmt(lineTotal)}</p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(p.id)}
                        className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-red-700"
                      >
                        <Icon name="trash" className="h-4 w-4" />
                        Remove<span className="sr-only"> {p.name}</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/parts" className={`${btn.ghost} mt-4`}>
              <Icon name="chevronLeft" className="h-4 w-4" /> Continue shopping
            </Link>
          </section>

          <aside aria-labelledby="summary-title" className="h-fit rounded-lg border border-gray-200 bg-gray-50 p-5 lg:sticky lg:top-4">
            <h2 id="summary-title" className="mb-4 text-lg font-semibold text-gray-900">
              Order summary
            </h2>
            <OrderSummaryRows totals={totals} />
            <Link to="/checkout" className={`${btn.primary} mt-5 w-full py-3 text-base`}>
              <Icon name="lock" className="h-4 w-4" /> Proceed to checkout
            </Link>
            <p className="mt-3 text-center text-xs text-gray-600">
              Buying a big lot?{' '}
              <Link to="/forms/sourcing-request" className="font-medium text-brand-700 underline">
                Ask for a quote
              </Link>
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
