import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import { Breadcrumbs, btn, usePageTitle } from '../components/ui';
import { brands, categories, models, modelsById, products } from '../data/mockData';

function Step({ n, title, done, children }) {
  return (
    <section className="rounded-lg border border-gray-200 bg-white p-5">
      <h2 className="flex items-center gap-3 text-lg font-semibold text-gray-900">
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold ${
            done ? 'bg-brand-700 text-white' : 'bg-gray-200 text-gray-800'
          }`}
          aria-hidden="true"
        >
          {done ? <Icon name="check" className="h-4 w-4" strokeWidth={3} /> : n}
        </span>
        <span>
          <span className="sr-only">Step {n}: </span>
          {title}
        </span>
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function ShopByModel() {
  const { modelId } = useParams();
  const navigate = useNavigate();
  const model = modelId ? modelsById[modelId] : null;
  const [brand, setBrand] = useState(model?.brand || null);

  useEffect(() => {
    if (model) setBrand(model.brand);
  }, [model]);

  usePageTitle(model ? `Parts for ${model.brand} ${model.name}` : 'Shop by Model');

  const compatible = model ? products.filter((p) => p.compatible.includes(model.id)) : [];
  const grouped = categories
    .map((c) => ({ ...c, items: compatible.filter((p) => p.category === c.id) }))
    .filter((g) => g.items.length);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          model ? { label: 'Shop by Model', to: '/shop-by-model' } : { label: 'Shop by Model' },
          ...(model ? [{ label: `${model.brand} ${model.name}` }] : []),
        ]}
      />
      <h1 className="text-3xl font-bold text-gray-900">Shop by Model</h1>
      <p className="mt-2 max-w-3xl text-gray-700">
        Pick your laptop’s brand and model. We will only show parts we have confirmed fit that model.
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Step n={1} title="Choose a brand" done={!!brand}>
          <div className="grid grid-cols-3 gap-2" role="group" aria-label="Brand">
            {brands.map((b) => (
              <button
                key={b}
                type="button"
                aria-pressed={brand === b}
                onClick={() => {
                  setBrand(b);
                  if (model && model.brand !== b) navigate('/shop-by-model');
                }}
                className={`rounded-md border-2 px-3 py-4 text-base font-semibold ${
                  brand === b
                    ? 'border-brand-700 bg-brand-50 text-brand-800'
                    : 'border-gray-200 text-gray-800 hover:border-gray-400'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </Step>

        <Step n={2} title="Choose a model" done={!!model}>
          {brand ? (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3" role="group" aria-label={`${brand} models`}>
              {models
                .filter((m) => m.brand === brand)
                .map((m) => (
                  <Link
                    key={m.id}
                    to={`/shop-by-model/${m.id}`}
                    aria-current={model?.id === m.id ? 'true' : undefined}
                    className={`rounded-md border-2 px-3 py-3 text-left ${
                      model?.id === m.id
                        ? 'border-brand-700 bg-brand-50 text-brand-800'
                        : 'border-gray-200 text-gray-800 hover:border-gray-400'
                    }`}
                  >
                    <span className="block font-semibold">{m.name}</span>
                    <span className="block text-xs text-gray-600">
                      {m.size} · {m.year}
                    </span>
                  </Link>
                ))}
            </div>
          ) : (
            <p className="text-sm text-gray-600">Choose a brand first.</p>
          )}
        </Step>
      </div>

      {model && (
        <section className="mt-8" aria-labelledby="results-title">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-gray-200 pb-4">
            <div>
              <h2 id="results-title" className="text-2xl font-bold text-gray-900">
                {compatible.length} parts for the {model.brand} {model.name}
              </h2>
              <p className="mt-1 text-sm text-gray-600">All in stock and tested. Jump to a section:</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {grouped.map((g) => (
                  <li key={g.id}>
                    <a
                      href={`#sec-${g.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(`sec-${g.id}`)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-block rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-800 hover:bg-brand-50 hover:text-brand-800"
                    >
                      {g.name} ({g.items.length})
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {model.id === 'thinkpad-x280' && (
            <p className="mt-4 flex items-start gap-2 rounded-md bg-blue-50 p-3 text-sm text-blue-900">
              <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0" />
              The ThinkPad X280 has RAM soldered to the motherboard, so no memory modules are listed. It uses a short M.2
              2242 SSD.
            </p>
          )}

          <div className="mt-6 space-y-10">
            {grouped.map((g) => (
              <section key={g.id} id={`sec-${g.id}`} className="scroll-mt-4" aria-labelledby={`h-${g.id}`}>
                <h3 id={`h-${g.id}`} className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <Icon name={g.icon} className="h-5 w-5 text-brand-700" /> {g.name}
                </h3>
                <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {g.items.map((p) => (
                    <li key={p.id}>
                      <ProductCard product={p} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-lg border border-gray-200 bg-gray-50 p-5 sm:flex-row sm:items-center">
            <p className="text-gray-700">
              <span className="font-semibold text-gray-900">Need something not listed for the {model.name}?</span> Hinges,
              fans and cables come in with every donor unit.
            </p>
            <Link to="/forms/sourcing-request" className={btn.secondary}>
              Request a part
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
