import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import { SearchBar } from '../components/Header';
import { GradeBadge, SectionHeading, btn, inputCls, usePageTitle } from '../components/ui';
import { brands, categories, gradeInfo, models, products } from '../data/mockData';

const trust = [
  { icon: 'shield', title: '30-day warranty', text: 'If it does not work as described, we replace or refund it.' },
  { icon: 'lock', title: 'Certified data wipe', text: 'Every drive wiped to NIST SP 800-88, with a certificate.' },
  { icon: 'clipboard', title: 'Tested and graded', text: 'Test results posted on every listing. Graded A, B, C or For Parts.' },
  { icon: 'tag', title: 'Volume pricing', text: 'Prices drop automatically at 5+ and 10+ units.' },
];

const audiences = [
  { icon: 'wrench', title: 'Refurbishers', text: 'Restock parts by model and save more the more you buy.' },
  { icon: 'building', title: 'Repair shops', text: 'Get the exact part for the laptop on your bench.' },
  { icon: 'school', title: 'Schools & districts', text: 'Keep student laptops running longer. Pay by PO with Net 30.' },
];

function QuickModelPicker() {
  const navigate = useNavigate();
  const [brand, setBrand] = useState('Dell');
  const [model, setModel] = useState('latitude-5490');
  const brandModels = models.filter((m) => m.brand === brand);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        navigate(`/shop-by-model/${model}`);
      }}
      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
      aria-labelledby="quick-picker-title"
    >
      <h2 id="quick-picker-title" className="flex items-center gap-2 text-lg font-semibold text-gray-900">
        <Icon name="laptop" className="h-5 w-5 text-brand-700" />
        Find parts for your laptop
      </h2>
      <p className="mt-1 text-sm text-gray-600">Choose a model to see every compatible part we have in stock.</p>
      <div className="mt-4 space-y-3">
        <div>
          <label htmlFor="qp-brand" className="mb-1 block text-sm font-medium text-gray-800">
            Brand
          </label>
          <select
            id="qp-brand"
            value={brand}
            onChange={(e) => {
              setBrand(e.target.value);
              setModel(models.find((m) => m.brand === e.target.value).id);
            }}
            className={inputCls}
          >
            {brands.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="qp-model" className="mb-1 block text-sm font-medium text-gray-800">
            Model
          </label>
          <select id="qp-model" value={model} onChange={(e) => setModel(e.target.value)} className={inputCls}>
            {brandModels.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className={`${btn.primary} w-full`}>
          Show compatible parts
          <Icon name="arrowRight" className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

export default function Home() {
  usePageTitle(null);
  const donors = products.filter((p) => p.category === 'donor' && p.newThisWeek);
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const countBy = (cat) => products.filter((p) => p.category === cat).length;

  return (
    <>
      {/* Hero */}
      <section className="border-b border-gray-200 bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-[1fr_380px] lg:py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Used parts for business laptops</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Tested, graded laptop parts for refurbishers, repair shops and schools.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-700">
              We take apart retired business laptops, test every part, and sell them with posted test results, a clear grade
              and a 30-day warranty. Every drive is wiped with certified software.
            </p>
            <div className="mt-6 max-w-2xl">
              <SearchBar size="lg" id="hero-search" />
              <p className="mt-2 text-sm text-gray-600">
                Try{' '}
                <Link to="/search?q=T480" className="font-medium text-brand-700 underline">
                  T480
                </Link>
                ,{' '}
                <Link to="/search?q=Latitude%205490" className="font-medium text-brand-700 underline">
                  Latitude 5490
                </Link>{' '}
                or{' '}
                <Link to="/search?q=RST-SSD-256N-A" className="font-medium text-brand-700 underline">
                  RST-SSD-256N-A
                </Link>
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/shop-by-model" className={`${btn.primary} px-6 py-3 text-base`}>
                <Icon name="laptop" />
                Shop by Model
              </Link>
              <Link to="/forms/trade-account" className={`${btn.secondary} px-6 py-3 text-base`}>
                Open a trade account
              </Link>
            </div>
          </div>
          <QuickModelPicker />
        </div>
      </section>

      {/* Trust badges */}
      <section aria-label="Why buy from us" className="border-b border-gray-200 bg-white">
        <ul className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((t) => (
            <li key={t.title} className="flex gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <Icon name={t.icon} className="h-6 w-6" />
              </span>
              <div>
                <h2 className="font-semibold text-gray-900">{t.title}</h2>
                <p className="text-sm text-gray-600">{t.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12">
        {/* Categories */}
        <section>
          <SectionHeading
            title="Shop by category"
            action={
              <Link to="/parts" className={btn.ghost}>
                View all parts <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            }
          />
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  to={c.id === 'donor' ? '/donor-units' : `/parts/${c.id}`}
                  className="flex h-full flex-col items-center rounded-lg border border-gray-200 bg-white p-4 text-center hover:border-brand-600 hover:bg-brand-50"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-700">
                    <Icon name={c.icon} className="h-8 w-8" strokeWidth={1.5} />
                  </span>
                  <span className="mt-3 text-sm font-semibold text-gray-900">{c.name}</span>
                  <span className="mt-0.5 text-xs text-gray-600">{countBy(c.id)} listings</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Donor stock */}
        <section>
          <SectionHeading
            title="New donor stock this week"
            subtitle="Whole laptops sold for parts. Every unit comes with a checklist of which parts passed and which failed."
            action={
              <Link to="/donor-units" className={btn.ghost}>
                All donor units <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            }
          />
          <ul className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {donors.map((p) => (
              <li key={p.id} className="w-64 shrink-0 snap-start sm:w-auto">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>

        {/* Popular models */}
        <section>
          <SectionHeading title="Popular models" subtitle="Jump straight to every compatible part we stock." />
          <ul className="flex flex-wrap gap-2">
            {models.map((m) => (
              <li key={m.id}>
                <Link
                  to={`/shop-by-model/${m.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 hover:border-brand-600 hover:text-brand-800"
                >
                  <span className="text-gray-500">{m.brand}</span> {m.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Featured */}
        <section>
          <SectionHeading title="Popular parts" subtitle="What refurbishers are reordering this month." />
          <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>

        {/* Grading strip */}
        <section className="rounded-xl border border-gray-200 bg-gray-50 p-6 sm:p-8">
          <SectionHeading
            title="Know exactly what you are getting"
            subtitle="Every part gets a grade after testing. No vague words like “used, good condition.”"
            action={
              <Link to="/help?section=grading" className={btn.secondary}>
                Read the grading guide
              </Link>
            }
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(gradeInfo).map(([g, info]) => (
              <li key={g} className="rounded-lg border border-gray-200 bg-white p-4">
                <GradeBadge grade={g} size="lg" />
                <p className="mt-2 text-sm text-gray-700">{info.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Who we serve + sustainability */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div>
            <SectionHeading title="Built for the people who fix computers" />
            <ul className="space-y-4">
              {audiences.map((a) => (
                <li key={a.title} className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-gray-100 text-gray-700">
                    <Icon name={a.icon} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{a.title}</h3>
                    <p className="text-sm text-gray-600">{a.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-between rounded-xl bg-brand-800 p-6 text-white sm:p-8">
            <div>
              <Icon name="leaf" className="h-8 w-8 text-brand-200" />
              <h2 className="mt-3 text-2xl font-bold">Every reused part is one less piece of e-waste.</h2>
              <p className="mt-2 text-brand-100">
                Parts we cannot sell go to a certified e-waste recycling partner. Nothing goes to landfill.
              </p>
              <p className="mt-6 text-4xl font-bold">48,250 lbs</p>
              <p className="text-sm text-brand-100">of e-waste kept out of landfills (sample data)</p>
            </div>
            <Link
              to="/about"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-brand-800 hover:bg-brand-50"
            >
              Our sustainability story <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Sourcing CTA */}
        <section className="flex flex-col items-start justify-between gap-4 rounded-xl border-2 border-dashed border-gray-300 p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Can’t find a part? We’ll find it.</h2>
            <p className="mt-1 text-gray-600">Tell us the model and part, and we will check incoming donor stock for you.</p>
          </div>
          <Link to="/forms/sourcing-request" className={btn.primary}>
            Send a sourcing request
          </Link>
        </section>
      </div>
    </>
  );
}
