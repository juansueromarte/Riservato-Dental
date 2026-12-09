export const initialData = {
  patients: [
    { id: 1, ini: 'MF', name: 'María Fernández',  proc: 'Ortodoncia',    last: '15 abr', bal: 1200, st: 'ok',   tel: '+1 809 555 0142', email: 'm.fernandez@email.com', dob: '12/03/1988', allergy: 'Penicilina',  next: '15 mayo 2026' },
    { id: 2, ini: 'CM', name: 'Carlos Méndez',    proc: 'Implantes',     last: '18 abr', bal: 4800, st: 'ok',   tel: '+1 809 555 0198', email: 'c.mendez@email.com',    dob: '05/07/1975', allergy: 'Ninguna',     next: '19 mayo 2026' },
    { id: 3, ini: 'AR', name: 'Ana Rodríguez',    proc: 'Blanqueamiento',last: '22 abr', bal:  650, st: 'warn', tel: '+1 809 555 0267', email: 'a.rodriguez@email.com', dob: '20/11/1990', allergy: 'Látex',       next: '29 mayo 2026' },
    { id: 4, ini: 'LH', name: 'Luis Herrera',     proc: 'Consulta',      last: '29 abr', bal:    0, st: 'new',  tel: '+1 809 555 0354', email: 'l.herrera@email.com',   dob: '14/02/1985', allergy: 'Sin datos',   next: '29 abr 2026'  },
    { id: 5, ini: 'SV', name: 'Sofía Vargas',     proc: 'Endodoncia',    last: '10 abr', bal: 2100, st: 'ok',   tel: '+1 809 555 0412', email: 's.vargas@email.com',    dob: '08/09/1982', allergy: 'Ibuprofeno',  next: '10 mayo 2026' },
    { id: 6, ini: 'JC', name: 'Jorge Castillo',   proc: 'Periodoncia',   last: '5 abr',  bal:  890, st: 'warn', tel: '+1 809 555 0567', email: 'j.castillo@email.com',  dob: '30/06/1978', allergy: 'Ninguna',     next: '5 mayo 2026'  },
  ],
  agenda: {
    lun: [
      { t: '08:00', n: 'Marta León',     p: 'Periodoncia',          s: 'ok'   },
      { t: '10:30', n: 'Julio Reyes',    p: 'Limpieza',             s: 'ok'   },
      { t: '16:00', n: 'Elena Cruz',     p: 'Brackets',             s: 'warn' },
    ],
    mar: [
      { t: '09:00', n: 'Roberto Vega',   p: 'Blanqueamiento',       s: 'ok'   },
      { t: '11:30', n: 'Isabel Mora',    p: 'Consulta',             s: 'new'  },
      { t: '15:00', n: 'Andrés Font',    p: 'Endodoncia',           s: 'warn' },
    ],
    mie: [
      { t: '08:30', n: 'María Fernández',p: 'Ortodoncia · revisión',s: 'ok'   },
      { t: '09:15', n: 'Carlos Méndez',  p: 'Implante · fase 2',   s: 'ok'   },
      { t: '10:00', n: 'Ana Rodríguez',  p: 'Blanqueamiento',       s: 'warn' },
      { t: '11:30', n: 'Luis Herrera',   p: 'Consulta inicial',     s: 'new'  },
      { t: '14:00', n: 'Sofía Vargas',   p: 'Endodoncia · sesión 1',s: 'ok'   },
    ],
    jue: [
      { t: '08:00', n: 'Marta León',     p: 'Periodoncia',          s: 'ok'   },
      { t: '10:30', n: 'Julio Reyes',    p: 'Limpieza',             s: 'ok'   },
      { t: '16:00', n: 'Patricia Lima',  p: 'Revisión',             s: 'warn' },
    ],
    vie: [
      { t: '09:30', n: 'Fernando Díaz',  p: 'Revisión anual',       s: 'ok'   },
      { t: '11:00', n: 'Pilar Santos',   p: 'Carillas',             s: 'new'  },
      { t: '14:00', n: 'Tomás Rueda',    p: 'Extracción',           s: 'ok'   },
    ],
  },
  ingresos: [
    { id: 'FAC-0412', pat: 'María Fernández', proc: 'Ortodoncia',    monto: 1200, st: 'ok',   fecha: '15 abr', fiscal: false },
    { id: 'FAC-0411', pat: 'Carlos Méndez',   proc: 'Implante',      monto: 4800, st: 'ok',   fecha: '18 abr', fiscal: true  },
    { id: 'FAC-0410', pat: 'Sofía Vargas',    proc: 'Endodoncia',    monto: 2100, st: 'ok',   fecha: '10 abr', fiscal: false },
    { id: 'FAC-0409', pat: 'Ana Rodríguez',   proc: 'Blanqueamiento',monto:  650, st: 'warn', fecha: '22 abr', fiscal: true  },
    { id: 'FAC-0408', pat: 'Jorge Castillo',  proc: 'Periodoncia',   monto:  890, st: 'warn', fecha: '5 abr',  fiscal: false },
  ],
  courses: [
    { id: 1, title: 'Implantología avanzada',      sub: 'con guía quirúrgica digital',        instructor: 'Dr. Rivera',    students: 32, dur: '8 módulos · 9.5 hrs', progress: 62, level: 'Avanzado',   color: '#141210' },
    { id: 2, title: 'Ortodoncia digital',           sub: 'y alineadores claros',               instructor: 'Dra. Castillo', students: 28, dur: '6 módulos · 7 hrs',   progress: 71, level: 'Intermedio', color: '#101412' },
    { id: 3, title: 'Endodoncia con microscopio',   sub: 'operatorio de alta precisión',       instructor: 'Dr. Méndez',    students: 19, dur: '7 módulos · 8 hrs',   progress: 46, level: 'Avanzado',   color: '#121014' },
    { id: 4, title: 'Periodoncia clínica',          sub: 'y cirugía plástica periodontal',     instructor: 'Dra. Lima',     students: 24, dur: '5 módulos · 6 hrs',   progress: 88, level: 'Intermedio', color: '#141210' },
    { id: 5, title: 'Odontopediatría',              sub: 'y manejo conductual infantil',       instructor: 'Dr. Vargas',    students: 21, dur: '5 módulos · 5.5 hrs', progress: 33, level: 'Básico',     color: '#101214' },
    { id: 6, title: 'Fotografía clínica dental',    sub: 'composición y edición profesional',  instructor: 'Dra. Torres',   students: 18, dur: '4 módulos · 4 hrs',   progress:  0, level: 'Básico',     color: '#121010' },
  ],
  nextPatientId: 7,
  nextFacId: 413,
};
