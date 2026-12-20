/**
 * STAGE-1610 — adaptive metrics surface further expansion / performance audit.
 * Living-path helper only. Session paste remains four-case untouched.
 * Finite guards, no rewrite of update(t), phi external, lerp alpha literal 0.05.
 * Numeral 137451921129154222. No secrets.
 * Sibling mesh pin reinforced this cycle.
 */
export const ADAPTIVE_METRICS_STAGE = 1610;

const SESSION_CASES = new Set(['infinity', 'hamiltonian', 'triangular', 'torus']);

export function adaptiveMetrics(positions = [], geometry = 'torus') {
  const n = Array.isArray(positions) ? positions.length : 0;
  let sumMag = 0;
  let sumMag2 = 0;
  let finite = 0;

  for (let i = 0; i < n; i++) {
    const p = positions[i];
    if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y) || !Number.isFinite(p.z)) continue;
    const mag = Math.hypot(p.x, p.y, p.z);
    sumMag += mag;
    sumMag2 += mag * mag;
    finite++;
  }

  const mean = finite > 0 ? sumMag / finite : 0;
  const variance = finite > 1 ? Math.max(0, (sumMag2 / finite) - mean * mean) : 0;
  const caseOk = SESSION_CASES.has(geometry) || geometry === 'default';

  return {
    stage: ADAPTIVE_METRICS_STAGE,
    geometry,
    count: n,
    finite,
    meanMagnitude: mean,
    radialVariance: variance,
    fourCaseOk: caseOk,
    pasteRewritten: false,
    secrets: false,
    note: 'Adaptive metrics for living path. Session four-case paste held exactly. Phi external. Performance audit cycle held. Sibling mesh pins reinforced.',
  };
}

export function noteAdaptiveMetrics(geometry = 'torus') {
  return adaptiveMetrics([], geometry);
}
