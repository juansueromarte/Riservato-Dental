import { useApp } from '../../context/AppContext';
import { T } from '../ui';
import { useState } from 'react';

const NAV = [
  { route: 'dashboard', label: 'Dashboard',        section: 'principal' },
  { route: 'pacientes', label: 'CRM · Pacientes',  section: 'principal' },
  { route: 'agenda',    label: 'Agenda médica',     section: 'principal' },
  { route: 'finanzas',  label: 'Facturación & KPIs',section: 'finanzas'  },
  { route: 'academia',  label: 'Cursos',            section: 'academia'  },
  { route: 'progreso',  label: 'Mi progreso',       section: 'academia'  },
];

function NavItem({ item, active, onClick, badge }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '8px 12px', margin: '1px 9px', borderRadius: T.rm,
        cursor: 'pointer', fontSize: 12, letterSpacing: '.01em',
        color: active ? '#CEB07A' : hov ? 'rgba(255,255,255,.8)' : T.s400,
        background: active ? 'rgba(184,154,94,.1)' : hov ? 'rgba(255,255,255,.04)' : 'transparent',
        transform: hov && !active ? 'translateX(2px)' : 'translateX(0)',
        transition: 'all .18s',
        position: 'relative',
      }}
    >
      {active && (
        <div style={{
          position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)',
          width: 2, height: '55%', background: T.g, borderRadius: 2,
        }} />
      )}
      <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor', flexShrink: 0, opacity: .7 }} />
      <span style={{ flex: 1 }}>{item.label}</span>
      {badge != null && (
        <span style={{ fontSize: 8, background: 'rgba(184,154,94,.15)', color: T.g, padding: '2px 7px', borderRadius: 20, fontWeight: 500 }}>
          {badge}
        </span>
      )}
    </div>
  );
}

export default function Sidebar() {
  const { state, navigate, kpis } = useApp();
  const { route, patients, agenda } = state;
  const totalCitas = Object.values(agenda).flat().length;

  const getBadge = (r) => {
    if (r === 'pacientes') return patients.length;
    if (r === 'agenda')    return totalCitas;
    return null;
  };

  return (
    <aside style={{
      width: 224, minWidth: 224, background: T.s800,
      display: 'flex', flexDirection: 'column',
      position: 'relative',
    }}>
      <div style={{
        position: 'absolute', top: 0, right: 0, width: .5, height: '100%',
        background: 'linear-gradient(to bottom,transparent,rgba(184,154,94,.18) 30%,rgba(184,154,94,.18) 70%,transparent)',
      }} />

      {/* Logo */}
      <div style={{ padding: '26px 22px 20px' }}>
        <div style={{ fontSize: 8, letterSpacing: '.26em', color: T.g, textTransform: 'uppercase', fontWeight: 500, marginBottom: 5 }}>
          Sistema clínico
        </div>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17, fontWeight: 300, color: T.w, lineHeight: 1.3 }}>
          Riservato<br />Dental System
        </div>
      </div>
      <div style={{ height: .5, margin: '0 22px', background: 'linear-gradient(to right,rgba(184,154,94,.4),transparent)', animation: 'goldLine .5s .2s ease both' }} />

      {/* Nav */}
      <nav style={{ padding: '8px 0', flex: 1 }}>
        {['principal', 'finanzas', 'academia'].map(sec => (
          <div key={sec}>
            <div style={{ padding: '14px 18px 4px', fontSize: 7.5, letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(184,154,94,.55)', fontWeight: 500 }}>
              {sec === 'principal' ? 'Principal' : sec === 'finanzas' ? 'Finanzas' : 'Academia'}
            </div>
            {NAV.filter(n => n.section === sec).map(item => (
              <NavItem
                key={item.route}
                item={item}
                active={route === item.route}
                onClick={() => navigate(item.route)}
                badge={getBadge(item.route)}
              />
            ))}
          </div>
        ))}
      </nav>

      {/* User */}
      <div style={{ padding: '14px 16px 18px', borderTop: '.5px solid rgba(255,255,255,.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 9px', borderRadius: T.rm }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'rgba(184,154,94,.12)', border: '.5px solid rgba(184,154,94,.3)',
            color: T.g, fontSize: 12, fontFamily: "'Cormorant Garamond', serif",
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>DR</div>
          <div>
            <div style={{ fontSize: 12, color: T.w, fontWeight: 500 }}>Dr. Rivera</div>
            <div style={{ fontSize: 9.5, color: T.s400, marginTop: 1, display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#6A9A5E', animation: 'pulse 2s infinite' }} />
              Administrador
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
