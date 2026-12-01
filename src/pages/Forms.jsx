import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { Breadcrumbs, DemoNote, Field, btn, inputCls, usePageTitle } from '../components/ui';
import { categories, models, tradeTiers } from '../data/mockData';

function FormShell({ title, intro, aside, children, thanks, crumb }) {
  usePageTitle(title);
  const [ref, setRef] = useState(null);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: crumb || title }]} />
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
          <p className="mt-2 text-gray-700">{intro}</p>

          {ref ? (
            <div className="mt-8 rounded-lg border border-brand-200 bg-brand-50 p-8 text-center" role="status">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-700">
                <Icon name="check" className="h-8 w-8" strokeWidth={2.5} />
              </span>
              <h2 className="mt-4 text-2xl font-bold text-gray-900">{thanks.title}</h2>
              <p className="mt-2 text-gray-700">{thanks.body}</p>
              <p className="mt-3 text-sm text-gray-600">
                Reference number <span className="font-mono font-semibold text-gray-900">{ref}</span>
              </p>
              <p className="mt-1 text-xs text-gray-600">Demo only: nothing was sent or saved.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link to="/" className={btn.primary}>
                  Back to home
                </Link>
                <button type="button" className={btn.secondary} onClick={() => setRef(null)}>
                  Send another
                </button>
              </div>
            </div>
          ) : (
            <form
              className="mt-6 space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                setRef(`${thanks.prefix}-${Math.floor(100000 + Math.random() * 900000)}`);
                window.scrollTo(0, 0);
              }}
            >
              {children}
              <DemoNote>Demo form for a class project. Submitting only shows a thank-you message.</DemoNote>
              <button type="submit" className={`${btn.primary} px-6 py-3 text-base`}>
                {thanks.submit}
              </button>
              <p className="text-xs text-gray-600">
                Fields marked <span className="text-red-700">*</span> are required.
              </p>
            </form>
          )}
        </div>
        <aside className="h-fit space-y-4 rounded-lg border border-gray-200 bg-gray-50 p-5 text-sm text-gray-700">{aside}</aside>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <fieldset className="rounded-lg border border-gray-200 p-5">
      <legend className="px-1 text-base font-semibold text-gray-900">{title}</legend>
      <div className="mt-2 grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

const ContactFields = () => (
  <>
    <Field label="Business or school name" required className="sm:col-span-2">
      {(id) => <input id={id} required autoComplete="organization" className={inputCls} />}
    </Field>
    <Field label="Your name" required>
      {(id) => <input id={id} required autoComplete="name" className={inputCls} />}
    </Field>
    <Field label="Email" required>
      {(id) => <input id={id} type="email" required autoComplete="email" className={inputCls} />}
    </Field>
    <Field label="Phone">
      {(id) => <input id={id} type="tel" autoComplete="tel" className={inputCls} />}
    </Field>
  </>
);

