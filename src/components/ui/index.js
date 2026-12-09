import { useState, useEffect } from 'react';

// ─── TOKENS ──────────────────────────────────────────────────────────────────
export const T = {
  k: '#0A0A08', w: '#F9F8F5', g: '#B89A5E', gl: '#CEB07A',
  s50: '#F6F5F1', s100: '#EDEBE5', s200: '#D9D6CE',
  s400: '#9C9890', s600: '#5C5850', s800: '#26231E',
  r: '18px', rm: '12px', rs: '9px',
};

export const fmt$ = n => '$' + Number(n).toLocaleString();

// ─── PILL ─────────────────────────────────────────────────────────────────────
const PILL_MAP = {
  ok:   { bg: 'rgba(80,120,68,.1)',    color: '#3A6030', label: 'Al día'    },
  warn: { bg: 'rgba(184,154,94,.14)', color: '#7A5818', label: 'Pendiente' },
  new:  { bg: 'rgba(90,87,80,.09)',   color: '#5C5850', label: 'Nuevo'     },
};
export function Pill({ status, children }) {
  const s = PILL_MAP[status] || PILL_MAP.new;
  return (
    <span style={{
      fontSize: 8.5, padding: '2px 9px', borderRadius: 20,
      letterSpacing: '.06em', textTransform: 'uppercase', fontWeight: 500,
      flexShrink: 0, whiteSpace: 'nowrap',
      background: s.bg, color: s.color,
    }}>
      {children || s.label}
    </span>
  );
}

// ─── AVATAR ───────────────────────────────────────────────────────────────────
export function Avatar({ initials, size = 28 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: 'rgba(184,154,94,.1)', border: '.5px solid rgba(184,154,94,.28)',
      color: T.g, fontFamily: "'Cormorant Garamond', serif",
      fontSize: size * 0.36, display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {initials}
    </div>
  );
}

// ─── BUTTON ───────────────────────────────────────────────────────────────────
export function Button({ children, variant = 'ghost', onClick, style = {} }) {
  const base = {
    padding: '6px 14px', borderRadius: T.rm, fontSize: 11,
    cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
    transition: 'all .18s', letterSpacing: '.03em', border: 'none',
    ...style,
  };
  const variants = {
    ghost: { border: `.5px solid ${T.s200}`, background: 'transparent', color: T.s600 },
    gold:  { border: `.5px solid ${T.g}`,    background: T.g,           color: T.w, fontWeight: 500 },
    dark:  { border: '.5px solid rgba(255,255,255,.12)', background: T.s800, color: T.w, fontWeight: 500 },
  };
  return (
    <button
      onClick={onClick}
      style={{ ...base, ...variants[variant] }}
      onMouseEnter={e => { if (variant === 'gold') e.currentTarget.style.background = T.gl; }}
      onMouseLeave={e => { if (variant === 'gold') e.currentTarget.style.background = T.g; }}
    >
      {children}
    </button>
  );
}

// ─── CARD ─────────────────────────────────────────────────────────────────────
export function Card({ children, style = {}, hoverable = false, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: T.w,
        border: `.5px solid ${hov && hoverable ? 'rgba(184,154,94,.4)' : T.s100}`,
        borderRadius: T.r, overflow: 'hidden',
        transform: hoverable && hov ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'border-color .22s, transform .22s',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── CARD HEADER ──────────────────────────────────────────────────────────────
export function CardHeader({ title, action, onAction }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '13px 18px', borderBottom: `.5px solid ${T.s100}`,
    }}>
      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 14, color: T.k, fontWeight: 400 }}>
        {title}
      </span>
      {action && (
        <span
          onClick={onAction}
          style={{ fontSize: 8.5, letterSpacing: '.1em', textTransform: 'uppercase', color: T.g, cursor: 'pointer' }}
        >
          {action}
        </span>
      )}
    </div>
  );
}

