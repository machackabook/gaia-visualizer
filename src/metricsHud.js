/** Stage 1454 — living metrics HUD bus for particle field consumption.
 * Session paste remains untouched. No secrets. Document only for living path.
 */
export const METRICS_HUD_STAGE = 1454;

export function consumeParticleMetrics({
  thetaStep = 0,
  branchCost = 0,
  allocationCount = 1,
  lerpAlpha = 0.05,
  geometry = 'torus',
} = {}) {
  return {
    stage: METRICS_HUD_STAGE,
    hudBus: true,
    metrics: {
      thetaStep,
      branchCost,
      allocationCount,
      lerpAlpha,
      geometry,
      effectiveAlpha: lerpAlpha, // living may modulate; session fixed
    },
    pasteRewritten: false,
    secrets: false,
    note: 'HUD bus fidelity: particle field metrics ready for consumption. Session lerp remains 0.05.',
  };
}

export function noteMetricsHud() {
  return {
    stage: METRICS_HUD_STAGE,
    ok: true,
    pasteRewritten: false,
    secrets: false,
    note: 'Living metrics HUD surface. Kernel four-case intact.',
  };
}
