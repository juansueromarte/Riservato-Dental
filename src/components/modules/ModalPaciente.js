import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal, Button, Input, Select, Textarea, FormRow, FormGrid } from '../ui';

const PROCS = ['Ortodoncia','Implantes','Blanqueamiento','Endodoncia','Periodoncia','Consulta','Limpieza','Carillas','Extracción'];

export default function ModalPaciente({ onClose }) {
  const { addPatient } = useApp();
  const [form, setForm] = useState({ name:'', dob:'', tel:'', email:'', proc:'', allergy:'', notas:'' });
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    const e = {};
    if (!form.name) e.name = true;
    if (!form.proc) e.proc = true;
    if (Object.keys(e).length) { setErrors(e); return; }
    addPatient(form);
    onClose();
  };

  return (
    <Modal
      title="Nuevo paciente"
      sub="Registro en el sistema clínico"
      onClose={onClose}
      footer={<><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button variant="gold" onClick={submit}>Guardar paciente</Button></>}
    >
      <FormGrid>
        <FormRow label="Nombre completo">
          <Input placeholder="Nombre y apellido" value={form.name} onChange={e => set('name', e.target.value)} error={errors.name} />
        </FormRow>
        <FormRow label="Fecha de nacimiento">
          <Input placeholder="DD/MM/AAAA" value={form.dob} onChange={e => set('dob', e.target.value)} />
        </FormRow>
      </FormGrid>
      <FormGrid>
        <FormRow label="Teléfono">
          <Input placeholder="+1 809 000 0000" value={form.tel} onChange={e => set('tel', e.target.value)} />
        </FormRow>
        <FormRow label="Correo electrónico">
          <Input placeholder="correo@email.com" value={form.email} onChange={e => set('email', e.target.value)} />
        </FormRow>
      </FormGrid>
      <FormRow label="Procedimiento principal">
        <Select value={form.proc} onChange={e => set('proc', e.target.value)} error={errors.proc}>
          <option value="">Seleccionar...</option>
          {PROCS.map(p => <option key={p}>{p}</option>)}
        </Select>
      </FormRow>
      <FormRow label="Alergias conocidas">
        <Input placeholder="Ninguna / Penicilina / Látex..." value={form.allergy} onChange={e => set('allergy', e.target.value)} />
      </FormRow>
      <FormRow label="Notas iniciales">
        <Textarea placeholder="Observaciones del primer contacto..." value={form.notas} onChange={e => set('notas', e.target.value)} />
      </FormRow>
    </Modal>
  );
}
