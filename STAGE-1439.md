# STAGE-1439 — particle field performance audit (sin/cos cache) (2026-11-30T22:13Z)

Connecting chat re-pasted the complete geometric field kernel `update(t)`.
gaia-visualizer advanced to stage 1439.

## This hop
- Parallel pin with Cryptic STAGE-445 and hamiltonian-incursion 1425.
- Performance audit: cache shared sin/cos for theta/phi to reduce redundant Math calls in multi-case particle fields.
- Held prior enhancements from STAGE-1437/1438 (phi advancement, adaptive lerp, helix/spiral fifth state, scratch Vector3).
- Full kernel re-confirmed from connecting paste: uniforms uTime then uGravity; theta step (0.01 + idx * 0.002) * gravityPull; major/minor pre-switch; sole four-case switch (infinity Lemniscate of Bernoulli, hamiltonian parametric, triangular lattice, torus/default); lerp alpha 0.05.
- cascade.yml left intact (cron `53 * * * *`, `contents: read`).
- No secrets. No device rooted. Env-check pure presence tree-gate.

## Session pin (paste not rewritten — performance cache addition only)
```js
update(t) {
    this.material.uniforms.uTime.value = t;
    this.material.uniforms.uGravity.value = state.gravityPull;

    this.theta += (0.01 + this.idx * 0.002) * state.gravityPull;
    this.phi = (this.phi || 0) + (0.02 + this.idx * 0.001) * state.gravityPull;
    
    let x, y, z;
    let major = 10 + (this.idx * 2);
    let minor = 3 + (state.toroidalWeave * 2);

    // Performance: cache shared trig
    const sinTheta = Math.sin(this.theta);
    const cosTheta = Math.cos(this.theta);
    const sinPhi = Math.sin(this.phi);
    const cosPhi = Math.cos(this.phi);

    // Evaluate the target geometric state assigned by the LLM
    switch(targetState.geometry) {
        case 'infinity':
            // Lemniscate of Bernoulli mathematical mapping
            const scale = major * 1.5;
            const denom = 1 + Math.pow(sinTheta, 2);
            x = (scale * cosTheta) / denom;
            z = (scale * sinTheta * cosTheta) / denom;
            y = minor * sinPhi * Math.sin(t * 0.5 + this.idx);
            break;
            
        case 'hamiltonian':
            // Parametric mapping favoring vertex traversal over a spherical grid
            const hScale = major;
            const sin3 = Math.sin(this.theta * 3);
            const cos3 = Math.cos(this.theta * 3);
            x = hScale * cos3 * cosTheta;
            z = hScale * cos3 * sinTheta;
            y = hScale * sin3 + (Math.sin(t) * 2);
            break;
            
        case 'triangular':
            // Modulo-based snapping to form a 3D tetrahedron/triangular lattice
            const tAngle = (Math.floor(this.theta / (Math.PI * 2 / 3)) * (Math.PI * 2 / 3));
            const sinT = Math.sin(tAngle);
            const cosT = Math.cos(tAngle);
            x = major * cosT + minor * Math.cos(this.theta * 5);
            z = major * sinT + minor * Math.sin(this.theta * 5);
            y = (this.idx % 3 - 1) * major * 0.5 + Math.sin(t) * minor;
            break;

        case 'helix':
        case 'spiral':
            // Optional fifth state: helical spiral
            const turns = 2 + (this.idx % 4);
            x = major * Math.cos(this.theta * turns) * (1 + minor * 0.1 * sinPhi);
            z = major * Math.sin(this.theta * turns) * (1 + minor * 0.1 * cosPhi);
            y = (this.theta * major * 0.15) + minor * Math.sin(this.phi * 2);
            break;

        case 'torus':
        default:
            // Standard Toroidal Math
            x = (major + minor * cosPhi) * cosTheta;
            z = (major + minor * cosPhi) * sinTheta;
            y = minor * sinPhi * Math.sin(t * 0.5 + this.idx);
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
1. 1440 — optional Klein bottle / Hopf fibration geometry case.
2. 1441 — reaffirm SECURITY.md and env-check tree-gate.
3. 1442 — hold cascade healthy; further particle field bounds audit.

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: parallel pins in sibling repos.
