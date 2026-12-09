import { useApp } from '../../context/AppContext';
import { T } from '../ui';

const BREADCRUMBS = {
  dashboard: [{ label: 'Dashboard' }],
  pacientes: [{ label: 'Inicio', route: 'dashboard' }, { label: 'CRM · Pacientes' }],
  agenda:    [{ label: 'Inicio', route: 'dashboard' }, { label: 'Agenda médica' }],
  finanzas:  [{ label: 'Inicio', route: 'dashboard' }, { label: 'Facturación & KPIs' }],
  academia:  [{ label: 'Inicio', route: 'dashboard' }, { label: 'Academia · Cursos' }],
  progreso:  [{ label: 'Inicio', route: 'dashboard' }, { label: 'Mi progreso' }],
};

const DATE_STR = (() => {
  const d = new Date(2026, 3, 29);
  const s = d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return s.charAt(0).toUpperCase() + s.slice(1);
})();

export default function Header({ actions }) {
  const { state, navigate } = useApp();
  const crumbs = BREADCRUMBS[state.route] || [{ label: state.route }];

  return (
    <header style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 26px', height: 56,
      background: T.w, borderBottom: `.5px solid ${T.s100}`, flexShrink: 0,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {crumbs.map((c, i) => (
          <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {i < crumbs.length - 1 ? (
              <>
                <span
                  onClick={() => navigate(c.route)}
                  style={{ fontSize: 11, color: T.s400, cursor: 'pointer', transition: 'color .15s' }}
                  onMouseEnter={e => e.target.style.color = T.g}
                  onMouseLeave={e => e.target.style.color = T.s400}
                >
                  {c.label}
                </span>
                <span style={{ fontSize: 10, color: T.s200 }}>·</span>
              </>
            ) : (
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15, color: T.k }}>
                {c.label}
              </span>
            )}
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 10, color: T.s400, letterSpacing: '.05em' }}>{DATE_STR}</span>
        <div style={{ display: 'flex', gap: 7 }}>{actions}</div>
      </div>
    </header>
  );
}
