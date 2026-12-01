import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import { categories } from '../data/mockData';
import { imagesById } from '../data/imageCredits';

// ---------- Shared button styles ----------
export const btn = {
  primary:
    'inline-flex items-center justify-center gap-2 rounded-md bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-800 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600',
  secondary:
    'inline-flex items-center justify-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 shadow-sm hover:bg-gray-50 hover:border-gray-400',
  ghost:
    'inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50',
};

export const inputCls =
  'block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-500 focus:border-brand-600';

// ---------- Page title ----------
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Re-Source Tech (Demo)` : 'Re-Source Tech | Tested Used Computer Parts (Demo)';
  }, [title]);
}

// ---------- Badges ----------
const gradeStyles = {
  A: 'bg-green-100 text-green-800 ring-green-600/30',
  B: 'bg-blue-100 text-blue-800 ring-blue-600/30',
  C: 'bg-amber-100 text-amber-900 ring-amber-600/40',
  'For Parts': 'bg-gray-200 text-gray-800 ring-gray-500/30',
};

export function GradeBadge({ grade, size = 'sm' }) {
  const label = grade === 'For Parts' ? 'For Parts' : `Grade ${grade}`;
  const sz = size === 'lg' ? 'px-3 py-1 text-sm' : 'px-2 py-0.5 text-xs';
  return (
    <span className={`inline-flex items-center rounded-full font-semibold ring-1 ring-inset ${sz} ${gradeStyles[grade]}`}>
      {label}
    </span>
  );
}

export function InfoBadge({ icon, children }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-800 ring-1 ring-inset ring-brand-200">
      <Icon name={icon} className="h-3.5 w-3.5" strokeWidth={2.2} />
      {children}
    </span>
  );
}

const statusStyles = {
  Processing: 'bg-amber-100 text-amber-900',
  Shipped: 'bg-blue-100 text-blue-800',
  Delivered: 'bg-green-100 text-green-800',
  Open: 'bg-amber-100 text-amber-900',
  Paid: 'bg-green-100 text-green-800',
  Passed: 'bg-green-100 text-green-800',
};

export function StatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${statusStyles[status] || 'bg-gray-100 text-gray-800'}`}>
      {status}
    </span>
  );
}

// ---------- Product photo (falls back to a gray placeholder) ----------
const categoryIcon = Object.fromEntries(categories.map((c) => [c.id, c.icon]));

/**
 * Shows product.images[imageIndex] if it exists, otherwise a gray placeholder box.
 * Pass placeholder to force the gray box (used for "views" we have no photo for).
 */
export function ProductImage({ product, label, className = 'aspect-[4/3]', iconSize = 'h-12 w-12', imageIndex = 0, placeholder = false }) {
  const photo = !placeholder && imagesById[product.images?.[imageIndex]];
  if (photo) {
    return (
      <div className={`overflow-hidden rounded-md bg-gray-100 ${className}`}>
        <img
          src={photo.file}
          alt={`${product.name}, representative photo`}
          loading="lazy"
          className={`h-full w-full ${photo.fit === 'contain' ? 'object-contain' : 'object-cover'}`}
        />
      </div>
    );
  }
  const alt = `Placeholder image: ${product.name}${label ? `, ${label.toLowerCase()} view` : ''}`;
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex flex-col items-center justify-center rounded-md bg-gray-100 text-gray-500 ${className}`}
    >
      <Icon name={categoryIcon[product.category]} className={iconSize} strokeWidth={1.3} />
      {label && <span className="mt-2 text-xs font-medium uppercase tracking-wide text-gray-600">{label}</span>}
    </div>
  );
}

// ---------- Breadcrumbs ----------
export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm">
      <ol className="flex flex-wrap items-center gap-1 text-gray-600">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1">
            {i > 0 && <Icon name="chevronRight" className="h-3.5 w-3.5 text-gray-400" />}
            {item.to ? (
              <Link to={item.to} className="hover:text-brand-700 hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-gray-900">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// ---------- Quantity stepper ----------
export function QtyStepper({ value, onChange, max, label = 'Quantity', id }) {
  const autoId = useId();
  const inputId = id || autoId;
  return (
    <div className="flex items-center">
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        aria-label={`Decrease ${label.toLowerCase()}`}
        className="flex h-9 w-9 items-center justify-center rounded-l-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:text-gray-300"
      >
        <Icon name="minus" className="h-4 w-4" />
      </button>
      <input
        id={inputId}
        type="number"
        inputMode="numeric"
        min={1}
        max={max}
        value={value}
        onChange={(e) => onChange(Math.max(1, Math.min(max, parseInt(e.target.value, 10) || 1)))}
        className="h-9 w-14 border-y border-gray-300 text-center text-sm font-semibold text-gray-900 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Increase ${label.toLowerCase()}`}
        className="flex h-9 w-9 items-center justify-center rounded-r-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:text-gray-300"
      >
        <Icon name="plus" className="h-4 w-4" />
      </button>
    </div>
  );
}

// ---------- Modal (accessible dialog) ----------
export function Modal({ open, onClose, title, children, wide = false }) {
  const ref = useRef(null);
  const titleId = useId();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement;
    const node = ref.current;
    const focusables = () =>
      node.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    (node.querySelector('[data-autofocus]') || focusables()[0])?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') closeRef.current();
      if (e.key === 'Tab') {
        const f = Array.from(focusables()).filter((el) => !el.disabled);
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prevFocus?.focus?.();
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-gray-900/50 p-0 sm:items-center sm:p-4" onMouseDown={onClose}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onMouseDown={(e) => e.stopPropagation()}
        className={`max-h-[92vh] w-full overflow-y-auto rounded-t-xl bg-white shadow-xl sm:rounded-xl ${wide ? 'sm:max-w-3xl' : 'sm:max-w-lg'}`}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4">
          <h2 id={titleId} className="text-lg font-semibold text-gray-900">
            {title}
          </h2>
          <button type="button" onClick={onClose} className="rounded-md p-1.5 text-gray-600 hover:bg-gray-100" aria-label="Close dialog">
            <Icon name="close" />
          </button>
        </div>
        <div className="px-5 py-5">{children}</div>
      </div>
    </div>
  );
}

// ---------- Accordion ----------
export function AccordionItem({ question, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="border-b border-gray-200">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between gap-4 py-4 text-left font-medium text-gray-900 hover:text-brand-700"
        >
          {question}
          <Icon name="chevronDown" className={`h-5 w-5 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </h3>
      <div id={id} hidden={!open} className="pb-4 pr-8 text-gray-700">
        {children}
      </div>
    </div>
  );
}

// ---------- Section heading ----------
export function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-gray-600">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ---------- Field wrapper for forms ----------
export function Field({ label, children, hint, required, className = '' }) {
  const id = useId();
  const child = typeof children === 'function' ? children(id) : children;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-gray-800">
        {label}
        {required && (
          <span className="text-red-700" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {child}
      {hint && <p className="mt-1 text-xs text-gray-600">{hint}</p>}
    </div>
  );
}

export function DemoNote({ children }) {
  return (
    <p className="flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900">
      <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
