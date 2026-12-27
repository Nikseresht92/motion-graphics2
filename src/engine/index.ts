/**
 * Pure-Code Motion Graphics Engine v2.0 (Remotion + Procedural 2D/3D)
 * نقطه ورود مرکزی کل موتور — ۱۰۰٪ مبتنی بر کد و بدون تصویر پیکسلی.
 * تمام ماژول‌های نسخه ۱ برای سازگاری کامل با ریلزهای آرشیوشده حفظ شده‌اند.
 */
export const ENGINE_VERSION = '3.0.0' as const;

/* ============================================================================
   ۱. تایپ‌ها و قراردادها (types.ts)
============================================================================ */
export type {
  AtmospherePreset,
  BgmConfig,
  BgmDuckWindow,
  CameraEasingPreset,
  CameraImpact,
  CameraKeyframe,
  CameraState,
  CinemaTheme,
  DepthParticleSpec,
  EngineConfig,
  EngineQuality,
  LightBlendMode,
  MotionSpringConfig,
  RawCueMap,
  SafeZone,
  SafeZonePreset,
  SceneWindow,
  SfxCue,
  TextDirection,
  TitleRevealPreset,
  TitleToken,
  TitleVerticalSlot,
  VoiceoverConfig,
} from './types';

/* ============================================================================
   ۲. توابع ریاضی، زمان‌بندی، رنگ و فیزیک حرکت (utils.ts)
============================================================================ */
export {
  INSTAGRAM_SAFE_ZONE,
  MOTION_SPRINGS,
  SAFE_ZONES,
  breathingWave,
  buildSceneWindow,
  clamp,
  cueToFrame,
  formatPersianNumber,
  lerp,
  mapCuesToFrames,
  progressInRange,
  resolveEasing,
  sceneEnvelope,
  secondsToFrames,
  seededInt,
  seededPick,
  seededRandom,
  seededRange,
  smoothstep,
  toPersianDigits,
  withAlpha,
} from './utils';

/* ============================================================================
   ۳. هسته زمان‌بندی استوری‌برد و حرکت پیشرفته (core/)
============================================================================ */
export {
  beatProgress,
  defineStoryboard,
  scaleStoryboard,
  useResolvedQuality,
} from './core/timeline';
export type {
  ResolvedStoryboardScene,
  StoryboardSceneInput,
  StoryboardTimeline,
} from './core/timeline';

export {
  anticipationMove,
  drawSvgPath,
  evaluateScalarTrack,
  morphSvgPaths,
  organicDrift2D,
  organicField3D,
  organicWave,
  rangeMap,
  sampleSvgPath,
  secondaryLag,
  springPreset,
  squashAndStretch,
  staggerSpring,
} from './core/motion';
export type { ScalarKeyframe } from './core/motion';

/* ============================================================================
   ۴. سیستم ریگینگ کاراکتر، اسکلت، چهره و حیوانات (rigging/)
============================================================================ */
export {
  Bone,
  computeBlink,
  computeBreathing,
  computeLipSync,
  solveTwoBoneIK,
} from './rigging/kinematics';
export type {
  BlinkOptions,
  BoneProps,
  BreathingState,
  LipSyncState,
  TwoBoneIKResult,
  Vec2,
} from './rigging/kinematics';

export {
  FACE_EXPRESSION_PRESETS,
  ProceduralFace,
  blendExpressions,
  blendFaceState,
} from './rigging/face';
export type {
  FaceExpression,
  FaceRigState,
  ProceduralFaceProps,
} from './rigging/face';

export {
  NEUTRAL_HUMAN_POSE,
  blendHumanPose,
  blendQuadrupedPose,
  createAnimalIdlePose,
  createAnimalWalkPose,
  createCoverEarsPose,
  createHoldPhonePose,
  createIdlePose,
  createJumpPose,
  createPointPose,
  createPutOnEarbudPose,
  createRunPose,
  createSitPose,
  createSurprisedPose,
  createThinkPose,
  createWalkPose,
  createWavePose,
} from './rigging/poses';
export type { HumanPose, QuadrupedPose } from './rigging/poses';

export { HumanCharacter } from './rigging/HumanCharacter';

export { MascotCharacter } from './rigging/MascotCharacter';
export type {
  MascotCharacterProps,
  MascotEmotion,
  MascotLook,
  MascotMouth,
  MascotPose,
} from './rigging/MascotCharacter';
export type {
  HumanAppearance,
  HumanCharacterProps,
  HumanHeldProp,
} from './rigging/HumanCharacter';

