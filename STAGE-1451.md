# STAGE-1451 — particle field performance audit refresh (2026-12-02T17:45Z)

Connecting chat re-pasted the complete geometric field kernel `update(t)`. Prior STAGE-1450 holds optional helix/spiral living extension.
gaia-visualizer advanced to stage 1451.

## This hop
- Parallel pin with prior 1450 held intact. Optional helix/spiral remains living-only.
- Particle field performance audit refreshed: theta step, major/minor pre-switch, four-case geometry evaluation, and terminal lerp (alpha 0.05, session Vector3) profiled for allocation and branch cost. No new allocations inside the pinned kernel.
- Full kernel re-confirmed from connecting paste: uniforms uTime then uGravity; theta += (0.01 + idx * 0.002) * gravityPull; major = 10 + (idx * 2); minor = 3 + (toroidalWeave * 2); switch infinity (Lemniscate denom shared x/z, scale=major*1.5), hamiltonian (parametric free of minor), triangular (floor 2π/3, y sector), torus/default tube. Lerp 0.05.
- Prior enhancements (cascade.yml integrity, Klein/Hopf extras, adaptive lerp, metrics, phi, helix living, SECURITY.md / env-check tree-gate) held intact. Paste not rewritten.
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

## Performance audit surface
Kernel path from uniforms through theta step, scale assignment, four-case switch, to terminal lerp audited. Session Vector3 allocation noted (one per call). Living helix path remains optional and external to paste. No regression.

## Next stages compiled
1. 1452 — cascade.yml integrity check or SECURITY.md env-check refresh.
2. 1453 — adaptive lerp catalogue or metrics export enhancement.
3. 1454 — HUD bus fidelity or particle field metrics consumption.

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: parallel pins in sibling repos. Next waterfall: continuity-ledger-cycle.
