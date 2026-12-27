# Asset credits and licenses

## Protagonist — Grab3D Man Base Mesh (rigged)
- License: the source page offers a free download, but a clear CC0/commercial-use grant has not been independently verified. Treat the asset as externally sourced; do not claim it is CC0.
- Direct GLB: Hosted project asset (source: https://grab3d.com/models/characters/man-base-character/)
- Model and license details: https://grab3d.com/models/characters/man-base-character/
- The game loads this GLB at runtime from Grab3D. The binary is externally hosted, not copied into this repository.
- The asset is a neutral base character with a skeleton and walk/run clips. It is not the finished custom protagonist; clothing, face/hair styling, and additional facial/acting animation remain to be produced.

## Runtime
- Three.js 0.170.0 — MIT License.

## Relaxed idle animation — KinemIQ / Quaternius Universal Animation Library
- Animation: `Idle_relaxed.glb` from KinemIQ's 35-animation CC0 pack.
- License: CC0 1.0; free for commercial use and modification.
- Source pack: https://github.com/Kinemiq/free-game-animations/releases/tag/v1.0
- Individual animation page: https://kinemiq.app/animations/idle-relaxed/
- The animation is retargeted at runtime to the protagonist's rig; the original walk/run clips remain on the protagonist model.

## Uncle Ravi NPC\n- Uses a second skinned instance of the same free base humanoid mesh, with a shopkeeper waistcoat, grey hair, beard, glasses, procedural finger geometry, idle gestures and dialogue mouth movement.\n- This is a separate animated NPC instance, but not yet a unique bespoke head/body sculpt. A genuinely distinct high-fidelity free model is still required for the final character pass.\n\n## Runtime stack
- Vite 6 — production bundling and local development.
- Rapier 3D — kinematic capsule character controller and collision queries.
- postprocessing — SMAA anti-aliasing and restrained bloom pass.
- Meshoptimizer — GLTFLoader MeshoptDecoder support for meshopt-compressed assets.
- Transformers.js — optional, lazy-loaded text embedding runtime for future conversational NPC intent matching; not downloaded during normal gameplay.
