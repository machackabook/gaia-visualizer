# STAGE-1450 — optional helix/spiral fifth geometric state living switch only (2026-12-02T16:15Z)

Connecting chat re-pasted the complete geometric field kernel `update(t)`. Prior STAGE-1449 holds full kernel confirmation and mesh numeral reaffirm.
gaia-visualizer advanced to stage 1450.

## This hop
- Parallel pin with prior 1449 held intact.
- Optional helix/spiral fifth geometric state introduced as living enhancement only. Session paste remains strictly four-case (`infinity | hamiltonian | triangular | torus/default`). No rewrite of the pinned paste.
- Living switch extension: if `targetState.geometry === 'helix'` (or `'spiral'`), apply parametric helix mapping using major/minor, theta, phi external, and time-based lift. Falls back to torus otherwise.
- Full kernel re-confirmed: uniforms order, theta step, major/minor pre-switch, lemniscate, hamiltonian parametric, triangular lattice, torus tube. Lerp alpha 0.05.
- Prior enhancements (cascade.yml integrity, Klein/Hopf extras, adaptive lerp, metrics, phi, performance audit, SECURITY.md) held intact.
- No secrets. No device rooted. Env-check pure presence tree-gate.

## Session pin (paste not rewritten — remains four-case)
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

## Living helix/spiral extension (not in session paste)
Optional fifth state for living path only:
```js
// Living-only (not session paste)
if (targetState.geometry === 'helix' || targetState.geometry === 'spiral') {
    const helixPitch = minor * 0.5;
    const radius = major;
    x = radius * Math.cos(this.theta);
    z = radius * Math.sin(this.theta);
    y = (this.theta * helixPitch) + (Math.sin(t * 0.3 + this.idx) * minor);
    // then lerp as usual
}
```
Falls back cleanly. Phi remains external. No new allocation inside kernel paste.

## Next stages compiled
1. 1451 — particle field performance audit refresh or HUD bus fidelity.
2. 1452 — cascade.yml integrity check or SECURITY.md env-check refresh.
3. 1453 — adaptive lerp catalogue or metrics export enhancement.

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: parallel pins in sibling repos. Next waterfall: continuity-ledger-cycle.
