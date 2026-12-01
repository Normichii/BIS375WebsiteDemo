import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import { Logo } from '../components/Header';
import { Breadcrumbs, Modal, StatusBadge, btn, usePageTitle } from '../components/ui';
import { account, tradeTiers, wipeCertificates } from '../data/mockData';
import { useStore } from '../store/StoreContext';
import { SHIPPING_METHODS, formatDate, fmt } from '../utils/pricing';

const TABS = [
  { id: 'orders', label: 'Order history' },
  { id: 'invoices', label: 'Invoices' },
  { id: 'certs', label: 'Data-wipe certificates' },
  { id: 'details', label: 'Account details' },
];

function TierCard() {
  const pct = Math.min(100, Math.round((account.spend12mo / account.nextTier.threshold) * 100));
  return (
    <div className="rounded-lg bg-brand-800 p-5 text-white">
      <p className="text-sm text-brand-100">Trade tier</p>
      <p className="mt-1 flex items-center gap-2 text-2xl font-bold">
        <Icon name="star" className="h-6 w-6 text-gray-200" />
        {account.tier}: {account.discountPct}% off
      </p>
      <p className="mt-1 text-sm text-brand-100">Applied automatically to every order, on top of volume pricing.</p>
      <div className="mt-4">
        <div className="flex justify-between text-sm">
          <span>12-month spend: {fmt(account.spend12mo)}</span>
          <span>
            {account.nextTier.name} at {fmt(account.nextTier.threshold)}
          </span>
        </div>
        <div
          className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-brand-900"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progress to ${account.nextTier.name} tier`}
        >
          <div className="h-full rounded-full bg-brand-200" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-sm text-brand-100">
          Spend {fmt(account.nextTier.threshold - account.spend12mo)} more to reach {account.nextTier.name} ({account.nextTier.pct}% off).
        </p>
      </div>
    </div>
  );
}

