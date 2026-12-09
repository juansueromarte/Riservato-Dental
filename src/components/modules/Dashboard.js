import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { KpiCard, Card, CardHeader, Row, Avatar, Pill, SectionLabel, Button, fmt$, T } from '../ui';
import Header from '../layout/Header';
import ModalPaciente from './ModalPaciente';
import ModalCita from './ModalCita';

export default function Dashboard() {
  const { state, navigate, kpis } = useApp();
  const [modal, setModal] = useState(null);

  const todayAppts = state.agenda.mie.slice(0, 4);
  const recentPats = state.patients.slice(0, 4);

  const quickActions = [
    { label: 'Nuevo paciente',   icon: '◈', action: () => setModal('paciente') },
    { label: 'Agendar cita',     icon: '◇', action: () => setModal('cita')     },
    { label: 'Registrar ingreso',icon: '◉', action: () => navigate('finanzas') },
    { label: 'Ver KPIs',         icon: '○', action: () => navigate('finanzas') },
  ];

  return (
    <>
      <Header actions={
        <>
          <Button variant="ghost">Exportar</Button>
          <Button variant="gold" onClick={() => setModal('cita')}>+ Nueva cita</Button>
        </>
      } />

      <div style={{ flex: 1, overflowY: 'auto', padding: '22px 26px' }}>
        {/* KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 11, marginBottom: 20 }}>
          <KpiCard label="Ingresos cobrados"  value={fmt$(kpis.ingresos)} delta="Cobrado este mes"            trend="up" delay={1} />
          <KpiCard label="Pacientes activos"  value={state.patients.length} delta="En el sistema"             trend="up" delay={2} />
          <KpiCard label="Citas agendadas"    value={kpis.totalCitas}        delta="Esta semana"                         delay={3} />
          <KpiCard label="Ticket promedio"    value={fmt$(kpis.ticket)}      delta={kpis.pendiente > 0 ? `${fmt$(kpis.pendiente)} pendiente` : 'Al día'} trend={kpis.pendiente > 0 ? 'dn' : ''} delay={4} />
        </div>

        {/* Two-col */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
          <Card className="anim-fade-up anim-delay-2">
            <CardHeader title="Agenda de hoy" action="Ver todo" onAction={() => navigate('agenda')} />
            {todayAppts.map((a, i) => (
              <Row key={i}>
                <Avatar initials={a.n.split(' ').map(w => w[0]).join('').slice(0, 2)} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 500, color: T.k }}>{a.n}</div>
                  <div style={{ fontSize: 10, color: T.s400, marginTop: 1 }}>{a.p}</div>
                </div>
                <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, color: T.s400, marginRight: 8 }}>{a.t}</span>
                <Pill status={a.s} />
              </Row>
            ))}
          </Card>

          <Card className="anim-fade-up anim-delay-3">
            <CardHeader title="Pacientes recientes" action="Ver CRM" onAction={() => navigate('pacientes')} />
            {recentPats.map(p => (
              <Row key={p.id} onClick={() => navigate('pacientes')}>
                <Avatar initials={p.ini} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 500, color: T.k }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: T.s400, marginTop: 1 }}>{p.proc} · {p.last}</div>
                </div>
                <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 14, color: T.k }}>{fmt$(p.bal)}</span>
              </Row>
            ))}
          </Card>
        </div>

        {/* Quick actions */}
        <SectionLabel className="anim-fade-up anim-delay-4">Acciones rápidas</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
          {quickActions.map((qa, i) => (
            <Card key={i} hoverable onClick={qa.action} style={{ padding: 17, cursor: 'pointer' }}
              className={`anim-scale-in anim-delay-${i + 1}`}>
              <div style={{ fontSize: 18, color: T.g, marginBottom: 9 }}>{qa.icon}</div>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 13, color: T.k, fontWeight: 300 }}>{qa.label}</div>
            </Card>
          ))}
        </div>
      </div>

      {modal === 'paciente' && <ModalPaciente onClose={() => setModal(null)} />}
      {modal === 'cita'     && <ModalCita     onClose={() => setModal(null)} />}
    </>
  );
}
