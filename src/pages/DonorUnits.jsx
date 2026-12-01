import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { stockLabel } from '../components/ProductCard';
import { Breadcrumbs, GradeBadge, ProductImage, btn, usePageTitle } from '../components/ui';
import { brands, modelsById, products } from '../data/mockData';
import { useStore } from '../store/StoreContext';
import { formatDate, fmt } from '../utils/pricing';
import { Checklist } from './ProductDetail';

export default function DonorUnits() {
  usePageTitle('Donor Units');
  const { addToCart } = useStore();
  const [brand, setBrand] = useState('All');
  const donors = products
    .filter((p) => p.category === 'donor')
    .filter((p) => brand === 'All' || modelsById[p.compatible[0]].brand === brand);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Donor Units' }]} />
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Donor Units</h1>
          <p className="mt-2 max-w-3xl text-gray-700">
            Whole laptops sold <strong>for parts</strong>. They don’t work as a complete machine, but most of their parts do.
            Each unit comes with a checklist showing which parts passed and which failed, so you know exactly what you can
            salvage.
          </p>
        </div>
        <aside className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700">
          <h2 className="font-semibold text-gray-900">Good to know</h2>
          <ul className="mt-2 space-y-1.5">
            <li className="flex gap-2">
              <Icon name="lock" className="h-4 w-4 shrink-0 text-brand-700" /> Drives are removed, wiped and sold separately.
            </li>
            <li className="flex gap-2">
              <Icon name="battery" className="h-4 w-4 shrink-0 text-brand-700" /> Swollen or unsafe batteries are removed.
            </li>
            <li className="flex gap-2">
              <Icon name="shield" className="h-4 w-4 shrink-0 text-brand-700" /> 30-day as-described warranty.
            </li>
          </ul>
        </aside>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by brand">
        {['All', ...brands].map((b) => (
          <button
            key={b}
            type="button"
            aria-pressed={brand === b}
            onClick={() => setBrand(b)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${
              brand === b ? 'bg-brand-700 text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            {b}
          </button>
        ))}
        <span className="ml-auto text-sm text-gray-600" aria-live="polite">
          {donors.length} units
        </span>
      </div>

      <ul className="mt-6 space-y-5">
        {donors.map((p) => {
          const stock = stockLabel(p.stock);
          const passed = p.checklist.filter((c) => c.ok).length;
          return (
            <li key={p.id}>
              <article className="grid gap-5 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-5 md:grid-cols-[220px_1fr_220px]">
                <ProductImage product={p} className="aspect-[4/3] md:aspect-square" iconSize="h-16 w-16" />

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <GradeBadge grade={p.grade} />
                    {p.newThisWeek && (
                      <span className="rounded-full bg-brand-700 px-2 py-0.5 text-xs font-semibold text-white">New this week</span>
                    )}
                    <span className="text-xs text-gray-600">Arrived {formatDate(p.arrived)}</span>
                  </div>
                  <h2 className="mt-2 text-xl font-semibold text-gray-900">
                    <Link to={`/product/${p.id}`} className="hover:text-brand-700 hover:underline">
                      {p.name}
                    </Link>
                  </h2>
                  <p className="font-mono text-xs text-gray-600">{p.sku}</p>
                  <p className="mt-2 text-sm text-gray-700">{p.description}</p>
                  <p className="mt-1 text-sm text-gray-600">
                    {p.specs.CPU} · {p.specs.RAM} · {p.specs.Display}
                  </p>

                  <h3 className="mb-2 mt-4 text-sm font-semibold text-gray-900">
                    Parts-condition checklist{' '}
                    <span className="font-normal text-gray-600">
                      ({passed} of {p.checklist.length} passed)
                    </span>
                  </h3>
                  <Checklist items={p.checklist} />
                </div>

                <div className="flex flex-col gap-3 border-t border-gray-200 pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
                  <p className="text-2xl font-bold text-gray-900">{fmt(p.price)}</p>
                  <p className={`text-sm font-semibold ${stock.cls}`}>{stock.text}</p>
                  <button type="button" onClick={() => addToCart(p.id, 1)} className={btn.primary} aria-label={`Add ${p.name} to cart`}>
                    <Icon name="cart" className="h-4 w-4" /> Add to cart
                  </button>
                  <Link to={`/product/${p.id}`} className={btn.secondary}>
                    View details
                  </Link>
                  <p className="text-xs text-gray-600">
                    Buying 3 or more? Volume pricing applies automatically, or request a lot quote on the details page.
                  </p>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-lg bg-brand-800 p-6 text-white sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold">Have retired laptops of your own?</h2>
          <p className="mt-1 text-brand-100">We buy off-lease and end-of-life business laptops, and give you a certified data-wipe report.</p>
        </div>
        <Link to="/forms/sell-to-us" className="rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-brand-800 hover:bg-brand-50">
          Sell to Us
        </Link>
      </div>
    </div>
  );
}
