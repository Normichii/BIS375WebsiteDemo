import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { account } from '../data/mockData';
import { useStore } from '../store/StoreContext';
import Icon from './Icon';

export function Logo({ light = false }) {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="7" className="fill-brand-700" />
        <rect x="9" y="9" width="14" height="14" rx="2" fill="none" stroke="white" strokeWidth="2" />
        <path d="M13 5v4M19 5v4M13 23v4M19 23v4M5 13h4M5 19h4M23 13h4M23 19h4" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path d="M13 19c0-3.5 2.5-6 6-6-.2 3.6-2.6 6-6 6z" fill="white" />
      </svg>
      <span className={`text-lg font-bold leading-none tracking-tight ${light ? 'text-white' : 'text-gray-900'}`}>
        Re-Source <span className={light ? 'text-brand-200' : 'text-brand-700'}>Tech</span>
      </span>
    </span>
  );
}

export function SearchBar({ size = 'md', id = 'site-search' }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const location = useLocation();
  const [q, setQ] = useState('');

  useEffect(() => {
    if (location.pathname === '/search') setQ(params.get('q') || '');
  }, [location.pathname, params]);

  const submit = (e) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  const big = size === 'lg';
  return (
    <form role="search" onSubmit={submit} className="flex w-full">
      <label htmlFor={id} className="sr-only">
        Search by model or part number
      </label>
      <div className="relative flex-1">
        <Icon
          name="search"
          className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 ${big ? 'h-6 w-6' : 'h-5 w-5'}`}
        />
        <input
          id={id}
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by model or part number"
          autoComplete="off"
          className={`w-full rounded-l-md border border-r-0 border-gray-300 bg-white text-gray-900 placeholder:text-gray-500 focus:border-brand-600 ${
            big ? 'py-4 pl-12 pr-4 text-lg' : 'py-2.5 pl-10 pr-3 text-base'
          }`}
        />
      </div>
      <button
        type="submit"
        className={`rounded-r-md bg-brand-700 font-semibold text-white hover:bg-brand-800 ${big ? 'px-6 text-base' : 'px-4 text-sm'}`}
      >
        Search
      </button>
    </form>
  );
}

const navItems = [
  { to: '/shop-by-model', label: 'Shop by Model' },
  { to: '/parts', label: 'All Parts', end: true },
  { to: '/parts/ram', label: 'RAM' },
  { to: '/parts/storage', label: 'SSDs & Drives' },
  { to: '/parts/screens', label: 'Screens' },
  { to: '/parts/batteries', label: 'Batteries' },
  { to: '/parts/keyboards', label: 'Keyboards' },
  { to: '/parts/motherboards', label: 'Motherboards' },
  { to: '/donor-units', label: 'Donor Units' },
  { to: '/help', label: 'Help' },
];

export default function Header() {
  const { totals } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="bg-gray-900 px-4 py-2 text-center text-xs font-medium text-white sm:text-sm" role="note">
        Demo site for a class project. Not a real store.
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 lg:flex-nowrap">
        <Link to="/" className="order-1 rounded-md" aria-label="Re-Source Tech home">
          <Logo />
        </Link>

        <div className="order-3 w-full lg:order-2 lg:mx-4 lg:flex-1">
          <SearchBar />
        </div>

        <div className="order-2 ml-auto flex items-center gap-1 lg:order-3">
          <Link
            to="/account"
            className="flex items-center gap-2 rounded-md px-2 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            <Icon name="user" />
            <span className="hidden text-left leading-tight sm:block">
              <span className="block text-xs text-gray-600">Trade account</span>
              <span className="block font-semibold text-gray-900">{account.tier} tier</span>
            </span>
            <span className="sr-only sm:hidden">My account</span>
          </Link>
          <Link to="/cart" className="relative flex items-center gap-2 rounded-md px-2 py-2 text-sm text-gray-700 hover:bg-gray-100">
            <Icon name="cart" className="h-6 w-6" />
            <span className="hidden font-semibold text-gray-900 sm:inline">Cart</span>
            <span className="sr-only">, {totals.itemCount} items</span>
            {totals.itemCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute -top-1 left-4 min-w-[1.25rem] rounded-full bg-brand-700 px-1 text-center text-xs font-bold leading-5 text-white"
              >
                {totals.itemCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="rounded-md p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} className="h-6 w-6" />
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      <nav aria-label="Main" className="hidden border-t border-gray-100 lg:block">
        <ul className="mx-auto flex max-w-7xl items-center gap-1 px-4">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `block border-b-2 px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'border-brand-700 text-brand-800' : 'border-transparent text-gray-700 hover:text-brand-700'
                  } ${item.to === '/shop-by-model' ? 'font-semibold' : ''}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {menuOpen && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-gray-200 lg:hidden">
          <ul className="grid grid-cols-2 gap-1 px-4 py-3">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-2 text-sm font-medium ${
                      isActive ? 'bg-brand-50 text-brand-800' : 'text-gray-800 hover:bg-gray-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
