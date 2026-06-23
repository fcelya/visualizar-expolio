import type { RegionCode } from './types';

export interface RegionInfo {
  code: RegionCode;
  label: string;
  isForal: boolean;
}

export const REGIONS: RegionInfo[] = [
  { code: 'AND', label: 'Andalucía', isForal: false },
  { code: 'ARA', label: 'Aragón', isForal: false },
  { code: 'AST', label: 'Asturias', isForal: false },
  { code: 'BAL', label: 'Illes Balears', isForal: false },
  { code: 'CAN', label: 'Canarias', isForal: false },
  { code: 'CANT', label: 'Cantabria', isForal: false },
  { code: 'CYL', label: 'Castilla y León', isForal: false },
  { code: 'CLM', label: 'Castilla-La Mancha', isForal: false },
  { code: 'CAT', label: 'Cataluña', isForal: false },
  { code: 'EXT', label: 'Extremadura', isForal: false },
  { code: 'GAL', label: 'Galicia', isForal: false },
  { code: 'MAD', label: 'Comunidad de Madrid', isForal: false },
  { code: 'MUR', label: 'Región de Murcia', isForal: false },
  { code: 'RIO', label: 'La Rioja', isForal: false },
  { code: 'CVA', label: 'Comunitat Valenciana', isForal: false },
  { code: 'CEU', label: 'Ceuta', isForal: false },
  { code: 'MEL', label: 'Melilla', isForal: false },
  { code: 'PV', label: 'País Vasco', isForal: true },
  { code: 'NAV', label: 'Navarra', isForal: true },
];

export function isForalRegion(code: RegionCode): boolean {
  return code === 'PV' || code === 'NAV';
}

export function getRegionLabel(code: RegionCode): string {
  return REGIONS.find((r) => r.code === code)?.label ?? code;
}
