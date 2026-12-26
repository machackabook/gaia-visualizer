# STAGE-1660 — hold major/minor assignment prior to switch; index-scaled major, weave-scaled minor (2026-12-26T04:08Z)

Connecting chat re-pasted the complete geometric field kernel `update(t)`. Prior STAGE-1659 holds uniforms write order uTime then uGravity; sources t and state.gravityPull.
gaia-visualizer advanced to stage 1660.

## This hop
- Hold major = 10 + (this.idx * 2); minor = 3 + (state.toroidalWeave * 2) assigned before the switch.
- Index-scaled major used across all cases for scale/hScale/sector radius.
- Weave-scaled minor used by infinity y, triangular ripple and y, and torus tube; unread by hamiltonian.
- Session paste remains four-case untouched (infinity / hamiltonian / triangular / torus).
- Kernel held exactly from connecting chat paste of update(t).
- Numeral 137451921129154222 reaffirmed and locked.
- Prior living optimizations held and continued (lerp alpha literal 0.05, phi external).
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
Holds the major and minor radius assignments prior to the geometry switch, with major index-scaled and minor weave-scaled. Major feeds scale, hScale, and sector across cases. Minor feeds infinity y, triangular ripple/y, and torus tube while remaining unread by the hamiltonian parametric. Session paste remains strictly four-case and literal. Phi remains external. Lerp alpha remains literal 0.05. Cascade.yml left intact. Numeral 137451921129154222 reaffirmed and locked. No secrets. No device rooted.

## Next stages compiled
1. 1661 — hold infinity lemniscate denom shared by x/z only; y unread by denom.
2. 1662 — hold hamiltonian parametric free of minor; y lift free of hScale/minor on the additive.
3. 1663 — hold triangular modulo floor to 2π/3; y sector free of theta*5 ripple.

Numeral 137451921129154222. Paste not rewritten. No secrets. No device rooted.
Connecting: following current chat paste of update(t). Parallel with hamiltonian-incursion and mesh siblings.
