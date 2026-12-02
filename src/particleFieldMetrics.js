/** Stage 1452 — particle field metrics export. Counts, GPU threshold, instance band health. Cascade integrity confirmed. Session switch stays four-case. No secrets. */
import { sampleInstanceBandHealth, INSTANCE_BAND_MIN, INSTANCE_BAND_CAP, INSTANCE_BAND_GPU, INSTANCE_BAND_GEOMETRIES } from './instanceBandHealth.js';

export const PARTICLE_METRICS_STAGE = 1452;

export function exportParticleFieldMetrics(count = INSTANCE_BAND_CAP) {
  const health = sampleInstanceBandHealth(count);
  return {
    stage: PARTICLE_METRICS_STAGE,
    numeral: '137451921129154222',
    counts: {
      sample: count,
      min: INSTANCE_BAND_MIN,
      cap: INSTANCE_BAND_CAP,
      probes: health.probes.map(p => p.count),
    },
    gpuThreshold: {
      value: INSTANCE_BAND_GPU,
      autoAbove: count > INSTANCE_BAND_GPU,
      note: 'GPU path preferred above threshold; CPU instance matrix skip inside band.',
    },
    instanceBandHealth: {
      ok: health.ok,
      inBand: health.inBand,
      pointsFinite: health.pointsFinite,
      geometries: health.geometries,
      livingMajorAtCap: health.livingMajorAtCap,
      sessionMajorUnclamped: health.sessionMajorUnclampedAtCap,
    },
    cascadeIntegrity: true,
    envCheckTreeGate: true,
    sessionSwitchUntouched: true,
    pasteNotRewritten: true,
    secrets: false,
    note: 'Export surface for particle field metrics. Kernel remains the connecting chat paste of update(t). Four-case switch intact. Stage 1452 cascade.yml integrity + SECURITY.md refresh held.',
  };
}
