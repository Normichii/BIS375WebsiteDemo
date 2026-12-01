import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductCard, { stockLabel } from '../components/ProductCard';
import {
  Breadcrumbs,
  DemoNote,
  Field,
  GradeBadge,
  InfoBadge,
  Modal,
  ProductImage,
  QtyStepper,
  btn,
  inputCls,
  usePageTitle,
} from '../components/ui';
import { account, categories, gradeInfo, modelsById, products, productsById } from '../data/mockData';
import { imagesById } from '../data/imageCredits';
import { useStore } from '../store/StoreContext';
import { fmt, nextTierFor, tierFor, unitPrice } from '../utils/pricing';
import NotFound from './NotFound';

const views = ['Front', 'Back', 'Label', 'Connector'];

export function Checklist({ items, compact = false }) {
  return (
    <ul className={`grid gap-x-4 ${compact ? 'gap-y-1.5' : 'gap-y-2 sm:grid-cols-2'}`}>
      {items.map((c) => (
        <li key={c.part} className="flex items-start gap-2 text-sm">
          <Icon
            name={c.ok ? 'checkCircle' : 'xCircle'}
            className={`mt-0.5 h-5 w-5 shrink-0 ${c.ok ? 'text-green-700' : 'text-red-700'}`}
            title={c.ok ? 'Passed' : 'Failed'}
          />
          <span>
            <span className="font-medium text-gray-900">{c.part}</span>
            <span className={`ml-1 text-xs font-semibold ${c.ok ? 'text-green-800' : 'text-red-700'}`}>
              {c.ok ? 'PASS' : 'FAIL'}
            </span>
            {c.note && <span className="block text-gray-600">{c.note}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

function LotQuoteModal({ product, open, onClose }) {
  const [sent, setSent] = useState(false);
  useEffect(() => {
    if (open) setSent(false);
  }, [open]);

  return (
    <Modal open={open} onClose={onClose} title="Request a lot quote">
      {sent ? (
        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-700">
            <Icon name="check" className="h-6 w-6" strokeWidth={2.5} />
          </span>
          <h3 className="mt-3 text-lg font-semibold text-gray-900">Thanks, your quote request is in.</h3>
          <p className="mt-1 text-sm text-gray-600">
            A sales rep would usually reply within one business day. (Demo only: nothing was sent.)
          </p>
          <button type="button" onClick={onClose} className={`${btn.primary} mt-5`} data-autofocus>
            Done
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="space-y-4"
        >
          <p className="text-sm text-gray-700">
            Buying more than we list? Tell us what you need for <span className="font-semibold">{product.name}</span> and
            we will quote a lot price.
          </p>
          <Field label="Business name" required>
            {(id) => <input id={id} required defaultValue={account.business} className={inputCls} data-autofocus />}
          </Field>
          <Field label="Email" required>
            {(id) => <input id={id} type="email" required defaultValue={account.email} className={inputCls} />}
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Quantity needed" required>
              {(id) => <input id={id} type="number" min="1" required defaultValue={25} className={inputCls} />}
            </Field>
            <Field label="Lowest grade OK">
              {(id) => (
                <select id={id} className={inputCls} defaultValue={product.grade}>
                  <option>A</option>
                  <option>B</option>
                  <option>C</option>
                  <option>For Parts</option>
                </select>
              )}
            </Field>
          </div>
          <Field label="Notes (optional)">
            {(id) => <textarea id={id} rows={3} className={inputCls} placeholder="Delivery timing, mixed models, etc." />}
          </Field>
          <DemoNote>Demo form. Nothing is sent or saved.</DemoNote>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className={btn.secondary}>
              Cancel
            </button>
            <button type="submit" className={btn.primary}>
              Send quote request
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const product = productsById[id];
  const { addToCart } = useStore();
  const [view, setView] = useState(0);
  const [qty, setQty] = useState(1);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    setView(0);
    setQty(1);
  }, [id]);
  usePageTitle(product?.name || 'Part not found');

  if (!product) return <NotFound />;

  // Gallery: real photos first, then gray placeholders for the remaining views (4 tiles total)
  const photos = product.images.map((_, i) => ({ key: `photo-${i}`, label: 'Photo', imageIndex: i }));
  const gallery = [
    ...photos,
    ...views.slice(photos.length ? 1 : 0).map((v) => ({ key: v, label: v, placeholder: true })),
  ].slice(0, 4);
  const shown = gallery[view] || gallery[0];
  const photoCredit = shown.placeholder ? null : imagesById[product.images[shown.imageIndex]];

  const cat = categories.find((c) => c.id === product.category);
  const isDonor = product.category === 'donor';
  const stock = stockLabel(product.stock);
  const unit = unitPrice(product, qty);
  const activeTier = tierFor(product, qty);
  const next = nextTierFor(product, qty);
  const related = products
    .filter((p) => p.id !== product.id && p.compatible.some((m) => product.compatible.includes(m)))
    .sort((a, b) => (a.category === product.category ? -1 : 1) - (b.category === product.category ? -1 : 1))
    .slice(0, 4);

  const tierRows = [
    { label: `1 to ${product.volumeTiers[0].min - 1}`, pct: 0, min: 1 },
    ...product.volumeTiers.map((t, i, arr) => ({
      label: arr[i + 1] ? `${t.min} to ${arr[i + 1].min - 1}` : `${t.min}+`,
      pct: t.pct,
      min: t.min,
    })),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          isDonor ? { label: 'Donor Units', to: '/donor-units' } : { label: cat.name, to: `/parts/${cat.id}` },
          { label: product.name },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <ProductImage
            product={product}
            label={shown.label}
            imageIndex={shown.imageIndex}
            placeholder={shown.placeholder}
            className="aspect-square sm:aspect-[4/3]"
            iconSize="h-24 w-24"
          />
          <div className="mt-3 grid grid-cols-4 gap-2" role="group" aria-label="Photo views">
            {gallery.map((g, i) => (
              <button
                key={g.key}
                type="button"
                onClick={() => setView(i)}
                aria-pressed={view === i}
                aria-label={g.placeholder ? `Show ${g.label.toLowerCase()} view placeholder` : `Show photo ${i + 1}`}
                className={`rounded-md border-2 p-0.5 ${view === i ? 'border-brand-700' : 'border-transparent hover:border-gray-300'}`}
              >
                <ProductImage
                  product={product}
                  label={g.label}
                  imageIndex={g.imageIndex}
                  placeholder={g.placeholder}
                  className="aspect-square"
                  iconSize="h-6 w-6"
                />
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-600">
            Representative photo. A real listing would show the actual item.
            {photoCredit && (
              <>
                {' '}
                Photo: {photoCredit.creator}, {photoCredit.license}.{' '}
                <Link to="/image-credits" className="underline hover:text-brand-700">
                  Image credits
                </Link>
              </>
            )}
          </p>
        </div>

        {/* Buy box */}
        <div>
          <div className="flex flex-wrap gap-2">
            <GradeBadge grade={product.grade} size="lg" />
            <InfoBadge icon="clipboard">Tested</InfoBadge>
            <InfoBadge icon="shield">30-day warranty</InfoBadge>
            {(product.category === 'storage' || isDonor) && <InfoBadge icon="lock">Certified data wipe</InfoBadge>}
          </div>
          <h1 className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">{product.name}</h1>
          <p className="mt-1 text-sm text-gray-600">
            Part # <span className="font-mono text-gray-800">{product.sku}</span>
          </p>
          <p className="mt-3 text-gray-700">{product.description}</p>

          <div className="mt-5 flex items-end gap-3">
            <p className="text-3xl font-bold text-gray-900">{fmt(unit)}</p>
            {activeTier && (
              <p className="pb-1 text-sm">
                <span className="text-gray-500 line-through">{fmt(product.price)}</span>{' '}
                <span className="font-semibold text-brand-700">{activeTier.pct}% volume discount</span>
              </p>
            )}
          </div>
          <p className="text-sm text-gray-600">
            per unit · Your {account.tier} trade discount ({account.discountPct}% off) is applied in the cart.
          </p>
          <p className={`mt-2 flex items-center gap-1.5 text-sm font-semibold ${stock.cls}`}>
            <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
            {stock.text}
          </p>

          {/* Volume pricing */}
          <div className="mt-5 overflow-hidden rounded-lg border border-gray-200">
            <table className="w-full text-sm">
              <caption className="bg-gray-50 px-4 py-2 text-left font-semibold text-gray-900">Volume pricing</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Quantity</th>
                  <th scope="col">Price each</th>
                  <th scope="col">Savings</th>
                </tr>
              </thead>
              <tbody>
                {tierRows.map((r) => {
                  const active = (activeTier?.min || 1) === r.min;
                  return (
                    <tr key={r.label} className={`border-t border-gray-200 ${active ? 'bg-brand-50' : ''}`}>
                      <td className="px-4 py-2 text-gray-800">
                        {r.label} units {active && <span className="sr-only">(your quantity)</span>}
                      </td>
                      <td className="px-4 py-2 font-semibold text-gray-900">{fmt(product.price * (1 - r.pct / 100))} each</td>
                      <td className="px-4 py-2 text-right text-brand-700">{r.pct ? `Save ${r.pct}%` : ''}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <QtyStepper value={qty} onChange={setQty} max={product.stock} />
            <button type="button" onClick={() => addToCart(product.id, qty)} className={`${btn.primary} flex-1 py-3 text-base`}>
              <Icon name="cart" />
              Add to cart · {fmt(unit * qty)}
            </button>
          </div>
          {next && (
            <p className="mt-2 text-sm text-gray-700">
              Add {next.min - qty} more to get {next.pct}% off each unit.
            </p>
          )}
          <button type="button" onClick={() => setQuoteOpen(true)} className={`${btn.secondary} mt-3 w-full`}>
            <Icon name="package" className="h-4 w-4" />
            Request a lot quote
          </button>

          <ul className="mt-5 space-y-2 rounded-lg bg-gray-50 p-4 text-sm text-gray-700">
            <li className="flex gap-2">
              <Icon name="truck" className="h-5 w-5 shrink-0 text-gray-600" /> Ships in 1 business day. Free ground shipping
              over $150.
            </li>
            <li className="flex gap-2">
              <Icon name="shield" className="h-5 w-5 shrink-0 text-gray-600" /> 30-day warranty from delivery.{' '}
              <Link to="/help?section=warranty" className="font-medium text-brand-700 underline">
                Details
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Details */}
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <section className="rounded-lg border border-gray-200 p-5 lg:col-span-2" aria-labelledby="tests-title">
          {isDonor ? (
            <>
              <h2 id="tests-title" className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                <Icon name="clipboard" className="text-brand-700" /> Parts-condition checklist
              </h2>
              <p className="mb-4 mt-1 text-sm text-gray-600">Each part was checked on our bench before listing.</p>
              <Checklist items={product.checklist} />
            </>
          ) : (
            <>
              <h2 id="tests-title" className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                <Icon name="clipboard" className="text-brand-700" /> Test results
              </h2>
              <p className="mb-4 mt-1 text-sm text-gray-600">Tests run on this lot before listing.</p>
              <ul className="divide-y divide-gray-200 rounded-md border border-gray-200">
                {product.testResults.map((t) => (
                  <li key={t.name} className="flex items-start gap-3 px-4 py-3">
                    <Icon
                      name={t.result === 'pass' ? 'checkCircle' : 'xCircle'}
                      className={`mt-0.5 h-5 w-5 shrink-0 ${t.result === 'pass' ? 'text-green-700' : 'text-red-700'}`}
                    />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{t.name}</p>
                      <p className="text-sm text-gray-600">{t.detail}</p>
                    </div>
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-bold ${
                        t.result === 'pass' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {t.result === 'pass' ? 'PASSED' : 'FAILED'}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2 className="mt-8 text-lg font-semibold text-gray-900">Specifications</h2>
          <dl className="mt-3 divide-y divide-gray-200 rounded-md border border-gray-200 text-sm">
            {Object.entries(product.specs).map(([k, v]) => (
              <div key={k} className="grid grid-cols-3 gap-4 px-4 py-2.5">
                <dt className="font-medium text-gray-700">{k}</dt>
                <dd className="col-span-2 text-gray-900">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="space-y-6">
          <section className="rounded-lg border border-gray-200 p-5" aria-labelledby="compat-title">
            <h2 id="compat-title" className="flex items-center gap-2 text-lg font-semibold text-gray-900">
              <Icon name="laptop" className="text-brand-700" /> Compatible models
            </h2>
            <ul className="mt-3 space-y-1">
              {product.compatible.map((mid) => {
                const m = modelsById[mid];
                return (
                  <li key={mid}>
                    <Link
                      to={`/shop-by-model/${mid}`}
                      className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm text-gray-800 hover:bg-brand-50 hover:text-brand-800"
                    >
                      <span>
                        <span className="text-gray-500">{m.brand}</span> {m.name}
                      </span>
                      <Icon name="chevronRight" className="h-4 w-4 text-gray-400" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="rounded-lg border border-gray-200 p-5" aria-labelledby="grade-title">
            <h2 id="grade-title" className="text-lg font-semibold text-gray-900">
              What “{gradeInfo[product.grade].label}” means
            </h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="font-medium text-gray-900">Function</dt>
                <dd className="text-gray-700">{gradeInfo[product.grade].function}</dd>
              </div>
              <div>
                <dt className="font-medium text-gray-900">Cosmetic</dt>
                <dd className="text-gray-700">{gradeInfo[product.grade].cosmetic}</dd>
              </div>
            </dl>
            <Link to="/help?section=grading" className="mt-3 inline-block text-sm font-medium text-brand-700 underline">
              Full grading guide
            </Link>
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12" aria-labelledby="related-title">
          <h2 id="related-title" className="mb-4 text-xl font-bold text-gray-900">
            Other parts for the same models
          </h2>
          <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <LotQuoteModal product={product} open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </div>
  );
}
