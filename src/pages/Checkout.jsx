import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import { Breadcrumbs, DemoNote, Field, btn, inputCls, usePageTitle } from '../components/ui';
import { account, productsById } from '../data/mockData';
import { useStore } from '../store/StoreContext';
import { SHIPPING_METHODS, cartTotals, fmt, shippingCost } from '../utils/pricing';
import { OrderSummaryRows } from './Cart';

const PAYMENT_OPTIONS = [
  { id: 'card', label: 'Card (Stripe)', hint: 'Visa, Mastercard, Amex, Discover' },
  { id: 'paypal', label: 'PayPal', hint: 'Pay with your PayPal balance or linked bank' },
  { id: 'applepay', label: 'Apple Pay', hint: 'Pay with Face ID or Touch ID' },
  { id: 'googlepay', label: 'Google Pay', hint: 'Pay with a saved Google Pay card' },
  { id: 'invoice', label: 'Invoice, Net 30 (trade accounts)', hint: `Approved for ${account.business}` },
];

function PaymentDetails({ method, poNumber, setPoNumber }) {
  if (method === 'card') {
    return (
      <div className="space-y-3">
        <div aria-disabled="true" className="rounded-md border border-dashed border-gray-300 bg-gray-50 p-4">
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-800">
            <Icon name="lock" className="h-4 w-4 text-brand-700" />
            Card details handled by Stripe
          </p>
          <div className="space-y-2" aria-hidden="true">
            <div className="h-10 rounded border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-500">Card number</div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-10 rounded border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-500">MM / YY</div>
              <div className="h-10 rounded border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-500">CVC</div>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-600">
            In a live store, a secure Stripe form would appear here. Card numbers never touch our servers.
          </p>
        </div>
        <DemoNote>This is a placeholder. Do not enter real card details. Nothing is collected or charged.</DemoNote>
      </div>
    );
  }
  if (method === 'invoice') {
    return (
      <div className="space-y-3">
        <div className="rounded-md bg-brand-50 p-4 text-sm text-brand-900">
          <p className="font-semibold">Trade account {account.accountNo} is approved for Net 30.</p>
          <p className="mt-1">
            Credit limit {fmt(account.creditLimit)}. Your invoice will be emailed to {account.email} when the order ships.
          </p>
        </div>
        <Field label="PO number (optional)" hint="Schools and districts: we will print this on the invoice.">
          {(id) => (
            <input id={id} value={poNumber} onChange={(e) => setPoNumber(e.target.value)} className={inputCls} placeholder="e.g. PO-2026-0419" />
          )}
        </Field>
      </div>
    );
  }
  const name = PAYMENT_OPTIONS.find((p) => p.id === method).label;
  return (
    <div className="rounded-md border border-dashed border-gray-300 bg-gray-50 p-4 text-sm text-gray-700">
      <p className="font-semibold text-gray-800">You would finish paying with {name}.</p>
      <p className="mt-1">In a live store, a {name} window would open after you place the order. In this demo, nothing opens.</p>
    </div>
  );
}

