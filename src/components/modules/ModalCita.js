import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal, Button, Select, Textarea, FormRow, FormGrid } from '../ui';

const HORAS = ['07:00','07:30','08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30','12:00','14:00','14:30','15:00','15:30','16:00','16:30','17:00'];
const PROCS = ['Ortodoncia · revisión','Implante · fase 2','Blanqueamiento profesional','Endodoncia · sesión 1','Periodoncia','Limpieza y profilaxis','Consulta inicial','Revisión de brackets','Carillas','Extracción'];
const DIAS  = [{ k:'lun',l:'Lunes 27 abr'},{ k:'mar',l:'Martes 28 abr'},{ k:'mie',l:'Miércoles 29 abr'},{ k:'jue',l:'Jueves 30 abr'},{ k:'vie',l:'Viernes 01 may'}];

export default function ModalCita({ onClose }) {
  const { state, addAppointment, navigate, setDay } = useApp();
  const [form, setForm] = useState({ pac:'', dia:'mie', hora:'08:00', proc:'', st:'ok', notas:'' });
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    const e = {};
    if (!form.pac)  e.pac  = true;
    if (!form.proc) e.proc = true;
    if (Object.keys(e).length) { setErrors(e); return; }
    addAppointment(form.dia, { t: form.hora, n: form.pac, p: form.proc, s: form.st });
    setDay(form.dia);
    onClose();
    navigate('agenda');
  };

  return (
    <Modal
      title="Agendar cita"
      sub="Nueva cita en el sistema"
      onClose={onClose}
      footer={<><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button variant="gold" onClick={submit}>Confirmar cita</Button></>}
    >
      <FormRow label="Paciente">
        <Select value={form.pac} onChange={e => set('pac', e.target.value)} error={errors.pac}>
          <option value="">Seleccionar paciente...</option>
          {state.patients.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
        </Select>
      </FormRow>
      <FormGrid>
        <FormRow label="Día">
          <Select value={form.dia} onChange={e => set('dia', e.target.value)}>
            {DIAS.map(d => <option key={d.k} value={d.k}>{d.l}</option>)}
          </Select>
        </FormRow>
        <FormRow label="Hora">
          <Select value={form.hora} onChange={e => set('hora', e.target.value)}>
            {HORAS.map(h => <option key={h}>{h}</option>)}
          </Select>
        </FormRow>
      </FormGrid>
      <FormRow label="Procedimiento">
        <Select value={form.proc} onChange={e => set('proc', e.target.value)} error={errors.proc}>
          <option value="">Seleccionar...</option>
          {PROCS.map(p => <option key={p}>{p}</option>)}
        </Select>
      </FormRow>
      <FormRow label="Estado inicial">
        <Select value={form.st} onChange={e => set('st', e.target.value)}>
          <option value="ok">Confirmada</option>
          <option value="warn">Pendiente de confirmar</option>
          <option value="new">Nueva</option>
        </Select>
      </FormRow>
      <FormRow label="Notas">
        <Textarea placeholder="Instrucciones especiales, preparación..." value={form.notas} onChange={e => set('notas', e.target.value)} />
      </FormRow>
    </Modal>
  );
}
