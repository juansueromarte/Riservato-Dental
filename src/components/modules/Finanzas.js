import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { KpiCard, Card, CardHeader, Row, Pill, Button, fmt$, T } from '../ui';
import Header from '../layout/Header';
import ModalIngreso from './ModalIngreso';

function InvoiceDetail({ inv }) {
  return (
    <Card className="anim-scale-in">
      <div style={{ padding: '20px 22px', borderBottom: `.5px solid ${T.s100}`, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 8.5, letterSpacing: '.18em', textTransform: 'uppercase', color: T.g, marginBottom: 6 }}>Riservato Dental System</div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, color: T.k, fontWeight: 300 }}>Factura</div>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, color: T.s400, marginTop: 4 }}>{inv.id} · Emitida {inv.fecha} abr 2026</div>
        </div>
        <Pill status={inv.st} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: `.5px solid ${T.s100}` }}>
        {[['Paciente', inv.pat], ['Procedimiento', inv.proc]].map(([l, v], i) => (
          <div key={i} style={{ padding: '12px 18px', borderRight: i === 0 ? `.5px solid ${T.s100}` : 'none' }}>
            <div style={{ fontSize: 8, letterSpacing: '.13em', textTransform: 'uppercase', color: T.s400, marginBottom: 3 }}>{l}</div>
            <div style={{ fontSize: 13, color: T.k }}>{v}</div>
          </div>
        ))}
      </div>

      {inv.fiscal && (
        <div style={{ padding: '10px 18px', borderBottom: `.5px solid ${T.s100}`, background: 'rgba(184,154,94,.03)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 8.5, letterSpacing: '.08em', textTransform: 'uppercase', padding: '2px 9px', borderRadius: 20, background: 'rgba(60,90,140,.08)', color: '#2A4A8A', border: '.5px solid rgba(60,90,140,.2)' }}>Comprobante fiscal</span>
          {inv.ncfTipo && <span style={{ fontSize: 10, color: T.s400 }}>{inv.ncfTipo}</span>}
          {inv.rnc && <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, color: T.s400 }}>{inv.rnc}</span>}
        </div>
      )}

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>{['Descripción','Cant.','P. Unit.','Total'].map(h => (
            <th key={h} style={{ fontSize: 8.5, letterSpacing: '.12em', textTransform: 'uppercase', color: T.s400, padding: '9px 18px', textAlign: 'left', borderBottom: `.5px solid ${T.s100}`, fontWeight: 500 }}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {[['Consulta y diagnóstico','1','$80','$80'],['Procedimiento principal','1',fmt$(inv.monto),fmt$(inv.monto)],['Materiales clínicos','1','$120','$120']].map(([d,c,p,t], i) => (
            <tr key={i}>
              <td style={{ fontSize: 12, color: T.k,   padding: '10px 18px', borderBottom: `.5px solid ${T.s50}` }}>{d}</td>
              <td style={{ fontSize: 12, color: T.s400, padding: '10px 18px', borderBottom: `.5px solid ${T.s50}` }}>{c}</td>
              <td style={{ fontSize: 12, color: T.s400, padding: '10px 18px', borderBottom: `.5px solid ${T.s50}` }}>{p}</td>
              <td style={{ fontSize: 12, color: T.k,   padding: '10px 18px', borderBottom: `.5px solid ${T.s50}` }}>{t}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 9, letterSpacing: '.14em', textTransform: 'uppercase', color: T.s400 }}>Total facturado</span>
        <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 24, color: T.k, fontWeight: 300 }}>{fmt$(inv.monto)}</span>
      </div>
    </Card>
  );
}

export default function Finanzas() {
  const { state, kpis } = useApp();
  const [modal, setModal] = useState(false);
  const [selected, setSelected] = useState(state.ingresos[0]);

  const currentSelected = state.ingresos.find(i => i.id === selected?.id) || state.ingresos[0];

  return (
    <>
      <Header actions={
        <>
          <Button variant="ghost">Exportar PDF</Button>
          <Button variant="gold" onClick={() => setModal(true)}>+ Registrar ingreso</Button>
        </>
      } />

      <div style={{ flex: 1, overflowY: 'auto', padding: '22px 26px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 11, marginBottom: 20 }}>
          <KpiCard label="Ingresos cobrados"   value={fmt$(kpis.ingresos)}  delta="Cobrado este mes"        trend="up" delay={1} />
          <KpiCard label="Pendiente de cobro"  value={fmt$(kpis.pendiente)} delta="Facturas abiertas"       trend={kpis.pendiente > 0 ? 'dn' : ''} delay={2} />
          <KpiCard label="Ticket promedio"     value={fmt$(kpis.ticket)}    delta="Por transacción"                    delay={3} />
          <KpiCard label="Registros"           value={state.ingresos.length} delta={`${kpis.fiscales} con comprobante fiscal`} delay={4} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 14 }}>
          <Card className="anim-fade-up anim-delay-2">
            <CardHeader title="Registro de ingresos" action="+ Nuevo" onAction={() => setModal(true)} />
            {state.ingresos.map(inv => (
              <Row key={inv.id} onClick={() => setSelected(inv)}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 500, color: currentSelected?.id === inv.id ? T.g : T.k, transition: 'color .2s' }}>{inv.pat}</div>
                  <div style={{ fontSize: 10, color: T.s400, marginTop: 1 }}>
                    <span style={{ fontFamily: "'DM Mono',monospace" }}>{inv.id}</span> · {inv.proc}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                  {inv.fiscal && (
                    <span style={{ fontSize: 7.5, letterSpacing: '.06em', textTransform: 'uppercase', padding: '1px 6px', borderRadius: 20, background: 'rgba(60,90,140,.08)', color: '#2A4A8A', border: '.5px solid rgba(60,90,140,.18)' }}>Fiscal</span>
                  )}
                  <Pill status={inv.st} />
                  <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 13, color: T.k }}>{fmt$(inv.monto)}</span>
                </div>
              </Row>
            ))}
          </Card>

          {currentSelected && <InvoiceDetail inv={currentSelected} />}
        </div>
      </div>

      {modal && <ModalIngreso onClose={() => setModal(false)} />}
    </>
  );
}
