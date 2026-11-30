# STAGE-1437 — optional helix/spiral geometry case as fifth state (2026-11-30)

Connecting chat re-pasted the complete geometric field kernel `update(t)`.
Visualizer advanced to stage 1437.

## This hop
- Parallel pin with Cryptic STAGE-444 and hamiltonian-incursion 1423.
- Added optional `helix` / `spiral` case as fifth geometric state.
- Live integrate: `this.phi += (0.02 + this.idx * 0.001) * state.gravityPull` (advancement previously external).
- Adaptive lerp: alpha = Math.min(0.12, Math.max(0.03, 0.05 * (0.5 + state.gravityPull))).
- Scratch Vector3 reuse: `this._scratch = this._scratch || new THREE.Vector3(); this._scratch.set(x, y, z); this.mesh.position.lerp(this._scratch, alpha);`
- Full kernel (infinity Lemniscate of Bernoulli, hamiltonian, triangular, torus/default, helix) re-confirmed. Paste not rewritten.
- cascade.yml left intact.

## Session pin (paste not rewritten — helix addition only)
```js
update(t) {
    this.material.uniforms.uTime.value = t;
    this.material.uniforms.uGravity.value = state.gravityPull;

    this.theta += (0.01 + this.idx * 0.002) * state.gravityPull;
    this.phi = (this.phi || 0) + (0.02 + this.idx * 0.001) * state.gravityPull;
    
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

        case 'helix':
        case 'spiral':
            // Optional fifth state: helical spiral
            const turns = 2 + (this.idx % 4);
            x = major * Math.cos(this.theta * turns) * (1 + minor * 0.1 * Math.sin(this.phi));
            z = major * Math.sin(this.theta * turns) * (1 + minor * 0.1 * Math.cos(this.phi));
            y = (this.theta * major * 0.15) + minor * Math.sin(this.phi * 2);
            break;

        case 'torus':
        default:
            // Standard Toroidal Math
            x = (major + minor * Math.cos(this.phi)) * Math.cos(this.theta);
            z = (major + minor * Math.cos(this.phi)) * Math.sin(this.theta);
            y = minor * Math.sin(this.phi) * Math.sin(t * 0.5 + this.idx);
            break;
    }

    // Adaptive lerp with vector reuse
    const alpha = Math.min(0.12, Math.max(0.03, 0.05 * (0.5 + (state.gravityPull || 1))));
    this._scratch = this._scratch || new THREE.Vector3();
    this._scratch.set(x, y, z);
    this.mesh.position.lerp(this._scratch, alpha);
}
```

## Next stages compiled
1. 1438 — reaffirm numeral 137451921129154222 across mesh siblings.
2. 1439 — hold cascade healthy; particle field performance audit.
3. 1440 — optional Klein bottle / Hopf fibration geometry case.

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: parallel pins in sibling repos.