function Steps({ items }) {
  return (
    <ol className="space-y-3">
      {items.map((s, i) => (
        <li key={s} className="flex gap-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-700 text-xs font-bold text-white">
            {i + 1}
          </span>
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );
}

// ---------------------------------------------------------------------------
export function TradeAccountForm() {
  return (
    <FormShell
      title="Trade Account Application"
      intro="Trade accounts get an extra 5 to 15% off every order, Net 30 invoicing, tax-exempt purchasing and a dedicated sales rep."
      thanks={{
        prefix: 'TA',
        submit: 'Submit application',
        title: 'Application received. Thank you!',
        body: 'Our trade team would review your application within 2 business days and email you once it is approved.',
      }}
      aside={
        <>
          <h2 className="font-semibold text-gray-900">Trade tiers</h2>
          <ul className="space-y-2">
            {tradeTiers.map((t) => (
              <li key={t.name} className="rounded-md bg-white p-3 ring-1 ring-gray-200">
                <p className="font-semibold text-gray-900">
                  {t.name}: {t.pct}% off
                </p>
                <p className="text-xs text-gray-600">{t.requirement}</p>
              </li>
            ))}
          </ul>
          <p>Who qualifies: refurbishers, repair shops, IT resellers, schools, districts and nonprofits.</p>
        </>
      }
    >
      <Section title="Business details">
        <ContactFields />
        <Field label="Business type" required>
          {(id) => (
            <select id={id} required className={inputCls} defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              <option>Refurbisher / reseller</option>
              <option>Repair shop</option>
              <option>School or district</option>
              <option>Nonprofit</option>
              <option>Corporate IT department</option>
              <option>Other</option>
            </select>
          )}
        </Field>
        <Field label="Website (optional)">
          {(id) => <input id={id} type="url" placeholder="https://" className={inputCls} />}
        </Field>
        <Field label="Estimated monthly parts spend" required>
          {(id) => (
            <select id={id} required className={inputCls} defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              <option>Under $250</option>
              <option>$250 to $1,000</option>
              <option>$1,000 to $5,000</option>
              <option>Over $5,000</option>
            </select>
          )}
        </Field>
        <Field label="Business address" required className="sm:col-span-2">
          {(id) => <input id={id} required autoComplete="street-address" className={inputCls} />}
        </Field>
      </Section>

      <Section title="Billing and tax">
        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-sm font-medium text-gray-800">Payment terms you would like</legend>
          <div className="flex flex-wrap gap-4 text-sm">
            {['Pay by card or PayPal', 'Net 30 invoicing (credit check)'].map((o, i) => (
              <label key={o} className="flex items-center gap-2">
                <input type="radio" name="terms" defaultChecked={i === 0} className="h-4 w-4 accent-brand-700" />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
        <Field label="Resale or tax-exempt certificate (optional)" className="sm:col-span-2" hint="Demo: files are not uploaded.">
          {(id) => (
            <input
              id={id}
              type="file"
              className="block w-full text-sm text-gray-700 file:mr-3 file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-gray-800 hover:file:bg-gray-200"
            />
          )}
        </Field>
        <Field label="Anything else we should know?" className="sm:col-span-2">
          {(id) => <textarea id={id} rows={3} className={inputCls} placeholder="Models you work on, typical order size, etc." />}
        </Field>
        <label className="flex items-start gap-2 text-sm text-gray-800 sm:col-span-2">
          <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-brand-700" />
          <span>
            I agree to the{' '}
            <Link to="/terms" className="font-medium text-brand-700 underline">
              Terms of Sale
            </Link>
            . <span className="text-red-700">*</span>
          </span>
        </label>
      </Section>
    </FormShell>
  );
}

// ---------------------------------------------------------------------------
export function SourcingRequestForm() {
  return (
    <FormShell
      title="Can’t find a part? We’ll find it."
      crumb="Part Sourcing Request"
      intro="Tell us the laptop model and the part you need. We check incoming donor units every day and will email you when we have a match."
      thanks={{
        prefix: 'SR',
        submit: 'Send sourcing request',
        title: 'Request received. We are on the hunt!',
        body: 'We would check current and incoming stock and reply within 1 business day with availability and a price.',
      }}
      aside={
        <>
          <h2 className="font-semibold text-gray-900">How sourcing works</h2>
          <Steps
            items={[
              'You tell us the model, part and how many you need.',
              'We check our shelves and the donor units arriving this week.',
              'We test and grade the part, then send you a quote.',
              'You approve it, and it ships like any other order.',
            ]}
          />
          <p>No charge to ask, and no obligation to buy.</p>
        </>
      }
    >
      <Section title="What do you need?">
        <Field label="Laptop brand and model" required hint="Or type a model we don't list.">
          {(id) => (
            <>
              <input id={id} required list="model-list" className={inputCls} placeholder="e.g. ThinkPad T480" />
              <datalist id="model-list">
                {models.map((m) => (
                  <option key={m.id} value={`${m.brand} ${m.name}`} />
                ))}
              </datalist>
            </>
          )}
        </Field>
        <Field label="Part type" required>
          {(id) => (
            <select id={id} required className={inputCls} defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              {categories
                .filter((c) => c.id !== 'donor')
                .map((c) => (
                  <option key={c.id}>{c.name}</option>
                ))}
              <option>Hinges / bezels / covers</option>
              <option>Fans / heatsinks</option>
              <option>Cables / connectors</option>
              <option>Chargers</option>
              <option>Other</option>
            </select>
          )}
        </Field>
        <Field label="OEM part number (if known)">
          {(id) => <input id={id} className={`${inputCls} font-mono`} placeholder="From the label on the old part" />}
        </Field>
        <Field label="Quantity" required>
          {(id) => <input id={id} type="number" min="1" required defaultValue={1} className={inputCls} />}
        </Field>
        <Field label="Lowest grade you will accept">
          {(id) => (
            <select id={id} className={inputCls} defaultValue="B">
              <option value="A">Grade A only</option>
              <option value="B">Grade B or better</option>
              <option value="C">Grade C or better</option>
              <option value="FP">For Parts is OK</option>
            </select>
          )}
        </Field>
        <Field label="Needed by">
          {(id) => <input id={id} type="date" className={inputCls} />}
        </Field>
        <Field label="Details" className="sm:col-span-2">
          {(id) => <textarea id={id} rows={3} className={inputCls} placeholder="Touch or non-touch, keyboard layout, CPU, anything else that matters." />}
        </Field>
      </Section>
      <Section title="Your contact details">
        <ContactFields />
      </Section>
    </FormShell>
  );
}

// ---------------------------------------------------------------------------
export function SellToUsForm() {
  return (
    <FormShell
      title="Sell to Us"
      intro="Retiring a fleet of business laptops? We buy off-lease and end-of-life equipment from businesses, schools and government offices. We wipe every drive, certify it, and send anything we can’t reuse to a certified e-waste recycler."
      thanks={{
        prefix: 'BB',
        submit: 'Request a buyback quote',
        title: 'Thanks! Your buyback request is in.',
        body: 'Our team would send a quote within 2 business days and set up a pickup date that works for you.',
      }}
      aside={
        <>
          <h2 className="font-semibold text-gray-900">What happens next</h2>
          <Steps
            items={[
              'We send a per-unit quote based on model and condition.',
              'Free pickup for 25+ units (or a prepaid shipping label).',
              'Every drive is wiped to NIST SP 800-88 and you get a certificate.',
              'We pay by check or ACH within 15 days of pickup.',
            ]}
          />
          <p className="flex items-start gap-2 rounded-md bg-white p-3 ring-1 ring-gray-200">
            <Icon name="recycle" className="h-5 w-5 shrink-0 text-brand-700" />
            Nothing goes to landfill. Parts we can’t resell are recycled by a certified partner.
          </p>
        </>
      }
    >
      <Section title="Your organization">
        <ContactFields />
        <Field label="Pickup ZIP code" required>
          {(id) => <input id={id} required inputMode="numeric" pattern="[0-9]{5}" className={inputCls} />}
        </Field>
      </Section>
      <Section title="Your equipment">
        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-sm font-medium text-gray-800">What are you selling?</legend>
          <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
            {['Laptops', 'Desktops', 'Loose RAM', 'Loose drives', 'Docks & chargers', 'Monitors'].map((o) => (
              <label key={o} className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 accent-brand-700" />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
        <Field label="About how many units?" required>
          {(id) => (
            <select id={id} required className={inputCls} defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              <option>1 to 24</option>
              <option>25 to 99</option>
              <option>100 to 499</option>
              <option>500+</option>
            </select>
          )}
        </Field>
        <Field label="Overall condition">
          {(id) => (
            <select id={id} className={inputCls} defaultValue="Mixed">
              <option>Mostly working</option>
              <option>Mixed</option>
              <option>Mostly not working</option>
            </select>
          )}
        </Field>
        <Field label="Brands and models" className="sm:col-span-2">
          {(id) => <textarea id={id} rows={3} className={inputCls} placeholder="e.g. 60 x Dell Latitude 5490, 20 x HP EliteBook 840 G5" />}
        </Field>
        <label className="flex items-start gap-2 text-sm text-gray-800 sm:col-span-2">
          <input type="checkbox" className="mt-0.5 h-4 w-4 accent-brand-700" />
          We need on-site drive destruction (shredding) instead of software wiping.
        </label>
      </Section>
    </FormShell>
  );
}
