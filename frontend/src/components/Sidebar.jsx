import {
  Archive,
  LayoutDashboard,
  PawPrint,
  ShieldCheck,
  X,
} from "./Icones.jsx";

const NAV_ITEMS = [
  { id: "pets", label: "Visão geral", icon: LayoutDashboard },
  { id: "archived", label: "Arquivados", icon: Archive },
];

const Sidebar = ({
  view,
  onNavigate,
  archivedCount,
  open,
  onClose,
}) => (
  <>
    <aside
      className={`sidebar ${open ? "is-open" : ""}`}
      aria-label="Navegação principal"
    >
      <div className="sidebar__brand">
        <span className="brand-mark">
          <PawPrint size={22} />
        </span>
        <div className="brand-text">
          <strong>PetCare</strong>
          <span>Gestão Pet Shop</span>
        </div>
        <button
          type="button"
          className="icon-button sidebar__close"
          onClick={onClose}
          aria-label="Fechar menu"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="sidebar__nav">
        <span className="sidebar__label">Painel</span>

        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${view === item.id ? "is-active" : ""}`}
              onClick={() => {
                onNavigate(item.id);
                onClose();
              }}
            >
              <Icon size={18} />
              <span>{item.label}</span>
              {item.id === "archived" && archivedCount > 0 ? (
                <span className="nav-item__badge">{archivedCount}</span>
              ) : null}
            </button>
          );
        })}
      </nav>

      <div className="sidebar__footer">
        <ShieldCheck size={15} />
        <span>API /api/v1 · MongoDB Atlas</span>
      </div>
    </aside>

    {open ? (
      <button
        type="button"
        className="sidebar-scrim"
        aria-label="Fechar menu"
        onClick={onClose}
      />
    ) : null}
  </>
);

export default Sidebar;
