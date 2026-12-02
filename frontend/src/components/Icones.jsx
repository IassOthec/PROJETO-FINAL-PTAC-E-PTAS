/**
 * Ícones SVG locais — evita dependências de UI/bibliotecas de ícones.
 * A API de cada componente é compatível com a usada nos componentes do painel.
 */
const PATHS = {
  paw: (
    <>
      <circle cx="11" cy="4.5" r="2" />
      <circle cx="18" cy="8.5" r="2" />
      <circle cx="20" cy="16" r="2" />
      <circle cx="8.5" cy="10" r="2" />
      <path d="M8.5 15.5c1.5-2 3.5-3 5.5-3s4 1 4 3c0 2-1.5 3.8-4 4.2-2 .3-4-.3-5-2" />
    </>
  ),
  dog: (
    <>
      <path d="M10 5.5 7.5 2 6 5.5 3 7l2 5-1 3 4 3h8l4-3-1-3 2-5-3-1.5L16 2l-2.5 3.5" />
      <path d="M9 14h.01M15 14h.01M12 17v2M10 19c1.2 1 2.8 1 4 0" />
    </>
  ),
  cat: (
    <>
      <path d="M12 8c-3 0-5 2-5 5v3a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-3c0-3-2-5-5-5Z" />
      <path d="m7 10-3-6 5 3M17 10l3-6-5 3M9.5 14h.01M14.5 14h.01M10 17c1 1 3 1 4 0" />
    </>
  ),
  bird: (
    <>
      <path d="M16 7h2a4 4 0 0 1 0 8h-2" />
      <path d="M4 20c4 0 8-3 8-8V8a4 4 0 0 1 8 0v6c0 4-4 6-8 6H4Z" />
      <circle cx="9" cy="9" r="1" />
    </>
  ),
  rabbit: (
    <>
      <path d="M7 21c-2 0-3-2-3-4v-4a5 5 0 0 1 10 0v4c0 2-1 4-3 4H7Z" />
      <path d="M8 8C7 5 7 2 9 2s2 3 2 6M14 8c1-3 1-6 3-6s1 3 0 6M9 13h.01M13 13h.01" />
    </>
  ),
  turtle: (
    <>
      <path d="M12 5c-4 0-7 3-7 7s3 7 7 7 7-3 7-7-3-7-7-7Z" />
      <path d="M5 12H2m20 0h-3M12 5V2M9 8h6M8 12h8M9 16h6" />
    </>
  ),
  x: <path d="M18 6 6 18M6 6l12 12" />,
  plus: <path d="M12 5v14M5 12h14" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  archive: (
    <>
      <rect x="2" y="3" width="20" height="4" rx="1" />
      <path d="M4 7v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7M10 11h4" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  pencil: (
    <>
      <path d="m15 5 4 4L9 19H5v-4L15 5Z" />
      <path d="m13 7 4 4" />
    </>
  ),
  loader: (
    <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" />
  ),
  check: <path d="m5 13 4 4L19 7" />,
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  alertCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4M12 16h.01" />
    </>
  ),
  alertTriangle: (
    <>
      <path d="M10.3 3.9 2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M8 2v4M16 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 6 10 7 10-7" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
  ),
  users: (
    <>
      <path d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 20v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  refresh: (
    <>
      <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
      <path d="M21 3v5h-5" />
    </>
  ),
  rotate: (
    <>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  sparkles: (
    <path d="m12 3 1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3ZM19 15l.7 1.8L21.5 17.5l-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7L19 15Z" />
  ),
  workflow: (
    <>
      <rect x="3" y="3" width="6" height="6" rx="1" />
      <rect x="15" y="15" width="6" height="6" rx="1" />
      <path d="M9 6h4a2 2 0 0 1 2 2v9M6 9v4a2 2 0 0 0 2 2h7" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  fileJson: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" />
      <path d="M14 2v6h6M10 12a2 2 0 0 0-2 2v1a2 2 0 0 1-2 2 2 2 0 0 0 2 2 2 2 0 0 1 2 2v1M14 12a2 2 0 0 1 2 2v1a2 2 0 0 0 2 2 2 2 0 0 1-2 2 2 2 0 0 0-2 2v1" />
    </>
  ),
  layers: <path d="m12 2 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 17l9 5 9-5" />,
  message: (
    <>
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />
      <path d="M8 9h8M8 13h5" />
    </>
  ),
};

const Svg = ({ children, size = 24, strokeWidth = 1.8, className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    {children}
  </svg>
);

const criarIcone = (chave) =>
  function Icone(props) {
    return <Svg {...props}>{PATHS[chave]}</Svg>;
  };

export const AlertCircle = criarIcone("alertCircle");
export const AlertTriangle = criarIcone("alertTriangle");
export const Archive = criarIcone("archive");
export const Bird = criarIcone("bird");
export const CalendarDays = criarIcone("calendar");
export const Cat = criarIcone("cat");
export const Check = criarIcone("check");
export const CheckCircle2 = criarIcone("checkCircle");
export const ChevronRight = criarIcone("chevron");
export const Clock3 = criarIcone("clock");
export const Database = criarIcone("database");
export const Dog = criarIcone("dog");
export const Eye = criarIcone("eye");
export const FileJson = criarIcone("fileJson");
export const Info = criarIcone("info");
export const Layers = criarIcone("layers");
export const LayoutDashboard = criarIcone("dashboard");
export const Loader2 = criarIcone("loader");
export const Mail = criarIcone("mail");
export const Menu = criarIcone("menu");
export const MessageSquareText = criarIcone("message");
export const PawPrint = criarIcone("paw");
export const Pencil = criarIcone("pencil");
export const Phone = criarIcone("phone");
export const Plus = criarIcone("plus");
export const Rabbit = criarIcone("rabbit");
export const RefreshCw = criarIcone("refresh");
export const RotateCcw = criarIcone("rotate");
export const Search = criarIcone("search");
export const ShieldCheck = criarIcone("shield");
export const Sparkles = criarIcone("sparkles");
export const Turtle = criarIcone("turtle");
export const Users = criarIcone("users");
export const Workflow = criarIcone("workflow");
export const X = criarIcone("x");
