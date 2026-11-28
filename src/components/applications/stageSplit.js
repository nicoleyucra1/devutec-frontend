// Reparto del pago por etapas. El estudiante lo puede proponer al postular; cada parte del pago queda en 50 %:
// pago 1 = Descubrimiento + Diseño (40 %) + bolsa de emergencia (10 %) · pago 2 = Desarrollo + Entrega final (50 %).
export const STAGE_NAMES = ['Descubrimiento', 'Diseño', 'Desarrollo', 'Entrega final']
export const STANDARD_SPLIT = [10, 30, 40, 10]
export const PART_TOTALS = [40, 50]
export const MIN_STAGE = 5

export function splitError(split) {
  if (split.some((value) => !Number.isInteger(value) || value < MIN_STAGE)) return `Cada etapa tiene que valer al menos ${MIN_STAGE} %.`
  if (split[0] + split[1] !== PART_TOTALS[0]) return 'Descubrimiento y Diseño tienen que sumar 40 %.'
  if (split[2] + split[3] !== PART_TOTALS[1]) return 'Desarrollo y Entrega final tienen que sumar 50 %.'
  return null
}

export function isStandardSplit(split) {
  return !split || split.every((value, index) => value === STANDARD_SPLIT[index])
}