export { ProceduralAnimal } from './rigging/AnimalCharacter';
export type {
  AnimalSpecies,
  ProceduralAnimalProps,
} from './rigging/AnimalCharacter';

export { ProceduralBird } from './rigging/BirdCharacter';
export type {
  BirdSpecies,
  ProceduralBirdProps,
} from './rigging/BirdCharacter';

/* ============================================================================
   ۵. گرافیک رویه‌ای SVG، سبک‌های هنری، Canvas 2D، اشیاء و محیط‌ها (graphics/)
============================================================================ */
export {
  ART_PRESETS,
  ArtPresetBackdrop,
  useResponsiveStage,
} from './graphics/ArtPresets';
export type {
  ArtPreset,
  ArtPresetId,
  ResponsiveStageMetrics,
} from './graphics/ArtPresets';

export {
  PaperGrainOverlay,
  ProceduralSvgPatterns,
} from './graphics/ProceduralDefs';
export type {
  PaperGrainOverlayProps,
  ProceduralSvgPatternsProps,
} from './graphics/ProceduralDefs';

export { DeterministicCanvas2D } from './graphics/DeterministicCanvas2D';
export type {
  Canvas2DFrameContext,
  DeterministicCanvas2DProps,
} from './graphics/DeterministicCanvas2D';

export {
  ProceduralHills,
  ProceduralLampPost,
  ProceduralSky,
  ProceduralTree,
} from './graphics/ProceduralWorld';
export type {
  ProceduralHillsProps,
  ProceduralLampPostProps,
  ProceduralSkyProps,
  ProceduralTreeProps,
  SkyMood,
} from './graphics/ProceduralWorld';

export {
  ProceduralChartCard,
  ProceduralCitySkyline,
  ProceduralDeskSetup,
} from './graphics/ProceduralProps';

/* ============================================================================
   ۵الف. سبک جسورانه اشباع (graphics/BoldStyle.tsx) — برست، پس‌زمینه روشن،
   عنوان استیکری، چیپ و مهر وضعیت؛ برای ریل‌های آموزشی چشم‌نواز
============================================================================ */
export {
  BRIGHT_PALETTE,
  BrightBackdrop,
  Burst,
  StatusStamp,
  StickerChip,
  StickerTitle,
} from './graphics/BoldStyle';
export type {
  BrightBackdropProps,
  BrightPalette,
  BurstProps,
  StatusStampProps,
  StickerChipProps,
  StickerTitleProps,
} from './graphics/BoldStyle';
export type {
  ProceduralChartCardProps,
  ProceduralCitySkylineProps,
  ProceduralDeskSetupProps,
} from './graphics/ProceduralProps';

/* ============================================================================
   ۵ب. نریشن دوحالته (متن در AI Studio + صوت روی لوکال)، لیپ‌سینک هوشمند و زیرنویس فارسی
============================================================================ */
export {
  computeTextLipSync,
  createAutoDurationMetadata,
  defineNarrationScript,
  scaleNarrationScript,
  useSmartLipSync,
} from './audio/narration';
export type {
  AutoDurationMetadataOptions,
  NarrationBeatInput,
  NarrationScript,
  ResolvedNarrationBeat,
  ResolvedNarrationWord,
  SmartLipSyncOptions,
  SmartLipSyncResult,
} from './audio/narration';

export {
  ProceduralSfxTrack,
  getProceduralSfxUri,
} from './audio/proceduralSfx';
export type {
  ProceduralSfxCue,
  ProceduralSfxPreset,
  ProceduralSfxTrackProps,
} from './audio/proceduralSfx';

export { MusicSpotlightMixer } from './audio/MusicSpotlightMixer';
export type {
  MusicSpotlightMixerProps,
  MusicSpotlightWindow,
} from './audio/MusicSpotlightMixer';

export { BidiText, CaptionOverlay } from './typography/CaptionOverlay';
export type {
  BidiTextProps,
  CaptionOverlayProps,
  CaptionVisualStyle,
} from './typography/CaptionOverlay';

