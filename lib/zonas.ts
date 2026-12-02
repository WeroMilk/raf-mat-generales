import { getCctNumeroRegex } from "./raf-config";

/**
 * Mapeo escuela → zona. Poblar cuando se conozca la asignación.
 */
const ESCUELA_A_ZONA: Record<number, number> = {
  4: 7003,
  5: 7003,
  10: 7003,
  35: 7003,
  7: 7004,
  17: 7004,
  25: 7004,
  32: 7004,
  2: 7005,
  22: 7005,
  31: 7005,
  45: 7005,
  33: 7005,
  28: 7009,
  37: 7009,
  43: 7009,
  3: 7010,
  12: 7010,
  21: 7010,
  40: 7010,
  29: 7011,
  34: 7011,
  14: 7011,
};

/** Extrae el número de escuela del CCT */
export function getNumeroEscuela(cct: string): number | null {
  const match = cct.match(getCctNumeroRegex());
  if (!match) return null;
  const num = parseInt(match[1], 10);
  return num > 0 ? num : null;
}

/** Obtiene la zona de una escuela por su CCT. Devuelve null si no hay mapeo. */
export function getZonaFromCct(cct: string): number | null {
  const num = getNumeroEscuela(cct);
  if (num == null) return null;
  return ESCUELA_A_ZONA[num] ?? null;
}

/** Solo zonas que tienen escuelas asignadas (del mapeo) */
export const ZONAS_DISPONIBLES = [...new Set(Object.values(ESCUELA_A_ZONA))].sort((a, b) => a - b);
