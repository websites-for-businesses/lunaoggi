/**
 * Generates an accurate SVG path for the illuminated portion of the Moon
 * as seen from the Northern Hemisphere:
 * - Waxing (0° < phaseAngle < 180°): right side illuminated
 * - Waning (180° < phaseAngle < 360°): left side illuminated
 * - 0° (New Moon): empty path (dark disk)
 * - 180° (Full Moon): full circle path
 */
export function getMoonLitPath(
  phaseAngle: number,
  cx = 100,
  cy = 100,
  r = 94,
): string {
  const a = ((phaseAngle % 360) + 360) % 360;

  // Nearly New Moon: no direct sunlit crescent path (only subtle earthshine disk)
  if (a < 1.5 || a > 358.5) {
    return '';
  }

  // Nearly Full Moon: full circle
  if (Math.abs(a - 180) < 1.5) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;
  }

  const rad = (a * Math.PI) / 180;
  const rx = Math.max(0.01, Math.abs(Math.cos(rad)) * r);
  const topY = cy - r;
  const bottomY = cy + r;

  if (a < 180) {
    // Waxing: right limb is lit (outer arc from top to bottom with sweep=1)
    // If a < 90 (crescent), terminator curves right (sweep=0 from bottom to top)
    // If a > 90 (gibbous), terminator curves left (sweep=1 from bottom to top)
    const terminatorSweep = a < 90 ? 0 : 1;
    if (Math.abs(a - 90) < 0.35) {
      return `M ${cx} ${topY} A ${r} ${r} 0 0 1 ${cx} ${bottomY} L ${cx} ${topY} Z`;
    }
    return `M ${cx} ${topY} A ${r} ${r} 0 0 1 ${cx} ${bottomY} A ${rx.toFixed(2)} ${r} 0 0 ${terminatorSweep} ${cx} ${topY} Z`;
  }

  // Waning: left limb is lit (outer arc from top to bottom with sweep=0)
  // If a < 270 (gibbous), terminator curves right (sweep=0 from bottom to top)
  // If a > 270 (crescent), terminator curves left (sweep=1 from bottom to top)
  const terminatorSweep = a < 270 ? 0 : 1;
  if (Math.abs(a - 270) < 0.35) {
    return `M ${cx} ${topY} A ${r} ${r} 0 0 0 ${cx} ${bottomY} L ${cx} ${topY} Z`;
  }
  return `M ${cx} ${topY} A ${r} ${r} 0 0 0 ${cx} ${bottomY} A ${rx.toFixed(2)} ${r} 0 0 ${terminatorSweep} ${cx} ${topY} Z`;
}