/* ============================================================================
   ۵ج. استیج محصول واقعی (Real Product Packshot Slot + Fallback خودکار در AI Studio)
============================================================================ */
export {
  ProductCallout,
  ProductCompareStage,
  ProductPackshot,
  useProductPhotoStatus,
} from './product/ProductShowcase';
export type {
  ProductCalloutProps,
  ProductCompareItem,
  ProductCompareStageProps,
  ProductEntryStyle,
  ProductMockupShape,
  ProductPackshotProps,
  ProductPhotoStatus,
  ProductStageStyle,
} from './product/ProductShowcase';

/* ============================================================================
   ۶. ترنزیشن‌های رویه‌ای (transitions/)
============================================================================ */
export { SceneTransition } from './transitions/SceneTransition';
export type {
  SceneTransitionProps,
  TransitionStyle,
} from './transitions/SceneTransition';

export {
  AdaptiveMotionBlur,
  CameraMotionBlur,
  MotionTrail,
  ShapeCircle,
  ShapePie,
  ShapePolygon,
  ShapeStar,
  Trail,
  TransitionSeries,
  clockWipe,
  fade,
  flip,
  linearTiming,
  slide,
  springTiming,
  wipe,
} from './transitions/ProTransitions';
export type {
  AdaptiveMotionBlurProps,
  MotionTrailProps,
} from './transitions/ProTransitions';

/* ============================================================================
   ۷. استیج سه‌بعدی رویه‌ای (three/)
============================================================================ */
export { ProceduralThreeStage } from './three/ProceduralThreeStage';
export type {
  ProceduralThreeStageProps,
  ThreeRenderFrameArgs,
  ThreeStageContext,
} from './three/ProceduralThreeStage';

export {
  createBrushedMetalTexture,
  createRadialShadowTexture,
  createTechGridTexture,
  disposeObject3D,
} from './three/proceduralMaterials';

/* ============================================================================
   ۸. سیستم تم‌های سینمایی (themes.ts)
============================================================================ */
export {
  THEMES,
  blendHexColors,
  buildBackdropGradient,
  buildRadialGlow,
  createTheme,
  resolveTheme,
} from './themes';
export type { ThemeId } from './themes';

/* ============================================================================
   ۹. هسته انجین و هوک‌ها (context.tsx)
============================================================================ */
export {
  CinemaEngine,
  DEFAULT_FONT_FAMILY,
  DEFAULT_MONO_FAMILY,
  useCinemaEngine,
  useCinemaTheme,
  useEngineQuality,
  useSafeZone,
} from './context';
export type { CinemaEngineProps } from './context';

/* ============================================================================
   ۱۰. دوربین سینمایی، عمق میدان و تعقیب سوژه (CameraRig.tsx)
============================================================================ */
export {
  CameraFollow,
  CameraRig,
  DepthLayer,
  useCameraState,
} from './CameraRig';
export type {
  CameraFollowProps,
  CameraRigProps,
  DepthLayerProps,
} from './CameraRig';

/* ============================================================================
   ۱۱. صحنه اتمسفریک و ذرات سه‌عمقی (CinemaStage.tsx)
============================================================================ */
export { CinemaStage, DepthParticles } from './CinemaStage';
export type { CinemaStageProps, DepthParticlesProps } from './CinemaStage';

/* ============================================================================
   ۱۲. افکت‌های نورپردازی حجمی و لنز (LightingFX.tsx)
============================================================================ */
export {
  AnamorphicFlare,
  ChromaticImpact,
  CutFlash,
  LightShockwave,
  RimGlow,
  VolumetricRays,
} from './LightingFX';
export type {
  AnamorphicFlareProps,
  ChromaticImpactProps,
  CutFlashProps,
  LightShockwaveProps,
  RimGlowProps,
  VolumetricRaysProps,
} from './LightingFX';

/* ============================================================================
   ۱۳. تایپوگرافی سینمایی فارسی و نوار CTA (KineticTitle.tsx)
============================================================================ */
export { HeroCallout, KineticTitle, MinimalCtaBar } from './KineticTitle';
export type {
  CtaChoice,
  HeroCalloutProps,
  KineticTitleProps,
  MinimalCtaBarProps,
} from './KineticTitle';

/* ============================================================================
   ۱۴. موتور میکس صدا و افکت‌ها (AudioMixer.tsx)
============================================================================ */
export {
  AudioMixer,
  SfxTrack,
  computeBgmVolumeAtFrame,
  shiftSfxCues,
} from './AudioMixer';
export type {
  AudioMixerProps,
  BgmVolumeParams,
  SfxTrackProps,
} from './AudioMixer';