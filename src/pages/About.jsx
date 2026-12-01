import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { Breadcrumbs, usePageTitle } from '../components/ui';
import { sampleStats } from '../data/mockData';

const testingSteps = [
  { icon: 'package', title: 'Intake', text: 'Off-lease laptops arrive from businesses and schools. Each one gets a tracking label.' },
  { icon: 'lock', title: 'Data wipe', text: 'Drives are pulled first and wiped to NIST SP 800-88 Purge using certified erasure software.' },
  { icon: 'wrench', title: 'Teardown', text: 'Working parts are removed by trained bench techs using anti-static workstations.' },
  { icon: 'clipboard', title: 'Test', text: 'Each part goes through a test made for its type. Results are logged to its part number.' },
  { icon: 'star', title: 'Grade', text: 'Parts are graded A, B, C or For Parts, photographed and listed with their test results.' },
  { icon: 'recycle', title: 'Recycle the rest', text: 'Anything we cannot sell goes to our certified e-waste recycling partner.' },
];

const wipeSteps = [
  'Every drive is logged by serial number the moment it is removed.',
  'Certified erasure software runs a NIST SP 800-88 Purge (crypto-erase or overwrite, depending on drive type).',
  'The software reads the drive back to confirm no old data is left.',
  'Drives that fail the wipe are physically shredded. They are never sold.',
  'A certificate listing each serial number goes into the buyer’s account.',
];

export default function About() {
  usePageTitle('About & Sustainability');
  return (
    <div>
      <section className="border-b border-gray-200 bg-brand-50">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About & Sustainability' }]} />
          <h1 className="max-w-3xl text-3xl font-bold text-gray-900 sm:text-4xl">
            Good computer parts shouldn’t end up in a landfill.
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-gray-700">
            Re-Source Tech started with a simple problem. Companies retire thousands of business laptops every year, and many of
            them have a broken screen or a dead board but plenty of good parts. Meanwhile, refurbishers, repair shops and schools
            struggle to find reliable used parts with honest descriptions.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12">
        {/* Story */}
        <section className="grid gap-8 lg:grid-cols-2" aria-labelledby="story-h">
          <div>
            <h2 id="story-h" className="text-2xl font-bold text-gray-900">
              Our story
            </h2>
            <div className="mt-3 space-y-3 text-gray-700">
              <p>
                We buy retired business laptops in bulk, take them apart, and test every part on its own. Then we sell those parts,
                with posted test results, a clear grade and a 30-day warranty, to the people who keep computers running.
              </p>
              <p>
                We focus on the business laptops that schools and companies actually buy: Dell Latitude, Lenovo ThinkPad and HP
                EliteBook. They are built to be repaired, and they share parts across many models. That is what makes our Shop
                by Model tool work.
              </p>
              <p>
                Every part we resell is one less new part that has to be made, and one less piece of e-waste.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4" role="list" aria-label="Sample impact statistics">
            {sampleStats.map((s) => (
              <div role="listitem" key={s.label} className="rounded-lg border border-gray-200 p-5">
                <p className="text-3xl font-bold text-brand-700">{s.value}</p>
                <p className="mt-1 text-sm text-gray-700">{s.label}</p>
              </div>
            ))}
            <p className="col-span-2 text-xs text-gray-600">
              <strong>Sample data</strong> for a class project. These are not real figures.
            </p>
          </div>
        </section>

        {/* Testing process */}
        <section aria-labelledby="process-h">
          <h2 id="process-h" className="text-2xl font-bold text-gray-900">
            How testing works
          </h2>
          <p className="mt-2 max-w-3xl text-gray-700">From retired laptop to graded part, in six steps.</p>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {testingSteps.map((s, i) => (
              <li key={s.title} className="rounded-lg border border-gray-200 p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-white">
                    <Icon name={s.icon} />
                  </span>
                  <h3 className="font-semibold text-gray-900">
                    <span className="text-gray-500">{i + 1}.</span> {s.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-gray-700">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Data wipe */}
        <section className="grid gap-8 rounded-xl bg-gray-900 p-6 text-gray-200 sm:p-10 lg:grid-cols-2" aria-labelledby="wipe-h">
          <div>
            <Icon name="lock" className="h-10 w-10 text-brand-200" />
            <h2 id="wipe-h" className="mt-3 text-2xl font-bold text-white">
              How data wiping works
            </h2>
            <p className="mt-3">
              Used drives can hold sensitive data. That is why many organizations are nervous about reusing them. We take that
              risk off the table. Every drive is wiped with certified software, checked, and documented before it leaves our
              building.
            </p>
            <Link to="/account" className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-200 hover:text-white hover:underline">
              See a sample wipe certificate <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
          <ol className="space-y-3">
            {wipeSteps.map((s, i) => (
              <li key={s} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Recycling partner */}
        <section className="grid gap-6 rounded-xl border border-gray-200 p-6 sm:p-8 md:grid-cols-[auto_1fr]" aria-labelledby="partner-h">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-700">
            <Icon name="recycle" className="h-9 w-9" />
          </span>
          <div>
            <h2 id="partner-h" className="text-2xl font-bold text-gray-900">
              Certified e-waste recycling partner
            </h2>
            <p className="mt-2 text-gray-700">
              Parts that fail testing, cracked plastics and damaged batteries go to <strong>GreenLoop Recovery</strong> (a sample
              partner name), an R2v3- and e-Stewards-certified recycler. They recover metals and safely process batteries, and
              they send us a recycling report for every pickup. Nothing from our building goes to landfill or is exported as
              e-waste.
            </p>
          </div>
        </section>

        <section className="flex flex-col items-start justify-between gap-4 rounded-xl bg-brand-800 p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-bold">Retiring old laptops? Let them have a second life.</h2>
            <p className="mt-1 text-brand-100">We buy fleets from businesses, schools and government offices.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/forms/sell-to-us" className="rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-brand-800 hover:bg-brand-50">
              Sell to Us
            </Link>
            <Link to="/shop-by-model" className="rounded-md border border-white/50 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
              Shop parts
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
