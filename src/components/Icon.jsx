// Simple inline stroke icons (hand-drawn, no icon library or logos).
const paths = {
  search: (<><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>),
  cart: (<><path d="M3 4h2l2.2 10.4a1.5 1.5 0 0 0 1.5 1.1h8.9a1.5 1.5 0 0 0 1.5-1.1L21 8H6.2" /><circle cx="9.5" cy="19.5" r="1.3" /><circle cx="17" cy="19.5" r="1.3" /></>),
  user: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-3.9 3.6-6 8-6s8 2.1 8 6" /></>),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  shield: (<><path d="M12 3l8 3v6c0 4.8-3.4 8.2-8 9-4.6-.8-8-4.2-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  x: <path d="M7 7l10 10M17 7L7 17" />,
  checkCircle: (<><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.8 2.8L16.5 9.5" /></>),
  xCircle: (<><circle cx="12" cy="12" r="9" /><path d="M9 9l6 6M15 9l-6 6" /></>),
  clipboard: (<><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1" /><path d="M8.5 13l2.5 2.5 4.5-5" /></>),
  lock: (<><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>),
  leaf: (<><path d="M5 19C5 10 10 5 20 4c-.5 10-6 15-15 15z" /><path d="M5 19l8-8" /></>),
  truck: (<><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.8" /><circle cx="17.5" cy="18" r="1.8" /></>),
  ram: (<><rect x="2.5" y="7" width="19" height="9" rx="1" /><path d="M6.5 10v3M10.5 10v3M14.5 10v3M18 10v3M5 16v2.5M8 16v2.5M11 16v2.5M14 16v2.5M17 16v2.5M19.5 16v2.5" /></>),
  drive: (<><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="12" cy="12" r="4" /><path d="M12 12h.01M17.5 16.5h.01" /></>),
  screen: (<><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M8 20h8M12 16v4" /></>),
  battery: (<><rect x="2.5" y="7" width="17" height="10" rx="2" /><path d="M21.5 10.5v3M6 10v4M9.5 10v4M13 10v4" /></>),
  keyboard: (<><rect x="2.5" y="6" width="19" height="12" rx="2" /><path d="M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M6 13h.01M9 13h.01M12 13h.01M15 13h.01M18 13h.01M8 15.5h8" /></>),
  board: (<><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="8.5" y="8.5" width="7" height="7" rx="1" /><path d="M9 1.5V4M12 1.5V4M15 1.5V4M9 20v2.5M12 20v2.5M15 20v2.5M1.5 9H4M1.5 12H4M1.5 15H4M20 9h2.5M20 12h2.5M20 15h2.5" /></>),
  laptop: (<><rect x="4" y="5" width="16" height="11" rx="1.5" /><path d="M2 19h20" /></>),
  chevronDown: <path d="M6 9l6 6 6-6" />,
  chevronRight: <path d="M9 6l6 6-6 6" />,
  chevronLeft: <path d="M15 6l-6 6 6 6" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  trash: <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />,
  download: <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />,
  file: (<><path d="M14 3H6v18h12V7z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>),
  refresh: (<><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 4v7h-7" /></>),
  info: (<><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>),
  tag: (<><path d="M3 3h8l10 10-8 8L3 11z" /><circle cx="7.5" cy="7.5" r="1.3" /></>),
  building: <path d="M4 21V5l8-2v18M12 9h8v12M3 21h18M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2" />,
  wrench: <path d="M14.7 6.3a4 4 0 0 0 5 5l-8.2 8.2a2.1 2.1 0 0 1-3-3l8.2-8.2a4 4 0 0 1-2-2zM15 3a4 4 0 0 0-.3 3.3L17 4z" />,
  school: (<><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c2.2 2 9.8 2 12 0v-5M22 9v6" /></>),
  package: (<><path d="M3 7l9-4 9 4-9 4z" /><path d="M3 7v10l9 4 9-4V7M12 11v10" /></>),
  recycle: (<><path d="M7 19H4.5a1.5 1.5 0 0 1-1.3-2.2L5 13.5" /><path d="M11 19h8.5a1.5 1.5 0 0 0 1.3-2.2l-1.6-3" /><path d="M9 16l-2 3 2 3" /><path d="M8.5 9.5L10.7 5.6a1.5 1.5 0 0 1 2.6 0l1.4 2.5" /><path d="M17.8 9.6l-3.1.9-.9-3.1" /><path d="M3.6 10.6l3.1-.8.8 3.1" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  print: (<><path d="M7 9V3h10v6" /><rect x="3" y="9" width="18" height="8" rx="2" /><path d="M7 14h10v7H7z" /></>),
  filter: <path d="M3 5h18l-7 8v6l-4 2v-8z" />,
  camera: (<><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></>),
  star: <path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z" />,
};

export default function Icon({ name, className = 'h-5 w-5', strokeWidth = 1.8, title }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      focusable="false"
    >
      {title && <title>{title}</title>}
      {paths[name] || paths.info}
    </svg>
  );
}
