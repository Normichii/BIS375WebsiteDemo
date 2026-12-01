import { Link } from 'react-router-dom';
import { btn, usePageTitle } from '../components/ui';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="font-mono text-sm font-semibold text-brand-700">404</p>
      <h1 className="mt-2 text-3xl font-bold text-gray-900">We couldn’t find that page.</h1>
      <p className="mt-2 text-gray-600">It may have sold out or moved. Try searching by model or part number above.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link to="/" className={btn.primary}>
          Go home
        </Link>
        <Link to="/shop-by-model" className={btn.secondary}>
          Shop by Model
        </Link>
      </div>
    </div>
  );
}
