import { Link } from 'react-router-dom';
import { Logo } from './Header';

const cols = [
  {
    title: 'Shop',
    links: [
      ['/shop-by-model', 'Shop by Model'],
      ['/parts', 'All Parts'],
      ['/donor-units', 'Donor Units'],
      ['/forms/sourcing-request', "Can't find a part?"],
    ],
  },
  {
    title: 'Trade',
    links: [
      ['/forms/trade-account', 'Apply for a Trade Account'],
      ['/forms/sell-to-us', 'Sell to Us'],
      ['/account', 'My Account'],
      ['/cart', 'Cart'],
    ],
  },
  {
    title: 'Help',
    links: [
      ['/help', 'Help Center'],
      ['/help?section=grading', 'Grading Guide'],
      ['/help?section=warranty', 'Warranty & Returns'],
      ['/help?section=shipping', 'Shipping'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['/about', 'About & Sustainability'],
      ['/privacy', 'Privacy Policy'],
      ['/terms', 'Terms of Sale'],
      ['/accessibility', 'Accessibility Statement'],
      ['/image-credits', 'Image Credits'],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Tested, graded used computer parts and donor units for refurbishers, repair shops and schools. Every part has a
            grade, posted test results and a 30-day warranty.
          </p>
          <p className="mt-4 text-sm">
            Sales desk: <span className="text-white">(555) 010-7700</span>
            <br />
            Mon to Fri, 8am to 5pm ET
          </p>
        </div>
        {cols.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-white">{col.title}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {col.links.map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-white hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Re-Source Tech, a fictional company. Demo site for a class project. Not a real store. No orders, payments
            or accounts are processed.
          </p>
          <ul className="flex flex-wrap gap-4">
            <li>
              <Link to="/privacy" className="hover:text-white hover:underline">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-white hover:underline">
                Terms of Sale
              </Link>
            </li>
            <li>
              <Link to="/accessibility" className="hover:text-white hover:underline">
                Accessibility Statement
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