// ─── ROW ──────────────────────────────────────────────────────────────────────
export function Row({ children, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 11,
        padding: '10px 18px', borderBottom: `.5px solid ${T.s50}`,
        background: hov ? 'rgba(184,154,94,.025)' : 'transparent',
        transition: 'background .15s',
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      {children}
    </div>
  );
}

// ─── KPI CARD ─────────────────────────────────────────────────────────────────
export function KpiCard({ label, value, delta, trend, delay = 0 }) {
  return (
    <div
      className={`anim-scale-in anim-delay-${delay}`}
      style={{
        background: T.w, border: `.5px solid ${T.s100}`,
        borderRadius: T.r, padding: 18,
        transition: 'border-color .22s, transform .22s',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(184,154,94,.35)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = T.s100; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: 8.5, letterSpacing: '.16em', textTransform: 'uppercase', color: T.s400, fontWeight: 500 }}>
          {label}
        </span>
        <div style={{ width: 5, height: 5, borderRadius: '50%', background: T.g, opacity: .7 }} />
      </div>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, color: T.k, lineHeight: 1, fontWeight: 300 }}>
        {value}
      </div>
      {delta && (
        <div style={{ fontSize: 10, marginTop: 5, color: trend === 'up' ? '#5C8050' : trend === 'dn' ? '#8A4040' : T.s400 }}>
          {trend === 'up' ? '↑ ' : trend === 'dn' ? '↓ ' : ''}{delta}
        </div>
      )}
    </div>
  );
}

// ─── SECTION LABEL ───────────────────────────────────────────────────────────
export function SectionLabel({ children, style = {} }) {
  return (
    <div style={{ fontSize: 8.5, letterSpacing: '.2em', textTransform: 'uppercase', color: T.g, fontWeight: 500, marginBottom: 13, ...style }}>
      {children}
    </div>
  );
}

// ─── FORM FIELDS ──────────────────────────────────────────────────────────────
const fieldBase = {
  width: '100%', padding: '9px 12px',
  border: `.5px solid ${T.s200}`, borderRadius: T.rm,
  fontSize: 12.5, fontFamily: "'DM Sans', sans-serif",
  color: T.k, background: T.w, outline: 'none',
  transition: 'border-color .18s',
};

export function Input({ id, placeholder, type = 'text', value, onChange, error }) {
  return (
    <input
      id={id} type={type} placeholder={placeholder} value={value} onChange={onChange}
      style={{ ...fieldBase, borderColor: error ? '#B04040' : T.s200 }}
      onFocus={e => e.target.style.borderColor = T.g}
      onBlur={e => e.target.style.borderColor = error ? '#B04040' : T.s200}
    />
  );
}

export function Select({ id, children, value, onChange, error }) {
  return (
    <select
      id={id} value={value} onChange={onChange}
      style={{
        ...fieldBase, cursor: 'pointer', appearance: 'none',
        borderColor: error ? '#B04040' : T.s200,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%239C9890' stroke-width='1.2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center',
      }}
      onFocus={e => e.target.style.borderColor = T.g}
      onBlur={e => e.target.style.borderColor = error ? '#B04040' : T.s200}
    >
      {children}
    </select>
  );
}

export function Textarea({ id, placeholder, value, onChange }) {
  return (
    <textarea
      id={id} placeholder={placeholder} value={value} onChange={onChange}
      style={{ ...fieldBase, resize: 'none', minHeight: 68 }}
      onFocus={e => e.target.style.borderColor = T.g}
      onBlur={e => e.target.style.borderColor = T.s200}
    />
  );
}

export function FormRow({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 8.5, letterSpacing: '.13em', textTransform: 'uppercase', color: T.s400, fontWeight: 500, display: 'block', marginBottom: 5 }}>
        {label}
      </label>
      {children}
    </div>
  );
}

export function FormGrid({ children }) {
  return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>{children}</div>;
}

