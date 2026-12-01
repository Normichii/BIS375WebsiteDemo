import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon';
import { AccordionItem, Breadcrumbs, GradeBadge, btn, usePageTitle } from '../components/ui';
import { faqs, gradeInfo } from '../data/mockData';
import { SHIPPING_METHODS, fmt } from '../utils/pricing';

const sections = [
  { id: 'grading', label: 'Grading guide', icon: 'clipboard' },
  { id: 'warranty', label: 'Warranty & returns', icon: 'shield' },
  { id: 'shipping', label: 'Shipping', icon: 'truck' },
  { id: 'faq', label: 'FAQ', icon: 'info' },
];

// HashRouter uses the URL hash for routing, so in-page jumps use scrollIntoView instead of #anchors.
const jump = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  el.focus({ preventScroll: true });
};

export default function HelpCenter() {
  usePageTitle('Help Center');
  const [params] = useSearchParams();
  const section = params.get('section');

  useEffect(() => {
    if (section) setTimeout(() => jump(section), 50);
  }, [section]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Help Center' }]} />
      <h1 className="text-3xl font-bold text-gray-900">Help Center</h1>
      <p className="mt-2 max-w-2xl text-gray-700">How we grade parts, what our warranty covers, how shipping works, and answers to common questions.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Help sections" className="lg:sticky lg:top-4 lg:h-fit">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {sections.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => jump(s.id)}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium text-gray-800 ring-1 ring-gray-200 hover:bg-brand-50 hover:text-brand-800 lg:ring-0"
                >
                  <Icon name={s.icon} className="h-4 w-4 text-brand-700" />
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-14">
          {/* Grading */}
          <section id="grading" tabIndex={-1} className="scroll-mt-4 focus:outline-none" aria-labelledby="grading-h">
            <h2 id="grading-h" className="text-2xl font-bold text-gray-900">
              Grading guide
            </h2>
            <p className="mt-2 text-gray-700">
              Every part is tested first, then graded. The grade tells you how well it works and how it looks. Test results are
              posted on every product page.
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {Object.entries(gradeInfo).map(([g, info]) => (
                <article key={g} className="rounded-lg border border-gray-200 p-5">
                  <GradeBadge grade={g} size="lg" />
                  <p className="mt-3 font-semibold text-gray-900">{info.summary}</p>
                  <dl className="mt-3 space-y-2 text-sm">
                    <div>
                      <dt className="font-medium text-gray-900">Function</dt>
                      <dd className="text-gray-700">{info.function}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-gray-900">Cosmetic</dt>
                      <dd className="text-gray-700">{info.cosmetic}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-gray-900">Best for</dt>
                      <dd className="text-gray-700">{info.bestFor}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
            <h3 className="mt-8 text-lg font-semibold text-gray-900">What we test, by part type</h3>
            <div className="mt-3 overflow-x-auto rounded-lg border border-gray-200">
              <table className="w-full min-w-[560px] text-sm">
                <thead className="bg-gray-50 text-left text-gray-600">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 font-medium">Part</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Tests</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-800">
                  {[
                    ['RAM', 'Multi-pass memory diagnostic (4 full passes), SPD read, contact inspection'],
                    ['SSDs & hard drives', 'SMART health, power-on hours, speed test, surface scan, certified data wipe'],
                    ['Screens', 'Dead/stuck pixels, backlight uniformity, color gradient, connector check'],
                    ['Batteries', 'Health % vs. design capacity, cycle count, charge/discharge test, swelling check'],
                    ['Keyboards', 'Every key registered, backlight levels, pointing stick, ribbon cable'],
                    ['Motherboards', 'POST, OS boot, every port, video out, BIOS/remote-lock check'],
                  ].map(([p, t]) => (
                    <tr key={p}>
                      <th scope="row" className="px-4 py-2.5 text-left font-medium text-gray-900">
                        {p}
                      </th>
                      <td className="px-4 py-2.5">{t}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Warranty */}
          <section id="warranty" tabIndex={-1} className="scroll-mt-4 focus:outline-none" aria-labelledby="warranty-h">
            <h2 id="warranty-h" className="text-2xl font-bold text-gray-900">
              Warranty & returns
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-gray-200 p-5">
                <h3 className="flex items-center gap-2 font-semibold text-gray-900">
                  <Icon name="shield" className="text-brand-700" /> 30-day warranty
                </h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-gray-700">
                  <li>Covers every Grade A, B and C part for 30 days from delivery.</li>
                  <li>If a part fails or does not work as described, we replace it or refund it. Your choice.</li>
                  <li>For Parts items and donor units are covered for being as described. If a fault we did not list shows up, you can return it.</li>
                  <li>Not covered: physical damage after delivery, liquid damage, or parts that were modified.</li>
                </ul>
              </div>
              <div className="rounded-lg border border-gray-200 p-5">
                <h3 className="flex items-center gap-2 font-semibold text-gray-900">
                  <Icon name="refresh" className="text-brand-700" /> How to return a part
                </h3>
                <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-gray-700">
                  <li>Contact us within 30 days of delivery with your order number.</li>
                  <li>We email a return authorization (RMA) and a prepaid label for warranty returns.</li>
                  <li>Ship the part back in anti-static packaging.</li>
                  <li>We test it and send a replacement or refund within 3 business days.</li>
                </ol>
                <p className="mt-3 text-sm text-gray-700">
                  Changed your mind? Unused parts can be returned within 30 days, minus return shipping.
                </p>
              </div>
            </div>
          </section>

          {/* Shipping */}
          <section id="shipping" tabIndex={-1} className="scroll-mt-4 focus:outline-none" aria-labelledby="shipping-h">
            <h2 id="shipping-h" className="text-2xl font-bold text-gray-900">
              Shipping
            </h2>
            <p className="mt-2 text-gray-700">
              Orders placed by 2pm ET on business days ship the same day. We ship to the 48 contiguous US states.
            </p>
            <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200">
              <table className="w-full min-w-[480px] text-sm">
                <thead className="bg-gray-50 text-left text-gray-600">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 font-medium">Method</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Delivery time</th>
                    <th scope="col" className="px-4 py-2.5 font-medium">Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-800">
                  {SHIPPING_METHODS.map((m) => (
                    <tr key={m.id}>
                      <th scope="row" className="px-4 py-2.5 text-left font-medium text-gray-900">
                        {m.label}
                      </th>
                      <td className="px-4 py-2.5">{m.detail}</td>
                      <td className="px-4 py-2.5">
                        {fmt(m.price)}
                        {m.freeOver && `, free over ${fmt(m.freeOver)}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              <li className="flex gap-2">
                <Icon name="battery" className="h-5 w-5 shrink-0 text-brand-700" /> Lithium batteries ship by ground only, at 30
                to 50% charge, as shipping rules require.
              </li>
              <li className="flex gap-2">
                <Icon name="package" className="h-5 w-5 shrink-0 text-brand-700" /> Parts are packed in anti-static bags. Screens
                ship in rigid boxes.
              </li>
              <li className="flex gap-2">
                <Icon name="truck" className="h-5 w-5 shrink-0 text-brand-700" /> Trade customers can arrange freight or local pickup
                for large lots.
              </li>
            </ul>
          </section>

          {/* FAQ */}
          <section id="faq" tabIndex={-1} className="scroll-mt-4 focus:outline-none" aria-labelledby="faq-h">
            <h2 id="faq-h" className="text-2xl font-bold text-gray-900">
              Frequently asked questions
            </h2>
            <div className="mt-3 border-t border-gray-200">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} question={f.q} defaultOpen={i === 0}>
                  {f.a}
                </AccordionItem>
              ))}
            </div>
          </section>

          <div className="flex flex-col items-start justify-between gap-4 rounded-lg bg-gray-50 p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Still need help?</h2>
              <p className="text-sm text-gray-700">Call (555) 010-7700, Monday to Friday, 8am to 5pm ET.</p>
            </div>
            <Link to="/forms/sourcing-request" className={btn.primary}>
              Ask about a part
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
