# ronin-tower-webgl: source and harness

Live build is served from `main` (`index.html`), GitHub Pages:
https://alielshahed06-gif.github.io/ronin-tower-webgl/

Everything in `_src/` is the working material behind that file. Nothing here is deployed.

## Files
- `build.html` : THE SOURCE. Single self-contained file, WebGL2, no dependencies.
- `shots.mjs` : puppeteer-core screenshot harness (Chrome + SwiftShader).
- `cfg/*.json` : shot configs. `cfgP` hero 4 views, `cfgLive19` same at 430x880 phone width,
  `cfgP18` perf, `cfgK` gait/weight cues, `cfgM2` creature portraits, `cfgLive` live check.
- `ronin-trellis.glb` : the free 14k-tri reference model Ali sent. No rig, no normals,
  one 1.4 MB splat texture. Used only as a proportions reference.

## Deploy (only if asked)
1. Bump `const BUILD=N;` in `build.html`. The phone caches the HTML, so every deploy needs a new number.
2. `cp build.html site/index.html`
3. `GIT_SSH_COMMAND="ssh -i ~/.ssh/ronin_deploy -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o IdentitiesOnly=yes" git push git@github.com:alielshahed06-gif/ronin-tower-webgl.git main:main`
4. Pages takes ~90 s. Poll `curl -s <url>?cb=$RANDOM | grep -o 'const BUILD=[0-9]*'` until it shows the new number, then send the `?v=N` link.

## Harness
`node shots.mjs <file-or-path> <outdir> <cfg.json>` (it prefixes `file://`).
Render from the downloaded live HTML, not the local build, when verifying a deploy.
Eval hooks used in cfgs: `manual=true;paused=true;step(dt);render(dt)`, `heroMesh.count=0`,
`cam.yaw/pitch/dist/ty`, `hero.x/z/yaw/speed/phase/_antT/_setT/_pv`, `foes[i]`, `enterFloor(n)`,
`hitFoe(f,dmg)`, `drawGrass=()=>{}`.

## State at handoff (BUILD 20)
- Hero: procedural skinned mesh, ~7 heads, wide flat kimono sleeves (one panel per arm),
  knee-length pleated skirt with torn hem, open back coat, wrapped scarf collar, katana + saya,
  long tied hair, white crescent crests on back and skirt.
- Perf on SwiftShader proxy: 3.3 ms avg / 7 ms max. BUILD 18 was 2.71/5.4.
- Creature pass (BUILD 17): jointed legs, jaw, glowing eyes, horns, walk/bite, knockback.

## Known gaps
- Kimono is flat colour, no fabric texture.
- Scarf reads as a band, not a cloth mass. Sleeve reads as a flat slab from the side.
- Hair is a topknot plus strands, not a long tied ponytail.
- Open questions Ali never answered: red petals to pale pink/white? retheme tower floors to sky/ground palette?
