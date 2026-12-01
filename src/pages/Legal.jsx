import { Link } from 'react-router-dom';
import { Breadcrumbs, DemoNote, usePageTitle } from '../components/ui';

function LegalPage({ title, updated = 'December 1, 2026', children }) {
  usePageTitle(title);
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: title }]} />
      <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
      <p className="mt-1 text-sm text-gray-600">Last updated {updated}</p>
      <div className="mt-4">
        <DemoNote>Placeholder text for a class project. This is not a real legal document.</DemoNote>
      </div>
      <div className="mt-6 space-y-6 text-gray-700 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-gray-900 [&_li]:mt-1 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </div>
  );
}

const A = ({ to, children }) => (
  <Link to={to} className="font-medium text-brand-700 underline">
    {children}
  </Link>
);

export function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <section>
        <h2>What this demo collects</h2>
        <p className="mt-2">
          Nothing. This site has no backend, no database, no tracking cookies and no analytics. Forms do not send data
          anywhere, and your cart is cleared when you refresh the page.
        </p>
      </section>
      <section>
        <h2>What a real store would collect</h2>
        <ul className="mt-2">
          <li>Business contact details to set up trade accounts and ship orders.</li>
          <li>Order history to provide invoices, warranty support and wipe certificates.</li>
          <li>Payment details, handled only by payment processors (such as Stripe or PayPal) and never stored by us.</li>
        </ul>
      </section>
      <section>
        <h2>Data on devices we buy</h2>
        <p className="mt-2">
          Every storage device we receive is wiped to NIST SP 800-88 before resale or recycling. We never access, copy or keep
          data from customer equipment.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p className="mt-2">Privacy questions would go to privacy@re-source-tech.example.</p>
      </section>
    </LegalPage>
  );
}

export function Terms() {
  return (
    <LegalPage title="Terms of Sale">
      <section>
        <h2>1. Orders</h2>
        <p className="mt-2">
          All orders depend on stock being available. Prices are in US dollars. Volume pricing and trade discounts are applied
          automatically at checkout.
        </p>
      </section>
      <section>
        <h2>2. Grades and descriptions</h2>
        <p className="mt-2">
          Parts are sold as graded (A, B, C or For Parts) and as described in their test results. See the{' '}
          <A to="/help?section=grading">grading guide</A>.
        </p>
      </section>
      <section>
        <h2>3. Warranty</h2>
        <p className="mt-2">
          All parts carry a 30-day warranty from delivery. For Parts items and donor units are only covered for matching their
          listed condition. See <A to="/help?section=warranty">warranty and returns</A>.
        </p>
      </section>
      <section>
        <h2>4. Payment terms</h2>
        <p className="mt-2">Net 30 invoicing is available to approved trade accounts. Overdue balances may pause new orders.</p>
      </section>
      <section>
        <h2>5. Shipping and risk</h2>
        <p className="mt-2">Risk of loss passes to the buyer on delivery. Lithium batteries ship by ground only.</p>
      </section>
    </LegalPage>
  );
}

export function Accessibility() {
  return (
    <LegalPage title="Accessibility Statement">
      <section>
        <h2>Our goal</h2>
        <p className="mt-2">
          We aim to meet WCAG 2.1 Level AA so everyone can find and buy parts, including people who use screen readers,
          keyboard navigation or screen magnification.
        </p>
      </section>
      <section>
        <h2>What this site does</h2>
        <ul className="mt-2">
          <li>A “Skip to main content” link and a visible focus outline on every control.</li>
          <li>Every button and form field works with a keyboard.</li>
          <li>Text and badge colors chosen for good contrast. Grades are written out, not shown by color alone.</li>
          <li>Labels on every form field, and text descriptions on placeholder images.</li>
          <li>Layouts that work on phones, tablets and desktops, and respect reduced-motion settings.</li>
        </ul>
      </section>
      <section>
        <h2>Known limits</h2>
        <p className="mt-2">This is a class project demo and has not been formally audited.</p>
      </section>
      <section>
        <h2>Feedback</h2>
        <p className="mt-2">
          If something is hard to use, a real store would ask you to contact accessibility@re-source-tech.example or call (555)
          010-7700.
        </p>
      </section>
    </LegalPage>
  );
}
