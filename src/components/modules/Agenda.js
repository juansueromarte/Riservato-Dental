import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card, CardHeader, Row, Avatar, Pill, Button, T } from '../ui';
import Header from '../layout/Header';
import ModalCita from './ModalCita';

const WEEK = [
  { k: 'lun', l: 'Lun', n: '27' },
  { k: 'mar', l: 'Mar', n: '28' },
  { k: 'mie', l: 'Mié', n: '29', today: true },
  { k: 'jue', l: 'Jue', n: '30' },
  { k: 'vie', l: 'Vie', n: '01 may' },
];

const SIDE_COLOR = { ok: '#6A9A5E', warn: '#B89A5E', new: '#9C9890' };

function DayCard({ day, slots, active, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: T.w,
        border: `.5px solid ${active ? T.g : hov ? T.s200 : T.s100}`,
        borderRadius: T.r, overflow: 'hidden', cursor: 'pointer',
        transform: hov && !active ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'all .2s',
      }}
    >
      <div style={{ padding: '9px 11px', textAlign: 'center', borderBottom: `.5px solid ${T.s100}`, background: day.today ? 'rgba(184,154,94,.06)' : 'transparent' }}>
        <div style={{ fontSize: 8, letterSpacing: '.1em', textTransform: 'uppercase', color: day.today ? T.g : T.s400 }}>{day.l}</div>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 17, color: day.today ? T.g : T.k, marginTop: 1, lineHeight: 1 }}>{day.n}</div>
      </div>
      {slots.slice(0, 3).map((s, i) => (
        <div key={i} style={{ padding: '6px 8px', borderBottom: `.5px solid ${T.s50}`, borderLeft: `2px solid ${SIDE_COLOR[s.s] || T.s400}` }}>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 8.5, color: T.s400 }}>{s.t}</div>
          <div style={{ fontSize: 10, fontWeight: 500, color: T.k, marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.n}</div>
          <div style={{ fontSize: 9, color: T.s400, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.p}</div>
        </div>
      ))}
      {slots.length === 0 && <div style={{ padding: 10, textAlign: 'center', fontSize: 10, color: T.s200 }}>Sin citas</div>}
    </div>
  );
}

export default function Agenda() {
  const { state, setDay } = useApp();
  const [modal, setModal] = useState(false);
  const activeDay = state.activeDay;
  const dLabel = WEEK.find(d => d.k === activeDay);
  const daySlots = state.agenda[activeDay] || [];

  return (
    <>
      <Header actions={
        <>
          <Button variant="ghost">Vista mensual</Button>
          <Button variant="gold" onClick={() => setModal(true)}>+ Nueva cita</Button>
        </>
      } />

      <div style={{ flex: 1, overflowY: 'auto', padding: '22px 26px' }}>
        {/* Week grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 9, marginBottom: 14 }} className="anim-fade-up">
          {WEEK.map(day => (
            <DayCard
              key={day.k}
              day={day}
              slots={state.agenda[day.k] || []}
              active={activeDay === day.k}
              onClick={() => setDay(day.k)}
            />
          ))}
        </div>

        {/* Detail */}
        <Card className="anim-fade-up anim-delay-2">
          <CardHeader
            title={`${dLabel?.l} ${dLabel?.n} de abril — ${daySlots.length} citas`}
            action="+ Agendar"
            onAction={() => setModal(true)}
          />
          {daySlots.length === 0 && (
            <div style={{ padding: 24, textAlign: 'center', color: T.s400, fontSize: 12 }}>
              Sin citas agendadas para este día
            </div>
          )}
          {daySlots.map((a, i) => (
            <Row key={i}>
              <Avatar initials={a.n.split(' ').map(w => w[0]).join('').slice(0, 2)} />
              <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, color: T.s400, minWidth: 38 }}>{a.t}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12.5, fontWeight: 500, color: T.k }}>{a.n}</div>
                <div style={{ fontSize: 10, color: T.s400, marginTop: 1 }}>{a.p}</div>
              </div>
              <Pill status={a.s} />
            </Row>
          ))}
        </Card>
      </div>

      {modal && <ModalCita onClose={() => setModal(false)} />}
    </>
  );
}
