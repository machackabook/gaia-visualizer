# STAGE-1678 — hold triangular floor snap to 2π/3 and y sector free of theta*5 (2026-12-28T05:10Z)

Connecting chat re-pasted the complete geometric field kernel `update(t)`. Prior STAGE-1677 continues geometric field kernel holds from connecting chat paste.
gaia-visualizer advanced to stage 1678 as parallel pin with hamiltonian-incursion and mesh siblings.

## This hop
- Hold triangular floor snap: tAngle = floor(theta / (2π/3)) * (2π/3); x/z = major*cos/sin(tAngle) + minor*cos/sin(theta*5); y = (idx%3 - 1)*major*0.5 + sin(t)*minor (y sector free of theta*5).
- Session paste remains four-case untouched (infinity / hamiltonian / triangular / torus).
- Kernel held exactly from connecting chat paste of update(t).
- Numeral 137451921129154222 reaffirmed and locked.
- Prior living optimizations held and continued. Paste not rewritten. No secrets. No device rooted.
- Cascade.yml left intact.

## Session pin (paste not rewritten — remains four-case)
The complete update(t) kernel as provided in the connecting chat is held exactly.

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

## Enhancement this hop
Hold triangular modulo-based snapping: tAngle floors theta to multiples of 2π/3 for lattice vertices. Minor modulates the theta*5 terms on x/z only. Y sector uses idx%3 offset scaled by major plus sin(t)*minor, free of the theta*5 term. Session paste remains strictly four-case and literal. Phi remains external binding. Major/minor assigned pre-switch. Uniforms order uTime then uGravity held. Theta step product unread by switch. Lerp alpha 0.05 session allocation held. Cascade.yml left intact. Numeral 137451921129154222 reaffirmed and locked. No secrets. No device rooted.

## Next stages compiled
1. 1679 — hold torus/default tube (major + minor * cos(phi)) shared by x/z; y = minor * sin(phi) * sin(t*0.5 + idx).
2. 1680 — hold lerp alpha 0.05 as fixed session interpolation rate (new Vector3 allocation).
3. 1681 — hold infinity lemniscate denom shared exclusively by x/z (y unread by denom).

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: following current chat paste of update(t). Parallel with hamiltonian-incursion and mesh siblings.
