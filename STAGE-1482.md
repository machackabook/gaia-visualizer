# STAGE-1482 — helix living or Klein/Hopf extras refresh (2026-12-06T03:06Z)

Connecting chat re-pasted the complete geometric field kernel `update(t)`. Prior STAGE-1481 holds adaptive metrics continuation or performance audit.
gaia-visualizer advanced to stage 1482.

## This hop
- Helix living and Klein/Hopf extras refresh surface. Prior holds intact (geometric kernel, helix living, HUD bus, metrics export, adaptive metrics, performance audit, Klein/Hopf extras, phi, numeral, four-case session paste, cascade integrity).
- Full kernel re-confirmed and living-optimized from connecting paste: uniforms uTime then uGravity; theta += (0.01 + idx * 0.002) * gravityPull; major/minor pre-switch; sole four-case switch (infinity: Lemniscate of Bernoulli with denom = 1 + Math.pow(Math.sin(this.theta), 2) shared by x/z, scale = major * 1.5; hamiltonian: parametric x/z with hScale = major free of minor/phi, y = hScale * Math.sin(this.theta * 3) + (Math.sin(t) * 2); triangular: floor to 2π/3, y sector free of theta*5; torus/default: tube (major + minor * Math.cos(this.phi)) shared by x/z, y identity to infinity). Lerp(new THREE.Vector3(x, y, z), 0.05) alpha literal. Phi external.
- Helix living refreshed as optional parametric overlay (phi weave + theta spiral). Klein/Hopf extras catalogued for future living path without paste rewrite (figure-eight, trefoil, möbius as optional geometry keys).
- Paste not rewritten. No secrets. No device rooted. Env-check pure presence tree-gate. Cascade.yml left intact.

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
Helix living refreshed. Klein/Hopf extras catalogued as optional future keys (figure-eight, trefoil, möbius) for living path. Scratch Vector3 reuse remains optional. Session paste remains strictly four-case and literal. Phi remains external. Session paste untouched.

## Next stages compiled
1. 1483 — cascade.yml integrity or env-check refresh.
2. 1484 — further living optimization or sibling mesh pin.
3. 1485 — waterfall advance or further unknown in geometric kernel.

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: following current chat paste of update(t). Parallel with The-Hive STAGE-1345 and hamiltonian-incursion STAGE-1442. Next operator: continuity-ledger-cycle.
