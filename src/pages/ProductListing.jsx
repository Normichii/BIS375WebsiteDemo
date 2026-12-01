import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import { Breadcrumbs, GradeBadge, btn, inputCls, usePageTitle } from '../components/ui';
import { brands, categories, grades, models, modelsById, products } from '../data/mockData';
import NotFound from './NotFound';

const emptyFilters = { brands: [], models: [], grades: [], min: '', max: '' };

const productBrands = (p) => new Set(p.compatible.map((id) => modelsById[id]?.brand));

function CheckboxGroup({ legend, options, selected, onToggle, render }) {
  return (
    <fieldset className="border-b border-gray-200 py-4">
      <legend className="mb-2 text-sm font-semibold text-gray-900">{legend}</legend>
      <div className="space-y-2">
        {options.map((o) => {
          const value = typeof o === 'string' ? o : o.value;
          const id = `f-${legend}-${value}`.replace(/\s+/g, '-');
          return (
            <div key={value} className="flex items-center gap-2">
              <input
                id={id}
                type="checkbox"
                checked={selected.includes(value)}
                onChange={() => onToggle(value)}
                className="h-4 w-4 rounded border-gray-400 text-brand-700 accent-brand-700"
              />
              <label htmlFor={id} className="flex flex-1 items-center justify-between text-sm text-gray-800">
                {render ? render(o) : value}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function ProductListing() {
  const { category } = useParams();
  const cat = category ? categories.find((c) => c.id === category) : null;
  const [filters, setFilters] = useState(emptyFilters);
  const [sort, setSort] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => setFilters(emptyFilters), [category]);
  usePageTitle(cat ? cat.name : 'All Parts');

  const base = useMemo(
    () => (cat ? products.filter((p) => p.category === cat.id) : products.filter((p) => p.category !== 'donor')),
    [cat]
  );

  const toggle = (key) => (value) =>
    setFilters((f) => ({
      ...f,
      [key]: f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value],
    }));

  const visibleModels = models.filter((m) => !filters.brands.length || filters.brands.includes(m.brand));

  const results = useMemo(() => {
    const min = parseFloat(filters.min);
    const max = parseFloat(filters.max);
    const list = base.filter((p) => {
      if (filters.brands.length && !filters.brands.some((b) => productBrands(p).has(b))) return false;
      if (filters.models.length && !filters.models.some((m) => p.compatible.includes(m))) return false;
      if (filters.grades.length && !filters.grades.includes(p.grade)) return false;
      if (!Number.isNaN(min) && p.price < min) return false;
      if (!Number.isNaN(max) && p.price > max) return false;
      return true;
    });
    if (sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }, [base, filters, sort]);

  if (category && !cat) return <NotFound />;

  const activeCount =
    filters.brands.length + filters.models.length + filters.grades.length + (filters.min ? 1 : 0) + (filters.max ? 1 : 0);

  const filterPanel = (
    <div>
      <div className="flex items-center justify-between pb-2">
        <h2 className="text-base font-semibold text-gray-900">Filters</h2>
        {activeCount > 0 && (
          <button type="button" onClick={() => setFilters(emptyFilters)} className="text-sm font-medium text-brand-700 hover:underline">
            Clear all ({activeCount})
          </button>
        )}
      </div>
      <CheckboxGroup legend="Brand" options={brands} selected={filters.brands} onToggle={toggle('brands')} />
      <CheckboxGroup
        legend="Model"
        options={visibleModels.map((m) => ({ value: m.id, label: m.name }))}
        selected={filters.models}
        onToggle={toggle('models')}
        render={(o) => o.label}
      />
      <CheckboxGroup
        legend="Grade"
        options={grades}
        selected={filters.grades}
        onToggle={toggle('grades')}
        render={(g) => <GradeBadge grade={g} />}
      />
      <fieldset className="py-4">
        <legend className="mb-2 text-sm font-semibold text-gray-900">Price range</legend>
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <label htmlFor="price-min" className="sr-only">
              Minimum price in dollars
            </label>
            <input
              id="price-min"
              type="number"
              min="0"
              inputMode="decimal"
              placeholder="$ Min"
              value={filters.min}
              onChange={(e) => setFilters((f) => ({ ...f, min: e.target.value }))}
              className={inputCls}
            />
          </div>
          <span className="text-gray-500" aria-hidden="true">
            to
          </span>
          <div className="flex-1">
            <label htmlFor="price-max" className="sr-only">
              Maximum price in dollars
            </label>
            <input
              id="price-max"
              type="number"
              min="0"
              inputMode="decimal"
              placeholder="$ Max"
              value={filters.max}
              onChange={(e) => setFilters((f) => ({ ...f, max: e.target.value }))}
              className={inputCls}
            />
          </div>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[
            ['Under $25', '', '25'],
            ['$25 to $75', '25', '75'],
            ['$75+', '75', ''],
          ].map(([label, min, max]) => (
            <button
              key={label}
              type="button"
              onClick={() => setFilters((f) => ({ ...f, min, max }))}
              className="rounded-full border border-gray-300 px-2.5 py-1 text-xs font-medium text-gray-700 hover:border-brand-600 hover:text-brand-800"
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs
        items={[{ label: 'Home', to: '/' }, ...(cat ? [{ label: 'All Parts', to: '/parts' }, { label: cat.name }] : [{ label: 'All Parts' }])]}
      />
      <h1 className="text-3xl font-bold text-gray-900">{cat ? cat.name : 'All Parts'}</h1>
      <p className="mt-1 text-gray-700">{cat ? cat.blurb : 'Every tested part we have in stock, across all categories.'}</p>

      {/* Category tabs */}
      <nav aria-label="Categories" className="mt-5 -mx-4 overflow-x-auto px-4">
        <ul className="flex gap-2 whitespace-nowrap">
          <li>
            <Link
              to="/parts"
              aria-current={!cat ? 'page' : undefined}
              className={`inline-block rounded-full px-3.5 py-1.5 text-sm font-medium ${
                !cat ? 'bg-brand-700 text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              All
            </Link>
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              <Link
                to={c.id === 'donor' ? '/donor-units' : `/parts/${c.id}`}
                aria-current={cat?.id === c.id ? 'page' : undefined}
                className={`inline-block rounded-full px-3.5 py-1.5 text-sm font-medium ${
                  cat?.id === c.id ? 'bg-brand-700 text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-[250px_1fr]">
        {/* Desktop filters */}
        <aside className="hidden lg:block" aria-label="Product filters">
          {filterPanel}
        </aside>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3">
            <p className="text-sm text-gray-700" aria-live="polite">
              <span className="font-semibold text-gray-900">{results.length}</span> {results.length === 1 ? 'part' : 'parts'} found
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className={`${btn.secondary} lg:hidden`}
                aria-expanded={showFilters}
                aria-controls="mobile-filters"
                onClick={() => setShowFilters((s) => !s)}
              >
                <Icon name="filter" className="h-4 w-4" />
                Filters{activeCount ? ` (${activeCount})` : ''}
              </button>
              <label htmlFor="sort" className="text-sm text-gray-700">
                Sort by
              </label>
              <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className={`${inputCls} w-auto`}>
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </div>
          </div>

          {showFilters && (
            <div id="mobile-filters" className="mt-3 rounded-lg border border-gray-200 p-4 lg:hidden">
              {filterPanel}
              <button type="button" className={`${btn.primary} w-full`} onClick={() => setShowFilters(false)}>
                Show {results.length} results
              </button>
            </div>
          )}

          {results.length ? (
            <ul className="mt-5 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3">
              {results.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-10 rounded-lg border border-dashed border-gray-300 p-10 text-center">
              <p className="font-semibold text-gray-900">No parts match these filters.</p>
              <p className="mt-1 text-sm text-gray-600">Try removing a filter, or ask us to source it for you.</p>
              <div className="mt-4 flex justify-center gap-3">
                <button type="button" onClick={() => setFilters(emptyFilters)} className={btn.secondary}>
                  Clear filters
                </button>
                <Link to="/forms/sourcing-request" className={btn.primary}>
                  Request a part
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
