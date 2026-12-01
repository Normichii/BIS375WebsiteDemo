import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { btn, usePageTitle } from '../components/ui';
import { useStore } from '../store/StoreContext';
import { SHIPPING_METHODS, addBusinessDays, formatDate, fmt } from '../utils/pricing';
import { OrderSummaryRows } from './Cart';

export default function OrderConfirmation() {
  usePageTitle('Order confirmed');
  const { lastOrder: order } = useStore();

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">No recent order</h1>
        <p className="mt-2 text-gray-600">Place a demo order from your cart to see the confirmation page.</p>
        <Link to="/parts" className={`${btn.primary} mt-6`}>
          Browse parts
        </Link>
      </div>
    );
  }

  const method = SHIPPING_METHODS.find((m) => m.id === order.shippingMethod);
  const shipDate = addBusinessDays(new Date(), 1);
  const eta = addBusinessDays(shipDate, method.days);
  const hasWipedItems = order.totals.lines.some((l) => ['storage', 'donor'].includes(l.product.category));

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-700">
          <Icon name="check" className="h-9 w-9" strokeWidth={2.5} />
        </span>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">Thanks! Your order is confirmed.</h1>
        <p className="mt-2 text-gray-700">
          Order number <span className="font-mono text-lg font-bold text-gray-900">{order.id}</span>
        </p>
        <p className="mt-1 text-sm text-gray-600">
          A confirmation would be emailed to {order.shipTo.email}. (Demo only: no email is sent and nothing was charged.)
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-gray-200 p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <Icon name="truck" className="h-5 w-5 text-brand-700" /> Estimated delivery
          </p>
          <p className="mt-1 text-lg font-bold text-gray-900">{formatDate(eta)}</p>
          <p className="text-sm text-gray-600">
            {method.label} · ships {formatDate(shipDate)}
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <Icon name="building" className="h-5 w-5 text-brand-700" /> Shipping to
          </p>
          <address className="mt-1 text-sm not-italic text-gray-700">
            {order.shipTo.business}
            <br />
            Attn: {order.shipTo.name}
            <br />
            {order.shipTo.line1}
            {order.shipTo.line2 && (
              <>
                <br />
                {order.shipTo.line2}
              </>
            )}
            <br />
            {order.shipTo.city}, {order.shipTo.state} {order.shipTo.zip}
          </address>
        </div>
        <div className="rounded-lg border border-gray-200 p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <Icon name="file" className="h-5 w-5 text-brand-700" /> Payment
          </p>
          <p className="mt-1 text-sm text-gray-700">{order.payment}</p>
          {order.poNumber && <p className="text-sm text-gray-700">PO: {order.poNumber}</p>}
          <p className="text-sm text-gray-600">Invoice {order.invoice.id}</p>
        </div>
      </div>

      <section className="mt-6 rounded-lg border border-gray-200 p-5" aria-labelledby="oc-summary">
        <h2 id="oc-summary" className="text-lg font-semibold text-gray-900">
          Order summary
        </h2>
        <table className="mt-3 w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left text-gray-600">
              <th scope="col" className="py-2 font-medium">
                Item
              </th>
              <th scope="col" className="py-2 text-right font-medium">
                Qty
              </th>
              <th scope="col" className="hidden py-2 text-right font-medium sm:table-cell">
                Each
              </th>
              <th scope="col" className="py-2 text-right font-medium">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {order.totals.lines.map((l) => (
              <tr key={l.product.id} className="border-b border-gray-100">
                <td className="py-2 pr-2 text-gray-900">
                  {l.product.name}
                  <span className="block font-mono text-xs text-gray-600">{l.product.sku}</span>
                </td>
                <td className="py-2 text-right">{l.qty}</td>
                <td className="hidden py-2 text-right sm:table-cell">{fmt(l.unit)}</td>
                <td className="py-2 text-right font-medium text-gray-900">{fmt(l.lineTotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="ml-auto mt-4 max-w-sm">
          <OrderSummaryRows totals={order.totals} shippingLabel={`Shipping (${method.label})`} />
        </div>
      </section>

      {hasWipedItems && (
        <p className="mt-4 flex items-start gap-2 rounded-md bg-brand-50 p-3 text-sm text-brand-900">
          <Icon name="lock" className="mt-0.5 h-4 w-4 shrink-0" />
          This order includes storage or donor units. A data-wipe certificate with each serial number will appear in your
          account when the order ships.
        </p>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/account" className={btn.primary}>
          View in My Account
        </Link>
        <Link to="/shop-by-model" className={btn.secondary}>
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
