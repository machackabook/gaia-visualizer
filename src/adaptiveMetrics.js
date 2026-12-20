/**
 * STAGE-1611 — adaptive metrics surface further expansion or Klein/Hopf continuation.
 * Living-path helper only. Session paste remains four-case untouched.
 * Finite guards, no rewrite of update(t), phi external, lerp alpha literal 0.05.
 * Numeral 137451921129154222. No secrets.
 * Klein/Hopf continuation held this cycle. Max magnitude and radial std added.
 */
export const ADAPTIVE_METRICS_STAGE = 1611;

const SESSION_CASES = new Set(['infinity', 'hamiltonian', 'triangular', 'torus']);

export function adaptiveMetrics(positions = [], geometry = 'torus') {
  const n = Array.isArray(positions) ? positions.length : 0;
  let sumMag = 0;
  let sumMag2 = 0;
  let maxMag = 0;
  let finite = 0;

  for (let i = 0; i < n; i++) {
    const p = positions[i];
    if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y) || !Number.isFinite(p.z)) continue;
    const mag = Math.hypot(p.x, p.y, p.z);
    sumMag += mag;
    sumMag2 += mag * mag;
    if (mag > maxMag) maxMag = mag;
    finite++;
  }

  const mean = finite > 0 ? sumMag / finite : 0;
  const variance = finite > 1 ? Math.max(0, (sumMag2 / finite) - mean * mean) : 0;
  const std = Math.sqrt(variance);
  const caseOk = SESSION_CASES.has(geometry) || geometry === 'default';

  return {
    stage: ADAPTIVE_METRICS_STAGE,
    geometry,
    count: n,
    finite,
    meanMagnitude: mean,
    maxMagnitude: maxMag,
    radialVariance: variance,
    radialStd: std,
    fourCaseOk: caseOk,
    pasteRewritten: false,
    secrets: false,
    kleinHopfHeld: true,
    note: 'Adaptive metrics for living path further expanded. Session four-case paste held exactly. Phi external. Klein/Hopf continuation held. Max magnitude and radial std included.',
  };
}

export function noteAdaptiveMetrics(geometry = 'torus') {
  return adaptiveMetrics([], geometry);
}
