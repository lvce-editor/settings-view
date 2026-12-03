export const clamp = (value: number, min: number, max: number): number => {
  if (Number.isNaN(value) || max < min || value < min) {
    return min
  }
  if (value > max) {
    return max
  }
  return value
}
