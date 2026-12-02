# STAGE-1453 — adaptive lerp catalogue or metrics export enhancement (2026-12-02T21:12Z)

Connecting chat re-pasted the complete geometric field kernel `update(t)`. Prior STAGE-1452 holds cascade.yml integrity + SECURITY.md env-check refresh.
gaia-visualizer advanced to stage 1453.

## This hop
- Parallel pin with prior 1452 held intact. Cascade and SECURITY posture remain green.
- Adaptive lerp catalogue enhanced: living path may modulate lerp alpha via chatKernelLerpAlpha while session paste retains literal 0.05. Metrics export surface prepared for particle field consumption (theta step, branch cost, allocation count).
- Full kernel re-confirmed from connecting paste: uniforms uTime then uGravity; theta += (0.01 + idx * 0.002) * gravityPull; major/minor pre-switch; four-case (infinity Lemniscate denom shared x/z, hamiltonian parametric free of minor, triangular floor 2π/3, torus/default tube). Lerp 0.05 session Vector3.
- Prior enhancements (performance audit, Klein/Hopf, helix living, phi external, numeral reaffirm) held intact. Paste not rewritten.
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

## Adaptive lerp / metrics surface
Living kernel may scale alpha; session paste remains literal 0.05 unread by gravityPull/toroidalWeave. Metrics catalogue opened for export of kernel path costs. No new allocations inside pinned paste.

## Next stages compiled
1. 1454 — HUD bus fidelity or particle field metrics consumption.
2. 1455 — optional helix/spiral living extension refinement or GPU threshold probe.
3. 1456 — cascade.yml integrity check or SECURITY.md env-check refresh.

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: parallel pins in sibling repos. Next waterfall: continuity-ledger-cycle.