export function FormDivider() {
  return <div style={{ height: .5, background: T.s100, margin: '16px 0' }} />;
}

// ─── TOGGLE ───────────────────────────────────────────────────────────────────
export function Toggle({ label, sub, checked, onChange }) {
  return (
    <div
      onClick={onChange}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '11px 14px',
        border: `.5px solid ${checked ? 'rgba(184,154,94,.4)' : T.s100}`,
        borderRadius: T.rm,
        background: checked ? 'rgba(184,154,94,.04)' : T.s50,
        cursor: 'pointer', transition: 'all .18s', marginBottom: 14,
      }}
    >
      <div>
        <div style={{ fontSize: 12, color: T.k, fontWeight: 500 }}>{label}</div>
        {sub && <div style={{ fontSize: 10, color: T.s400, marginTop: 1 }}>{sub}</div>}
      </div>
      <div style={{
        width: 34, height: 20, borderRadius: 20,
        border: `.5px solid ${checked ? T.g : T.s200}`,
        background: checked ? T.g : T.s100,
        position: 'relative', flexShrink: 0, transition: 'all .22s',
      }}>
        <div style={{
          position: 'absolute', top: 3, left: 3,
          width: 12, height: 12, borderRadius: '50%',
          background: T.w,
          transform: checked ? 'translateX(14px)' : 'translateX(0)',
          transition: 'transform .22s cubic-bezier(.34,1.56,.64,1)',
        }} />
      </div>
    </div>
  );
}

// ─── MODAL ────────────────────────────────────────────────────────────────────
export function Modal({ title, sub, onClose, children, footer }) {
  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(10,10,8,.65)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1000, animation: 'fadeUp .2s var(--ease) both',
      }}
    >
      <div style={{
        background: T.w, borderRadius: T.r, width: 480, maxHeight: '85vh',
        overflowY: 'auto', border: `.5px solid ${T.s200}`,
        animation: 'scaleIn .28s cubic-bezier(.34,1.56,.64,1) both',
      }}>
        <div style={{ padding: '22px 24px 16px', borderBottom: `.5px solid ${T.s100}`, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: T.k, fontWeight: 300 }}>{title}</div>
            {sub && <div style={{ fontSize: 10, color: T.s400, marginTop: 3, letterSpacing: '.04em' }}>{sub}</div>}
          </div>
          <button onClick={onClose} style={{ width: 28, height: 28, borderRadius: T.rs, border: `.5px solid ${T.s100}`, background: 'transparent', cursor: 'pointer', fontSize: 14, color: T.s400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
        </div>
        <div style={{ padding: '20px 24px' }}>{children}</div>
        {footer && <div style={{ padding: '14px 24px', borderTop: `.5px solid ${T.s100}`, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>{footer}</div>}
      </div>
    </div>
  );
}

// ─── TOAST ────────────────────────────────────────────────────────────────────
export function Toast({ message }) {
  if (!message) return null;
  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24,
      background: T.s800, color: T.w, padding: '11px 16px',
      borderRadius: T.rm, fontSize: 12,
      display: 'flex', alignItems: 'center', gap: 10,
      zIndex: 2000, border: '.5px solid rgba(184,154,94,.2)',
      animation: 'toastAnim 3.4s ease forwards',
      pointerEvents: 'none',
    }}>
      <div style={{ width: 7, height: 7, borderRadius: '50%', background: T.g, flexShrink: 0 }} />
      {message}
    </div>
  );
}

// ─── PROGRESS BAR ─────────────────────────────────────────────────────────────
export function ProgressBar({ value, color, height = 2 }) {
  const c = color || (value >= 80 ? '#5C8050' : value > 0 ? T.g : T.s200);
  return (
    <div style={{ height, background: T.s100, borderRadius: 2 }}>
      <div style={{ height, width: `${value}%`, background: c, borderRadius: 2, transition: 'width 1s ease' }} />
    </div>
  );
}