export default function Checkout() {
  usePageTitle('Checkout');
  const navigate = useNavigate();
  const { cart, placeOrder } = useStore();
  const [shipMethod, setShipMethod] = useState('ground');
  const [payment, setPayment] = useState('card');
  const [poNumber, setPoNumber] = useState('');
  const [shipTo, setShipTo] = useState({
    business: account.business,
    name: account.contact,
    email: account.email,
    phone: account.phone,
    line1: account.address.line1,
    line2: '',
    city: account.address.city,
    state: account.address.state,
    zip: account.address.zip,
  });

  const totals = useMemo(() => cartTotals(cart, productsById, account.discountPct, shipMethod), [cart, shipMethod]);
  const set = (k) => (e) => setShipTo((s) => ({ ...s, [k]: e.target.value }));

  if (!cart.length) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Your cart is empty</h1>
        <p className="mt-2 text-gray-600">Add some parts before checking out.</p>
        <Link to="/parts" className={`${btn.primary} mt-6`}>
          Browse parts
        </Link>
      </div>
    );
  }

  const submit = (e) => {
    e.preventDefault();
    placeOrder({
      shippingMethod: shipMethod,
      payment: PAYMENT_OPTIONS.find((p) => p.id === payment).label,
      shipTo,
      poNumber,
    });
    navigate('/order-confirmation');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
      <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
      <div className="mt-3">
        <DemoNote>Mock checkout for a class project. No payment is taken and no order is placed.</DemoNote>
      </div>

      <form onSubmit={submit} className="mt-6 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          {/* Shipping address */}
          <fieldset className="rounded-lg border border-gray-200 p-5">
            <legend className="px-1 text-lg font-semibold text-gray-900">1. Shipping address</legend>
            <p className="mb-4 text-sm text-gray-600">Filled in from your trade account. You can change it for this order.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Business name" required className="sm:col-span-2">
                {(id) => <input id={id} required value={shipTo.business} onChange={set('business')} autoComplete="organization" className={inputCls} />}
              </Field>
              <Field label="Contact name" required>
                {(id) => <input id={id} required value={shipTo.name} onChange={set('name')} autoComplete="name" className={inputCls} />}
              </Field>
              <Field label="Phone" required>
                {(id) => <input id={id} type="tel" required value={shipTo.phone} onChange={set('phone')} autoComplete="tel" className={inputCls} />}
              </Field>
              <Field label="Email for order updates" required className="sm:col-span-2">
                {(id) => <input id={id} type="email" required value={shipTo.email} onChange={set('email')} autoComplete="email" className={inputCls} />}
              </Field>
              <Field label="Street address" required className="sm:col-span-2">
                {(id) => <input id={id} required value={shipTo.line1} onChange={set('line1')} autoComplete="address-line1" className={inputCls} />}
              </Field>
              <Field label="Suite, dock or attention line (optional)" className="sm:col-span-2">
                {(id) => <input id={id} value={shipTo.line2} onChange={set('line2')} autoComplete="address-line2" className={inputCls} />}
              </Field>
              <Field label="City" required>
                {(id) => <input id={id} required value={shipTo.city} onChange={set('city')} autoComplete="address-level2" className={inputCls} />}
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="State" required>
                  {(id) => <input id={id} required maxLength={2} value={shipTo.state} onChange={set('state')} autoComplete="address-level1" className={inputCls} />}
                </Field>
                <Field label="ZIP" required>
                  {(id) => (
                    <input id={id} required inputMode="numeric" pattern="[0-9]{5}" value={shipTo.zip} onChange={set('zip')} autoComplete="postal-code" className={inputCls} />
                  )}
                </Field>
              </div>
            </div>
          </fieldset>

          {/* Shipping method */}
          <fieldset className="rounded-lg border border-gray-200 p-5">
            <legend className="px-1 text-lg font-semibold text-gray-900">2. Shipping method</legend>
            <div className="mt-2 space-y-2">
              {SHIPPING_METHODS.map((m) => {
                const cost = shippingCost(m.id, totals.subtotal);
                return (
                  <label
                    key={m.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-md border-2 p-3 ${
                      shipMethod === m.id ? 'border-brand-700 bg-brand-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="ship"
                      value={m.id}
                      checked={shipMethod === m.id}
                      onChange={() => setShipMethod(m.id)}
                      className="h-4 w-4 accent-brand-700"
                    />
                    <span className="flex-1">
                      <span className="block font-medium text-gray-900">{m.label}</span>
                      <span className="block text-sm text-gray-600">{m.detail}</span>
                    </span>
                    <span className="font-semibold text-gray-900">{cost === 0 ? 'FREE' : fmt(cost)}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Payment */}
          <fieldset className="rounded-lg border border-gray-200 p-5">
            <legend className="px-1 text-lg font-semibold text-gray-900">3. Payment</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {PAYMENT_OPTIONS.map((p) => (
                <label
                  key={p.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-md border-2 p-3 ${
                    payment === p.id ? 'border-brand-700 bg-brand-50' : 'border-gray-200 hover:border-gray-300'
                  } ${p.id === 'invoice' ? 'sm:col-span-2' : ''}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={p.id}
                    checked={payment === p.id}
                    onChange={() => setPayment(p.id)}
                    className="mt-1 h-4 w-4 accent-brand-700"
                  />
                  <span>
                    <span className="block font-medium text-gray-900">{p.label}</span>
                    <span className="block text-sm text-gray-600">{p.hint}</span>
                  </span>
                </label>
              ))}
            </div>
            <div className="mt-4">
              <PaymentDetails method={payment} poNumber={poNumber} setPoNumber={setPoNumber} />
            </div>
          </fieldset>
        </div>

        <aside aria-labelledby="co-summary" className="h-fit rounded-lg border border-gray-200 bg-gray-50 p-5 lg:sticky lg:top-4">
          <h2 id="co-summary" className="mb-4 text-lg font-semibold text-gray-900">
            Order summary
          </h2>
          <ul className="mb-4 space-y-2 border-b border-gray-200 pb-4 text-sm">
            {totals.lines.map((l) => (
              <li key={l.product.id} className="flex justify-between gap-3">
                <span className="text-gray-700">
                  {l.qty} × {l.product.name}
                </span>
                <span className="shrink-0 text-gray-900">{fmt(l.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <OrderSummaryRows totals={totals} shippingLabel={`Shipping (${SHIPPING_METHODS.find((m) => m.id === shipMethod).label})`} />
          <button type="submit" className={`${btn.primary} mt-5 w-full py-3 text-base`}>
            Place order · {fmt(totals.total)}
          </button>
          <p className="mt-2 text-center text-xs text-gray-600">Demo only. This goes to a sample confirmation page.</p>
        </aside>
      </form>
    </div>
  );
}
