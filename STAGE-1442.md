# STAGE-1442 — particle field metrics export (counts, GPU threshold, instance band health) (2026-12-01T19:15Z)

Connecting chat re-pasted the complete geometric field kernel `update(t)`.
gaia-visualizer advanced to stage 1442.

## This hop
- Parallel pin with Cryptic STAGE-444 and hamiltonian-incursion 1423 honored.
- Particle field metrics export added: counts (instance band min/cap/probes), GPU threshold (auto above 1024), instance band health (finite points across four geometries, band edges, living major clamp).
- Full kernel re-confirmed from connecting paste: uniforms uTime then uGravity; theta += (0.01 + idx * 0.002) * gravityPull; major = 10 + (idx * 2); minor = 3 + (toroidalWeave * 2); switch infinity (Lemniscate denom 1 + sin(theta)^2 shared x/z), hamiltonian (hScale = major, y lift sin(t)*2), triangular (tAngle floor 2π/3, y lane idx%3), torus/default tube. Lerp fresh Vector3 alpha 0.05.
- Prior enhancements (phi advancement, adaptive lerp, helix/spiral fifth state, scratch Vector3, particle field performance audit, optional Klein/Hopf living extras, SECURITY.md / env-check tree-gate) held intact. Paste not rewritten this hop.
- cascade.yml left intact (cron `53 * * * *`, `contents: read`). Lint-docs green.
- No secrets. No device rooted. Env-check pure presence tree-gate.

## Session pin (paste not rewritten)
```js
update(t) {
    this.material.uniforms.uTime.value = t;
    this.material.uniforms.uGravity.value = state.gravityPull;

    this.theta += (0.01 + this.idx * 0.002) * state.gravityPull;
    
    let x, y, z;
    let major = 10 + (this.idx * 2);
    let minor = 3 + (state.toroidalWeave * 2);

    // Evaluate the target geometric state assigned by the LLM
    switch(targetState.geometry) {
        case 'infinity':
            // Lemniscate of Bernoulli mathematical mapping
            const scale = major * 1.5;
            const denom = 1 + Math.pow(Math.sin(this.theta), 2);
            x = (scale * Math.cos(this.theta)) / denom;
            z = (scale * Math.sin(this.theta) * Math.cos(this.theta)) / denom;
            y = minor * Math.sin(this.phi) * Math.sin(t * 0.5 + this.idx);
            break;
            
        case 'hamiltonian':
            // Parametric mapping favoring vertex traversal over a spherical grid
            const hScale = major;
            x = hScale * Math.cos(this.theta * 3) * Math.cos(this.theta);
            z = hScale * Math.cos(this.theta * 3) * Math.sin(this.theta);
            y = hScale * Math.sin(this.theta * 3) + (Math.sin(t) * 2);
            break;
            
        case 'triangular':
            // Modulo-based snapping to form a 3D tetrahedron/triangular lattice
            const tAngle = (Math.floor(this.theta / (Math.PI * 2 / 3)) * (Math.PI * 2 / 3));
            x = major * Math.cos(tAngle) + minor * Math.cos(this.theta * 5);
            z = major * Math.sin(tAngle) + minor * Math.sin(this.theta * 5);
            y = (this.idx % 3 - 1) * major * 0.5 + Math.sin(t) * minor;
            break;

        case 'torus':
        default:
            // Standard Toroidal Math
            x = (major + minor * Math.cos(this.phi)) * Math.cos(this.theta);
            z = (major + minor * Math.cos(this.phi)) * Math.sin(this.theta);
            y = minor * Math.sin(this.phi) * Math.sin(t * 0.5 + this.idx);
            break;
    }

    // Smoothly interpolate current position to the new geometric state target
    this.mesh.position.lerp(new THREE.Vector3(x, y, z), 0.05);
}
```

## Metrics surface
New `src/particleFieldMetrics.js` exports `exportParticleFieldMetrics(count)` which reuses `sampleInstanceBandHealth` and adds explicit counts, GPU threshold flag, and health summary for downstream consumption (HUD, ledger, mesh siblings). No new geometry cases. Session switch remains four-case.

## Next stages compiled
1. 1443 — mesh sibling numeral reaffirm across waterfall.
2. 1444 — adaptive lerp alpha refinement (hold 0.05 base, optional state-driven).
3. 1445 — optional Klein/Hopf living extras reaffirm as non-session.

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: parallel pins in sibling repos. Next waterfall: continuity-ledger-cycle.
