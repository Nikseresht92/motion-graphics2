# Pure-Code Motion Graphics Engine v2.0 — Project Rules

## 1. Zero-Raster Mandate & Controlled Real-Product Exception
- **100% Code-Generated Motion Graphics:** Every character (human or animal), background, world, texture, prop, particle, and UI visual in `src/engine/` and `src/projects/` MUST be built procedurally with **React, SVG, CSS, HTML5 Canvas 2D, or Three.js**.
- **Strict ESLint Enforcement + Product Whitelist:** Importing `.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`, `.bmp`, `.avif`, or AI-generated images is strictly forbidden across `src/engine/` and `src/projects/`. The **only** permitted exception is real physical product photography placed inside a project's dedicated `products/` folder (e.g. `import hero from './products/earbud.png'`) and rendered inside `<ProductPackshot />`.
- **Deterministic Only:** Never use `Math.random()`, `Date.now()`, or CSS `@keyframes`/`transition` for animated values. Drive every motion from `useCurrentFrame()`, `seededRandom()`, `@remotion/noise`, and `@remotion/paths` so AI Studio preview and local `remotion render` match frame-for-frame.

## 2. Workspace Organization (Engine v2.5)
- `src/engine/`: Core Pure-Code Motion Engine v2.5 (single barrel import from `../../engine`).
  - `core/`: `defineStoryboard`, `useResolvedQuality`, `evaluateScalarTrack`, `squashAndStretch`, `anticipationMove`, `organicDrift2D`, `organicWave`, `secondaryLag`, `drawSvgPath`, `morphSvgPaths`, `sampleSvgPath`.
  - `rigging/`: `Bone`, `solveTwoBoneIK`, `computeBlink`, `computeLipSync`, `computeBreathing`, `ProceduralFace`, `FACE_EXPRESSION_PRESETS`, `blendExpressions`, `HumanCharacter` (with `lipSync` + `heldProp`), `ProceduralAnimal` (fox/cat), `ProceduralBird` (songbird/owl/parrot with 2-segment flapping wings), poses (`createIdlePose`, `createWalkPose`, `createRunPose`, `createSitPose`, `createThinkPose`, `createHoldPhonePose`, `createSurprisedPose`, `createWavePose`, `createPointPose`, `createJumpPose`, `blendHumanPose`).
  - `audio/` & `typography/`: `defineNarrationScript`, `computeTextLipSync`, `useSmartLipSync` (dual-mode: real audio waveform via `@remotion/media-utils` locally, automatic Persian script phoneme fallback in AI Studio), `CaptionOverlay`, `BidiText`.
  - `product/`: `ProductPackshot` (studio pedestal, halo glow, contact shadow, 3D tilt, specular sweep, automatic vector mockup fallback when file is not yet uploaded), `ProductCallout` (animated SVG leader lines + Persian/Bidi spec pins), `ProductCompareStage`, `useProductPhotoStatus`.
  - `graphics/`: `ART_PRESETS` (`scienceFlat`, `swissEditorial`, `techBlueprint`, `studioDark`), `ArtPresetBackdrop`, `useResponsiveStage` (9:16 + 16:9), `PaperGrainOverlay`, `ProceduralSvgPatterns`, `DeterministicCanvas2D`, `ProceduralSky`, `ProceduralHills`, `ProceduralTree`, `ProceduralLampPost`, `ProceduralCitySkyline`, `ProceduralDeskSetup`, `ProceduralChartCard`.
  - `transitions/`: `SceneTransition` (`iris`, `wipe-left`, `wipe-right`, `wipe-up`, `curtain`, `flash`).
  - `three/`: `ProceduralThreeStage` (with `RoomEnvironment`, `preserveDrawingBuffer`, `delayRender`), `createBrushedMetalTexture`, `createTechGridTexture`, `createRadialShadowTexture`, `disposeObject3D`.
- `src/projects/<project-name>/`: All new 100% pure-code motion graphics compositions (with optional `products/` folder strictly for real product photos).
- `src/archive/LegacyReels.tsx` & `src/reels/`: Archived legacy reels (preserved for reference; do not import from them in new projects).

## 3. Hybrid AI Studio + Local Drop-In Workflow (Audio & Real Product Photos)
- **Narration:** Define the Persian script with `defineNarrationScript` and pass `script` + optional `audioSrc` (`import voiceover from './voiceover.wav'`) into `useSmartLipSync`. In AI Studio, `remotion.config.ts` provides a silent fallback and `useSmartLipSync` drives Persian phoneme lip-sync from text; on local PC, dropping `voiceover.wav`/`.mp3` automatically upgrades to real speech-frequency lip-sync.
- **Real Product Photos:** Import from `./products/<name>.png` (or `../products/<name>.png`) and pass to `<ProductPackshot src={...} mockupShape="..." />`. In AI Studio without the photo file, `remotion.config.ts` resolves a sentinel fallback and `ProductPackshot` renders a sleek studio vector mockup; on local PC, dropping `<name>.png`/`.webp`/`.jpg` into that `products/` folder automatically renders the real photo with zero code edits.
- **Captions:** Use `<CaptionOverlay script={...} syncOffsetFrames={0} />` so final local timing tweaks only require adjusting `syncOffsetFrames` or beat timestamps.

## 4. Preview vs. Local Render Workflow
- Use `quality="auto"` on `<CinemaEngine>` (default): runs optimized `'preview'` in AI Studio Studio and switches automatically to `'final'` during local `remotion render`.
- **Preview in AI Studio:** `npm run dev`
- **Local Studio:** `npm run studio`
- **Local MP4 Render:** `npx remotion render <CompositionId> out/<name>.mp4 --codec=h264 --crf=16`
- **Quick Showcase Render:** `npm run render:showcase`
- **Single Still Frame:** `npx remotion still <CompositionId> out/frame.png --frame=60`
- **Verify Code:** `npm run lint` (runs ESLint zero-raster checks + strict TypeScript `tsc`).