import type { SourceRef } from './types';

export const SOURCES: SourceRef[] = [
  {
    id: 'boe-cotizaciones-2025',
    publisher: 'BOE',
    title: 'Orden PJC/178/2025 — Bases de cotización Seguridad Social 2025',
    url: 'https://www.boe.es/eli/es/o/2025/02/25/pjc178/con',
    referenceYear: 2025,
    covers: [
      'Tipos de cotización a la Seguridad Social (régimen general, contrato indefinido).',
      'Cotización a cargo de la empresa y del trabajador.',
      'Tope máximo y mínimo de la base de cotización anual.',
      'Tipo medio aplicado por contingencias profesionales (AT/EP).',
    ],
  },
  {
    id: 'aeat-irpf-2025',
    publisher: 'AEAT',
    title: 'Manual práctico de Renta 2025',
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/presentacion.html',
    referenceYear: 2025,
    covers: [
      'Escala general estatal del IRPF y escalas autonómicas por comunidad.',
      'Mínimos personal y familiar (contribuyente, hijos y menores de 3 años).',
      'Reducción por rendimientos del trabajo y gastos deducibles de 2.000 €.',
      'Tipos impositivos aplicables a cada tramo de base liquidable.',
    ],
  },
  {
    id: 'aeat-recaudacion-2024',
    publisher: 'AEAT',
    title: 'Informe Anual de Recaudación Tributaria 2024',
    url: 'https://sede.agenciatributaria.gob.es/Sede/estadisticas/recaudacion-tributaria/informe-anual/ejercicio-2024/resumen.html',
    referenceYear: 2024,
    covers: [
      'Tipo efectivo medio de IVA sobre el consumo de los hogares (~15 %).',
      'Tipo efectivo medio de impuestos especiales sobre el consumo (~3 %).',
    ],
  },
  {
    id: 'igae-cofog-2024',
    publisher: 'IGAE',
    title:
      'Informe COFOG: clasificación funcional del gasto de las AAPP 2020–2024',
    url: 'https://www.igae.pap.hacienda.gob.es/sitios/igae/es-ES/Contabilidad/ContabilidadNacional/Publicaciones/Paginas/iacogof.aspx',
    referenceYear: 2024,
    covers: [
      'Gasto total del conjunto de las administraciones públicas por función (10 divisiones COFOG).',
      'Desglose por grupos COFOG (segundo nivel): educación por nivel, sanidad hospitalaria y ambulatoria, pensiones, intereses de deuda, etc.',
      'Cifras consolidadas de Estado, comunidades autónomas, entidades locales y Seguridad Social, netas de transferencias entre administraciones.',
    ],
  },
];

export function getSourceById(id: string): SourceRef | undefined {
  return SOURCES.find((s) => s.id === id);
}
