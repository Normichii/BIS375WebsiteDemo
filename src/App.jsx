import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Icon from './components/Icon';
import { useStore } from './store/StoreContext';
import Home from './pages/Home';
import ShopByModel from './pages/ShopByModel';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';
import DonorUnits from './pages/DonorUnits';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import Account from './pages/Account';
import { TradeAccountForm, SourcingRequestForm, SellToUsForm } from './pages/Forms';
import HelpCenter from './pages/HelpCenter';
import About from './pages/About';
import { Privacy, Terms, Accessibility } from './pages/Legal';
import SearchResults from './pages/SearchResults';
import NotFound from './pages/NotFound';
import ImageCredits from './pages/ImageCredits';

function Toast() {
  const { toast, dismissToast } = useStore();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4">
      {toast && (
        <div
          key={toast.key}
          className="pointer-events-auto flex max-w-md items-start gap-3 rounded-lg bg-gray-900 px-4 py-3 text-sm text-white shadow-lg"
        >
          <Icon name="checkCircle" className="mt-0.5 h-5 w-5 shrink-0 text-brand-200" />
          <p className="flex-1">{toast.message}</p>
          <button type="button" onClick={dismissToast} className="rounded p-0.5 text-gray-300 hover:text-white" aria-label="Dismiss message">
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const first = useRef(true);

  // On page change: scroll to top and move focus to the main region (helps screen reader users)
  useEffect(() => {
    window.scrollTo(0, 0);
    if (first.current) {
      first.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          mainRef.current?.focus();
        }}
        className="sr-only z-50 rounded-md bg-brand-700 px-4 py-2 font-semibold text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 focus:outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop-by-model" element={<ShopByModel />} />
          <Route path="/shop-by-model/:modelId" element={<ShopByModel />} />
          <Route path="/parts" element={<ProductListing />} />
          <Route path="/parts/:category" element={<ProductListing />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/donor-units" element={<DonorUnits />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/account" element={<Account />} />
          <Route path="/forms/trade-account" element={<TradeAccountForm />} />
          <Route path="/forms/sourcing-request" element={<SourcingRequestForm />} />
          <Route path="/forms/sell-to-us" element={<SellToUsForm />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/accessibility" element={<Accessibility />} />
          <Route path="/image-credits" element={<ImageCredits />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toast />
    </div>
  );
}
