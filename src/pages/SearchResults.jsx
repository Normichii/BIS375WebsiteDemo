import { Link, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import { Breadcrumbs, btn, usePageTitle } from '../components/ui';
import { categories, models, modelsById, products } from '../data/mockData';
import { normalize } from '../utils/pricing';

function searchAll(raw) {
  const words = raw.trim().split(/\s+/).map(normalize).filter(Boolean);
  if (!words.length) return { models: [], products: [] };

  const modelHay = (m) => normalize(`${m.brand} ${m.name}`);
  const matchedModels = models.filter((m) => words.every((w) => modelHay(m).includes(w)));

  const productHay = (p) => {
    const cat = categories.find((c) => c.id === p.category);
    return normalize(
      [p.name, p.sku, cat.name, p.grade, ...p.compatible.map((id) => `${modelsById[id].brand} ${modelsById[id].name}`)].join(' ')
    );
  };
  const matchedProducts = products.filter((p) => words.every((w) => productHay(p).includes(w)));
  // An exact part-number match goes first
  const q = normalize(raw);
  matchedProducts.sort((a, b) => (normalize(b.sku) === q) - (normalize(a.sku) === q));
  return { models: matchedModels, products: matchedProducts };
}

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  usePageTitle(q ? `Search: ${q}` : 'Search');
  const results = searchAll(q);
  const total = results.products.length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Search' }]} />
      <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
        {q ? `${total} ${total === 1 ? 'result' : 'results'} for “${q}”` : 'Search parts'}
      </h1>
      {!q && (
        <p className="mt-2 text-gray-600">
          Type a laptop model (like “T480”) or a part number (like “RST-RAM-8G24-A”) in the search bar.
        </p>
      )}

      {results.models.length > 0 && (
        <section className="mt-6 rounded-lg border border-brand-200 bg-brand-50 p-4" aria-labelledby="model-matches">
          <h2 id="model-matches" className="text-sm font-semibold text-brand-900">
            Matching laptop models
          </h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {results.models.map((m) => (
              <li key={m.id}>
                <Link
                  to={`/shop-by-model/${m.id}`}
                  className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 ring-1 ring-brand-200 hover:ring-brand-600"
                >
                  <Icon name="laptop" className="h-4 w-4 text-brand-700" />
                  All parts for {m.brand} {m.name}
                  <Icon name="arrowRight" className="h-4 w-4 text-brand-700" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {total > 0 ? (
        <ul className="mt-6 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {results.products.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      ) : (
        q && (
          <div className="mt-8 rounded-lg border border-dashed border-gray-300 p-10 text-center">
            <p className="font-semibold text-gray-900">No parts found for “{q}”.</p>
            <p className="mt-1 text-sm text-gray-600">Check the model name or part number, or let us find it for you.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Link to="/shop-by-model" className={btn.secondary}>
                Shop by Model
              </Link>
              <Link to="/forms/sourcing-request" className={btn.primary}>
                Send a sourcing request
              </Link>
            </div>
          </div>
        )
      )}
    </div>
  );
}
