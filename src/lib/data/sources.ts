import type { SourceRef } from './types';

export const SOURCES: SourceRef[] = [
  {
    id: 'boe-cotizaciones-2025',
    publisher: 'BOE',
    title: 'Orden PJC/178/2025 — Bases de cotización Seguridad Social 2025',
    url: 'https://www.boe.es/eli/es/o/2025/02/25/pjc178/con',
    referenceYear: 2025,
    backs: [
      'socialSecurity.maxAnnualBase',
      'socialSecurity.minAnnualBase',
      'socialSecurity.employer',
      'socialSecurity.employee',
      'socialSecurity.atEpDefaultRate',
    ],
  },
  {
    id: 'aeat-irpf-2025',
    publisher: 'AEAT',
    title: 'Manual Práctico IRPF 2025',
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025.html',
    referenceYear: 2025,
    backs: [
      'irpf.stateScale',
      'irpf.regionalScales',
      'irpf.personalMinimum',
      'irpf.childMinimums',
      'irpf.workIncomeReduction',
      'irpf.otherDeductibleExpenses',
    ],
  },
  {
    id: 'aeat-recaudacion-2024',
    publisher: 'AEAT',
    title: 'Informe Anual de Recaudación Tributaria 2024',
    url: 'https://sede.agenciatributaria.gob.es/Sede/estadisticas/recaudacion-tributaria/informe-anual/ejercicio-2024/resumen.html',
    referenceYear: 2024,
    backs: ['consumption.vatEffectiveRate', 'consumption.exciseEffectiveRate'],
  },
  {
    id: 'igae-cofog-2024',
    publisher: 'IGAE',
    title:
      'Clasificación funcional del gasto de las AAPP (COFOG) 2020-2024',
    url: 'https://www.igae.pap.hacienda.gob.es/sitios/igae/es-ES/Contabilidad/ContabilidadNacional/Publicaciones/Documents/AAPP_A/Funcional%202020-2024.pdf',
    referenceYear: 2024,
    backs: ['spending.total', 'spending.functions', 'spending.subfunctions'],
  },
];

export function getSourceById(id: string): SourceRef | undefined {
  return SOURCES.find((s) => s.id === id);
}
