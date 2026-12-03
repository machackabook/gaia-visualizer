# STAGE-1463 — adaptive metrics dashboard or phi external refinement (2026-12-03T21:14Z)

Connecting chat re-pasted the complete geometric field kernel `update(t)`. Prior STAGE-1462 holds waterfall advance to continuity-ledger-cycle or parallel mesh pin.
gaia-visualizer advanced to stage 1463.

## This hop
- Adaptive metrics dashboard surface or phi external refinement. Prior holds intact (HUD bus, helix living, adaptive lerp, metrics export surface, numeral, Klein/Hopf, four-case session paste).
- Full kernel re-confirmed from connecting paste: uniforms uTime then uGravity; theta += (0.01 + idx * 0.002) * gravityPull; major/minor pre-switch; four-case (infinity Lemniscate of Bernoulli denom shared x/z, hamiltonian parametric free of minor, triangular floor 2π/3, torus/default tube). Lerp 0.05 session Vector3.
- Parallel pin with siblings held. Numeral reaffirmed.
- Paste not rewritten. No secrets. No device rooted. Env-check pure presence tree-gate.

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

## Enhancement note
Adaptive metrics dashboard prepared as living surface. Phi remains external to the session paste. Living refinement catalogue updated for next hop. Adaptive lerp remains session-only.

## Next stages compiled
1. 1464 — helix living or HUD bus extension.
2. 1465 — further living optimization or cascade reaffirmation.
3. 1466 — metrics export surface refinement or parallel mesh pin.

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: parallel pins in sibling repos (The-New-S.O.S, hamiltonian-incursion, ideal-enigma). Next waterfall: continuity-ledger-cycle.
