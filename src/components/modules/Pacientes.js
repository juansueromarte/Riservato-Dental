import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Card, CardHeader, Row, Avatar, Pill, Button, fmt$, T } from '../ui';
import Header from '../layout/Header';
import ModalPaciente from './ModalPaciente';

function PatientDetail({ patient }) {
  const fields = [
    ['Fecha de nacimiento', patient.dob],
    ['Teléfono', patient.tel],
    ['Correo', patient.email],
    ['Alergias', patient.allergy],
    ['Próxima cita', patient.next],
    ['Estado', <Pill status={patient.st} />],
  ];
  return (
    <div className="anim-scale-in">
      <Card style={{ marginBottom: 12 }}>
        <div style={{ padding: '20px 22px', borderBottom: `.5px solid ${T.s100}`, display: 'flex', alignItems: 'center', gap: 14 }}>
          <Avatar initials={patient.ini} size={46} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 18, color: T.k, fontWeight: 300 }}>{patient.name}</div>
            <div style={{ fontSize: 10, color: T.s400, marginTop: 3, letterSpacing: '.05em' }}>Paciente activo · Nro. {String(patient.id).padStart(4, '0')}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: T.k, fontWeight: 300 }}>{fmt$(patient.bal)}</div>
            <div style={{ fontSize: 9.5, color: T.s400, marginTop: 2 }}>Saldo total</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          {fields.map(([l, v], i) => (
            <div key={i} style={{ padding: '11px 18px', borderBottom: i < 4 ? `.5px solid ${T.s100}` : 'none', borderRight: i % 2 === 0 ? `.5px solid ${T.s100}` : 'none' }}>
              <div style={{ fontSize: 8, letterSpacing: '.13em', textTransform: 'uppercase', color: T.s400, marginBottom: 3 }}>{l}</div>
              <div style={{ fontSize: 12.5, color: T.k }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ padding: '11px 18px', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {[patient.proc, 'Seguro médico'].map(tag => (
            <span key={tag} style={{ fontSize: 9.5, padding: '3px 11px', borderRadius: 20, background: 'rgba(184,154,94,.08)', border: '.5px solid rgba(184,154,94,.22)', color: T.s600 }}>{tag}</span>
          ))}
        </div>
      </Card>

      <Card>
        <CardHeader title="Historial clínico" action="+ Agregar nota" />
        {[['15 abr 2026','Revisión mensual','Dr. Rivera','$0'],['18 mar 2026','Ajuste de arco','Dr. Rivera','$80'],['12 feb 2026','Limpieza y profilaxis','Dra. Castillo','$120']].map(([f,d,dr,a]) => (
          <Row key={f}>
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 9.5, color: T.s400, minWidth: 88 }}>{f}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: T.k }}>{d}</div>
              <div style={{ fontSize: 10, color: T.s400, marginTop: 1 }}>{dr}</div>
            </div>
            <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 13, color: T.k }}>{a}</span>
          </Row>
        ))}
      </Card>
    </div>
  );
}

export default function Pacientes() {
  const { state } = useApp();
  const [selected, setSelected] = useState(state.patients[0]);
  const [modal, setModal] = useState(false);

  return (
    <>
      <Header actions={
        <>
          <Button variant="ghost">Filtrar</Button>
          <Button variant="gold" onClick={() => setModal(true)}>+ Nuevo paciente</Button>
        </>
      } />

      <div style={{ flex: 1, overflowY: 'auto', padding: '22px 26px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '268px 1fr', gap: 14, alignItems: 'start' }}>
          <Card className="anim-fade-up">
            <CardHeader title="Expedientes" />
            {state.patients.map(p => (
              <Row key={p.id} onClick={() => setSelected(p)}>
                <Avatar initials={p.ini} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 500, color: selected?.id === p.id ? T.g : T.k, transition: 'color .2s' }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: T.s400, marginTop: 1 }}>{p.proc} · {p.last}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                  <Pill status={p.st} />
                  <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 11, color: T.s400 }}>{fmt$(p.bal)}</span>
                </div>
              </Row>
            ))}
            <Row onClick={() => setModal(true)}>
              <div style={{ width: '100%', textAlign: 'center', fontSize: 11.5, color: T.g }}>+ Nuevo paciente</div>
            </Row>
          </Card>

          {selected && <PatientDetail patient={selected} />}
        </div>
      </div>

      {modal && <ModalPaciente onClose={() => setModal(false)} />}
    </>
  );
}
