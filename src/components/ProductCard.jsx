import { Link } from 'react-router-dom';
import { modelsById } from '../data/mockData';
import { useStore } from '../store/StoreContext';
import { fmt } from '../utils/pricing';
import Icon from './Icon';
import { GradeBadge, ProductImage } from './ui';

export function stockLabel(stock) {
  if (stock <= 0) return { text: 'Out of stock', cls: 'text-red-700' };
  if (stock <= 5) return { text: `Only ${stock} left`, cls: 'text-amber-800' };
  return { text: `${stock} in stock`, cls: 'text-green-800' };
}

export function compatSummary(product) {
  const names = product.compatible.map((id) => modelsById[id]?.name).filter(Boolean);
  if (names.length <= 2) return names.join(', ');
  return `${names.slice(0, 2).join(', ')} +${names.length - 2} more`;
}

export default function ProductCard({ product }) {
  const { addToCart } = useStore();
  const stock = stockLabel(product.stock);
  const bestTier = product.volumeTiers?.[product.volumeTiers.length - 1];

  return (
    <article className="group relative flex flex-col rounded-lg border border-gray-200 bg-white p-3 shadow-sm transition hover:border-brand-300 hover:shadow-md">
      <ProductImage product={product} className="aspect-[4/3]" />
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <GradeBadge grade={product.grade} />
        {product.newThisWeek && (
          <span className="rounded-full bg-brand-700 px-2 py-0.5 text-xs font-semibold text-white">New this week</span>
        )}
      </div>
      <h3 className="mt-2 text-sm font-semibold leading-snug text-gray-900">
        <Link to={`/product/${product.id}`} className="after:absolute after:inset-0 after:content-[''] hover:text-brand-700">
          {product.name}
        </Link>
      </h3>
      <p className="mt-0.5 font-mono text-xs text-gray-600">{product.sku}</p>
      <p className="mt-1 text-xs text-gray-600">
        <span className="font-medium text-gray-700">Fits:</span> {compatSummary(product)}
      </p>
      <div className="mt-auto pt-3">
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-lg font-bold text-gray-900">{fmt(product.price)}</p>
            {bestTier && (
              <p className="text-xs text-gray-600">
                {bestTier.min}+ units: {bestTier.pct}% off
              </p>
            )}
          </div>
          <p className={`text-xs font-semibold ${stock.cls}`}>{stock.text}</p>
        </div>
        <button
          type="button"
          onClick={() => addToCart(product.id, 1)}
          disabled={product.stock <= 0}
          className="relative z-10 mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-brand-700 px-3 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-700 hover:text-white disabled:border-gray-300 disabled:text-gray-500"
          aria-label={`Add ${product.name} to cart`}
        >
          <Icon name="cart" className="h-4 w-4" />
          Add to cart
        </button>
      </div>
    </article>
  );
}