function CertificateModal({ cert, onClose }) {
  const { notify } = useStore();
  return (
    <Modal open={!!cert} onClose={onClose} title="Data-wipe certificate" wide>
      {cert && (
        <>
          <div className="rounded-lg border-2 border-gray-300 p-5 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-200 pb-4">
              <Logo />
              <div className="text-right text-sm">
                <p className="font-mono font-semibold text-gray-900">{cert.id}</p>
                <p className="text-gray-600">Issued {formatDate(cert.date)}</p>
              </div>
            </div>
            <h3 className="mt-5 text-center text-xl font-bold uppercase tracking-wide text-gray-900">
              Certificate of Data Sanitization
            </h3>
            <p className="mt-2 text-center text-sm text-gray-700">
              This certifies that the storage devices below, supplied under order {cert.orderId} to {account.business}, were
              sanitized and verified as follows.
            </p>
            <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
              <div>
                <dt className="font-medium text-gray-600">Standard</dt>
                <dd className="text-gray-900">{cert.standard}</dd>
              </div>
              <div>
                <dt className="font-medium text-gray-600">Method</dt>
                <dd className="text-gray-900">{cert.method}</dd>
              </div>
              <div>
                <dt className="font-medium text-gray-600">Performed by</dt>
                <dd className="text-gray-900">{cert.technician}</dd>
              </div>
            </dl>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-300 text-left text-gray-600">
                    <th scope="col" className="py-2 font-medium">
                      Serial number
                    </th>
                    <th scope="col" className="py-2 font-medium">
                      Device
                    </th>
                    <th scope="col" className="py-2 text-right font-medium">
                      Result
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cert.drives.map((d) => (
                    <tr key={d.serial} className="border-b border-gray-100">
                      <td className="py-1.5 font-mono text-gray-900">{d.serial}</td>
                      <td className="py-1.5 text-gray-700">{d.description}</td>
                      <td className="py-1.5 text-right">
                        <StatusBadge status={d.result} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-center text-xs text-gray-500">SAMPLE CERTIFICATE. Demo site for a class project.</p>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <button type="button" onClick={() => notify('Demo only: no PDF is downloaded.')} className={btn.primary}>
              <Icon name="download" className="h-4 w-4" /> Download PDF
            </button>
          </div>
        </>
      )}
    </Modal>
  );
}

export default function Account() {
  usePageTitle('My Trade Account');
  const { orders, reorder, notify } = useStore();
  const navigate = useNavigate();
  const [tab, setTab] = useState('orders');
  const [openOrder, setOpenOrder] = useState(null);
  const [cert, setCert] = useState(null);
  const tabRefs = useRef({});

  const onTabKey = (e, i) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    let next = i;
    if (e.key === 'ArrowRight') next = (i + 1) % TABS.length;
    if (e.key === 'ArrowLeft') next = (i - 1 + TABS.length) % TABS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = TABS.length - 1;
    setTab(TABS[next].id);
    tabRefs.current[TABS[next].id]?.focus();
  };

  const openInvoices = orders.filter((o) => o.invoice.status === 'Open');
  const openBalance = openInvoices.reduce((s, o) => s + o.totals.total, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'My Account' }]} />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-gray-600">Signed in as {account.contact} (sample account)</p>
          <h1 className="text-3xl font-bold text-gray-900">{account.business}</h1>
          <p className="mt-1 text-sm text-gray-600">
            Trade account <span className="font-mono">{account.accountNo}</span> · Member since {account.memberSince}
          </p>
        </div>
        <button type="button" className={btn.secondary} onClick={() => notify('Demo only: sign out is disabled.')}>
          Sign out
        </button>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <TierCard />
        <div className="rounded-lg border border-gray-200 p-5">
          <p className="text-sm text-gray-600">Open invoice balance</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{fmt(openBalance)}</p>
          <p className="text-sm text-gray-600">
            {openInvoices.length} open · {account.netTerms} · Credit limit {fmt(account.creditLimit)}
          </p>
          <button type="button" className={`${btn.ghost} -ml-3 mt-2`} onClick={() => setTab('invoices')}>
            View invoices <Icon name="arrowRight" className="h-4 w-4" />
          </button>
        </div>
        <div className="rounded-lg border border-gray-200 p-5">
          <p className="text-sm text-gray-600">Tier benefits</p>
          <ul className="mt-2 space-y-1.5 text-sm">
            {tradeTiers.map((t) => (
              <li key={t.name} className={`flex justify-between ${t.name === account.tier ? 'font-semibold text-brand-800' : 'text-gray-700'}`}>
                <span>
                  {t.name} {t.name === account.tier && '(you)'}
                </span>
                <span>{t.pct}% off</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-gray-600">Tiers are based on spend in the last 12 months.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 border-b border-gray-200">
        <div role="tablist" aria-label="Account sections" className="-mb-px flex gap-1 overflow-x-auto">
          {TABS.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => (tabRefs.current[t.id] = el)}
              role="tab"
              type="button"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              tabIndex={tab === t.id ? 0 : -1}
              onClick={() => setTab(t.id)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={`whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-semibold ${
                tab === t.id ? 'border-brand-700 text-brand-800' : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0} className="pt-6 focus:outline-none">
        {tab === 'orders' && (
          <ul className="space-y-3">
            {orders.map((o) => {
              const open = openOrder === o.id;
              return (
                <li key={o.id} className="rounded-lg border border-gray-200">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 p-4">
                    <div className="min-w-[8rem]">
                      <p className="font-mono font-semibold text-gray-900">{o.id}</p>
                      <p className="text-sm text-gray-600">{formatDate(o.date)}</p>
                    </div>
                    <StatusBadge status={o.status} />
                    <p className="text-sm text-gray-700">
                      {o.totals.itemCount} items · <span className="font-semibold text-gray-900">{fmt(o.totals.total)}</span>
                    </p>
                    <div className="ml-auto flex flex-wrap gap-2">
                      <button
                        type="button"
                        className={btn.secondary}
                        aria-expanded={open}
                        aria-controls={`order-${o.id}`}
                        onClick={() => setOpenOrder(open ? null : o.id)}
                      >
                        {open ? 'Hide' : 'Details'}
                        <Icon name="chevronDown" className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
                      </button>
                      <button
                        type="button"
                        className={btn.primary}
                        onClick={() => {
                          reorder(o);
                          navigate('/cart');
                        }}
                      >
                        <Icon name="refresh" className="h-4 w-4" /> Reorder
                      </button>
                    </div>
                  </div>
                  {open && (
                    <div id={`order-${o.id}`} className="border-t border-gray-200 bg-gray-50 p-4 text-sm">
                      <ul className="space-y-1">
                        {o.totals.lines.map((l) => (
                          <li key={l.product.id} className="flex justify-between gap-4">
                            <Link to={`/product/${l.product.id}`} className="text-gray-800 hover:text-brand-700 hover:underline">
                              {l.qty} × {l.product.name}
                            </Link>
                            <span className="text-gray-900">{fmt(l.lineTotal)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 border-t border-gray-200 pt-3 text-gray-700">
                        <span>Payment: {o.payment}</span>
                        <span>Shipping: {SHIPPING_METHODS.find((m) => m.id === o.shippingMethod).label}</span>
                        <span>Tracking: {o.tracking || 'Available when shipped'}</span>
                        {o.totals.tradeDiscount > 0 && <span>Trade discount: −{fmt(o.totals.tradeDiscount)}</span>}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {tab === 'invoices' && (
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full min-w-[640px] text-sm">
              <caption className="sr-only">Invoices</caption>
              <thead className="bg-gray-50 text-left text-gray-600">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Invoice</th>
                  <th scope="col" className="px-4 py-3 font-medium">Order</th>
                  <th scope="col" className="px-4 py-3 font-medium">Date</th>
                  <th scope="col" className="px-4 py-3 font-medium">Due</th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">Amount</th>
                  <th scope="col" className="px-4 py-3 font-medium">Status</th>
                  <th scope="col" className="px-4 py-3"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {orders.map((o) => (
                  <tr key={o.invoice.id}>
                    <td className="px-4 py-3 font-mono font-semibold text-gray-900">{o.invoice.id}</td>
                    <td className="px-4 py-3 font-mono text-gray-700">{o.id}</td>
                    <td className="px-4 py-3 text-gray-700">{formatDate(o.date)}</td>
                    <td className="px-4 py-3 text-gray-700">{o.invoice.due ? formatDate(o.invoice.due) : 'On shipment'}</td>
                    <td className="px-4 py-3 text-right font-semibold text-gray-900">{fmt(o.totals.total)}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={o.invoice.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 font-medium text-brand-700 hover:underline"
                        onClick={() => notify(`Demo only: invoice ${o.invoice.id} PDF is not downloaded.`)}
                      >
                        <Icon name="download" className="h-4 w-4" /> PDF
                        <span className="sr-only"> for invoice {o.invoice.id}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'certs' && (
          <>
            <p className="mb-4 max-w-3xl text-sm text-gray-700">
              Every drive we sell is wiped to NIST SP 800-88 Purge using certified erasure software. Keep these certificates
              for your own compliance records or to pass on to your customers.
            </p>
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {wipeCertificates.map((c) => (
                <li key={c.id} className="flex flex-col rounded-lg border border-gray-200 p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                      <Icon name="file" className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="font-mono font-semibold text-gray-900">{c.id}.pdf</p>
                      <p className="text-sm text-gray-600">
                        Order {c.orderId} · {c.drives.length} drives · {formatDate(c.date)}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-gray-700">{c.standard}</p>
                  <div className="mt-4 flex gap-2">
                    <button type="button" className={`${btn.secondary} flex-1`} onClick={() => setCert(c)}>
                      View
                    </button>
                    <button
                      type="button"
                      className={`${btn.primary} flex-1`}
                      onClick={() => notify(`Demo only: ${c.id}.pdf is not downloaded.`)}
                    >
                      <Icon name="download" className="h-4 w-4" /> Download
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}

        {tab === 'details' && (
          <dl className="grid max-w-3xl gap-x-8 gap-y-4 rounded-lg border border-gray-200 p-5 text-sm sm:grid-cols-2">
            {[
              ['Business', account.business],
              ['Primary contact', account.contact],
              ['Email', account.email],
              ['Phone', account.phone],
              ['Ship-to address', `${account.address.line1}, ${account.address.city}, ${account.address.state} ${account.address.zip}`],
              ['Payment terms', `${account.netTerms}, credit limit ${fmt(account.creditLimit)}`],
              ['Resale / tax-exempt certificate', account.resaleCertificate],
              ['Trade tier', `${account.tier} (${account.discountPct}% off)`],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-medium text-gray-600">{k}</dt>
                <dd className="mt-0.5 text-gray-900">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <CertificateModal cert={cert} onClose={() => setCert(null)} />
    </div>
  );
}
