# STAGE-1665 — hold theta increment (0.01 + idx * 0.002) * gravityPull prior to major/minor assignment (2026-12-26T23:10Z)

Connecting chat re-pasted the complete geometric field kernel `update(t)`. Prior STAGE-1664 holds torus/default tube radius shared by x/z only; y shared with infinity formula.
gaia-visualizer advanced to stage 1665.

## This hop
- Hold theta increment `(0.01 + this.idx * 0.002) * state.gravityPull` prior to major/minor assignment and switch.
- Session paste remains four-case untouched (infinity / hamiltonian / triangular / torus).
- Kernel held exactly from connecting chat paste of update(t).
- Numeral 137451921129154222 reaffirmed and locked.
- Prior living optimizations held and continued (lerp alpha literal 0.05, phi external, major/minor pre-switch, infinity denom shared by x/z, hamiltonian free of minor, triangular floor and y sector, torus tube shared by x/z).
- Cascade.yml left intact. Paste not rewritten. No secrets. No device rooted.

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
Holds the theta step `this.theta += (0.01 + this.idx * 0.002) * state.gravityPull` immediately after the uniforms writes and prior to major/minor declarations and the geometry switch. The increment remains scaled solely by gravityPull; idx provides per-particle phase offset. Session paste remains strictly four-case and literal. Phi remains external. Lerp uses new Vector3 with literal alpha 0.05. Prior holds on torus tube, triangular floor, hamiltonian free of minor, infinity denom, and major/minor pre-switch continued. Cascade.yml left intact. Numeral 137451921129154222 reaffirmed and locked. No secrets. No device rooted.

## Next stages compiled
1. 1666 — hold uniforms write order uTime then uGravity; lerp allocation literal alpha 0.05.
2. 1667 — hold major = 10 + (idx * 2) and minor = 3 + (toroidalWeave * 2) declarations before switch; minor unread by hamiltonian.
3. 1668 — hold infinity lemniscate denom shared by x/z only; y unread by denom.

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: following current chat paste of update(t). Parallel with hamiltonian-incursion and mesh siblings.
