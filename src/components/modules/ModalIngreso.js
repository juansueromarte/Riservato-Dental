import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal, Button, Input, Select, Textarea, FormRow, FormGrid, FormDivider, Toggle, T } from '../ui';

const PROCS   = ['Ortodoncia','Implante','Blanqueamiento','Endodoncia','Periodoncia','Limpieza','Consulta','Carillas','Extracción'];
const METODOS = ['Efectivo','Tarjeta de crédito','Tarjeta de débito','Transferencia bancaria','Cheque'];
const NCF_TYPES = ['B01 — Crédito Fiscal','B02 — Consumo','B14 — Régimen Especial','B15 — Gubernamental'];

export default function ModalIngreso({ onClose }) {
  const { state, addIngreso } = useApp();
  const [form, setForm] = useState({ pac:'', proc:'', monto:'', st:'ok', metodo:'Efectivo', notas:'', fiscal:false, ncfTipo:'B01 — Crédito Fiscal', rnc:'', razon:'' });
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    const e = {};
    if (!form.pac)           e.pac   = true;
    if (!form.proc)          e.proc  = true;
    if (!form.monto || +form.monto <= 0) e.monto = true;
    if (Object.keys(e).length) { setErrors(e); return; }
    addIngreso({
      pat: form.pac, proc: form.proc, monto: +form.monto,
      st: form.st, fecha: 'Hoy', fiscal: form.fiscal,
      metodo: form.metodo,
      ...(form.fiscal && { ncfTipo: form.ncfTipo, rnc: form.rnc, razon: form.razon }),
    });
    onClose();
  };

  return (
    <Modal
      title="Registrar ingreso"
      sub="Nueva transacción clínica"
      onClose={onClose}
      footer={<><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button variant="gold" onClick={submit}>Registrar ingreso</Button></>}
    >
      <FormRow label="Paciente">
        <Select value={form.pac} onChange={e => set('pac', e.target.value)} error={errors.pac}>
          <option value="">Seleccionar paciente...</option>
          {state.patients.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
        </Select>
      </FormRow>
      <FormRow label="Procedimiento facturado">
        <Select value={form.proc} onChange={e => set('proc', e.target.value)} error={errors.proc}>
          <option value="">Seleccionar...</option>
          {PROCS.map(p => <option key={p}>{p}</option>)}
        </Select>
      </FormRow>
      <FormGrid>
        <FormRow label="Monto (RD$)">
          <Input type="number" placeholder="0.00" value={form.monto} onChange={e => set('monto', e.target.value)} error={errors.monto} />
        </FormRow>
        <FormRow label="Estado de pago">
          <Select value={form.st} onChange={e => set('st', e.target.value)}>
            <option value="ok">Cobrado</option>
            <option value="warn">Pendiente</option>
          </Select>
        </FormRow>
      </FormGrid>

      <FormDivider />

      <Toggle
        label="¿Requiere comprobante fiscal?"
        sub="NCF para persona física o jurídica"
        checked={form.fiscal}
        onChange={() => set('fiscal', !form.fiscal)}
      />

      {form.fiscal && (
        <div className="anim-fade-up" style={{ background: 'rgba(184,154,94,.05)', border: `.5px solid rgba(184,154,94,.2)`, borderRadius: T.rm, padding: '13px 14px', marginBottom: 14 }}>
          <div style={{ fontSize: 8.5, letterSpacing: '.13em', textTransform: 'uppercase', color: T.g, fontWeight: 500, marginBottom: 10 }}>
            Datos del comprobante fiscal
          </div>
          <FormGrid>
            <FormRow label="Tipo de NCF">
              <Select value={form.ncfTipo} onChange={e => set('ncfTipo', e.target.value)}>
                {NCF_TYPES.map(t => <option key={t}>{t}</option>)}
              </Select>
            </FormRow>
            <FormRow label="RNC / Cédula">
              <Input placeholder="000-0000000-0" value={form.rnc} onChange={e => set('rnc', e.target.value)} />
            </FormRow>
          </FormGrid>
          <FormRow label="Nombre o razón social">
            <Input placeholder="Nombre completo o empresa" value={form.razon} onChange={e => set('razon', e.target.value)} />
          </FormRow>
        </div>
      )}

      <FormRow label="Método de pago">
        <Select value={form.metodo} onChange={e => set('metodo', e.target.value)}>
          {METODOS.map(m => <option key={m}>{m}</option>)}
        </Select>
      </FormRow>
      <FormRow label="Notas">
        <Textarea placeholder="Observaciones de la transacción..." value={form.notas} onChange={e => set('notas', e.target.value)} />
      </FormRow>
    </Modal>
  );
}
