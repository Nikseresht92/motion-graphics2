import React, { useEffect, useLayoutEffect, useRef } from 'react';
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { useEngineQuality } from '../context';
import { disposeObject3D } from './proceduralMaterials';

export interface ThreeStageContext {
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly renderer: THREE.WebGLRenderer;
  readonly width: number;
  readonly height: number;
  readonly isSoftwareGl: boolean;
  readonly maxAnisotropy: number;
}

export interface ThreeRenderFrameArgs<TState> {
  readonly frame: number;
  readonly fps: number;
  readonly durationInFrames: number;
  readonly progress: number;
  readonly ctx: ThreeStageContext;
  readonly state: TState;
}

export interface ProceduralThreeStageProps<TState> {
  /** ساخت یک‌باره آبجکت‌ها، نورها و متریال‌های رویه‌ای سه‌بعدی */
  onSetup: (ctx: ThreeStageContext) => TState;
  /** به‌روزرسانی قطعی صحنه و دوربین در هر فریم Remotion */
  onRenderFrame: (args: ThreeRenderFrameArgs<TState>) => void;
  /** پاکسازی سفارشی اختیاری (علاوه بر پاکسازی خودکار صحنه) */
  onDispose?: (state: TState) => void;
  fov?: number;
  backgroundColor?: string | null;
  /** فعال‌سازی نور محیطی استودیویی RoomEnvironment برای بازتاب فلز و شیشه */
  useRoomEnvironment?: boolean;
  /** افزودن خودکار نورپردازی سه‌نقطه‌ای گرم/سرد استاندارد */
  useStudioLights?: boolean;
  exposure?: number;
  style?: React.CSSProperties;
}

const detectSoftwareWebGL = (): boolean => {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) {
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
};

/**
 * استیج سه‌بعدی استاندارد و دترمینستیک موتور (Three.js + Remotion).
 * - دارای preserveDrawingBuffer برای ضبط مطمئن در رندر محلی (`npx remotion render`)
 * - دارای RoomEnvironment و نورپردازی سه‌نقطه‌ای گرم/سرد
 * - دارای delayRender/continueRender برای جلوگیری از فریم اول خالی در رندر
 * - بدون هیچ وابستگی به فایل تصویر یا مدل خارجی
 */
export function ProceduralThreeStage<TState>({
  onSetup,
  onRenderFrame,
  onDispose,
  fov = 42,
  backgroundColor = '#060A14',
  useRoomEnvironment = true,
  useStudioLights = true,
  exposure = 1.12,
  style,
}: ProceduralThreeStageProps<TState>): React.ReactElement {
  const frame = useCurrentFrame();
  const { width, height, fps, durationInFrames } = useVideoConfig();
  const quality = useEngineQuality();

  const mountRef = useRef<HTMLDivElement | null>(null);
  const setupRef = useRef(onSetup);
  const renderFrameRef = useRef(onRenderFrame);
  const disposeRef = useRef(onDispose);
  setupRef.current = onSetup;
  renderFrameRef.current = onRenderFrame;
  disposeRef.current = onDispose;

  const frameRef = useRef(frame);
  frameRef.current = frame;

  const runtimeRef = useRef<{
    ctx: ThreeStageContext;
    state: TState;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) {
      return;
    }

    const handle = delayRender('ProceduralThreeStage-init', {
      timeoutInMilliseconds: 15000,
    });

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer | null = null;
    let envTarget: THREE.WebGLRenderTarget | null = null;
    let scene: THREE.Scene | null = null;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl || quality === 'final',
        alpha: backgroundColor === null,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true,
      });

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = exposure;
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : quality === 'preview' ? 1 : Math.min(window.devicePixelRatio || 1, 2)
      );
      renderer.setSize(width, height, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      if (backgroundColor !== null) {
        scene.background = new THREE.Color(backgroundColor);
      }

      if (useRoomEnvironment) {
        const pmrem = new THREE.PMREMGenerator(renderer);
        const roomEnv = new RoomEnvironment();
        envTarget = pmrem.fromScene(roomEnv, 0.04);
        scene.environment = envTarget.texture;
        roomEnv.dispose();
        pmrem.dispose();
      }

      if (useStudioLights) {
        // نورپردازی سه‌نقطه‌ای گرم/سرد استاندارد
        const hemi = new THREE.HemisphereLight('#93C5FD', '#0F172A', 0.85);
        scene.add(hemi);

        const keyLight = new THREE.DirectionalLight('#FFF7ED', 2.4);
        keyLight.position.set(5, 7, 6);
        keyLight.castShadow = !isSoftwareGl;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.bias = -0.0005;
        keyLight.shadow.normalBias = 0.02;
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight('#38BDF8', 1.45);
        rimLight.position.set(-6, 3, -5);
        scene.add(rimLight);
      }

      const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 200);
      camera.position.set(0, 1.5, 7);

      const ctx: ThreeStageContext = {
        scene,
        camera,
        renderer,
        width,
        height,
        isSoftwareGl,
        maxAnisotropy: renderer.capabilities.getMaxAnisotropy(),
      };

      const state = setupRef.current(ctx);
      runtimeRef.current = { ctx, state };

      const canvas = renderer.domElement;
      const onContextLost = (e: Event) => {
        e.preventDefault();
      };
      const onContextRestored = () => {
        if (!runtimeRef.current) {
          return;
        }
        const f = frameRef.current;
        renderFrameRef.current({
          frame: f,
          fps,
          durationInFrames,
          progress: durationInFrames > 1 ? f / (durationInFrames - 1) : 0,
          ctx: runtimeRef.current.ctx,
          state: runtimeRef.current.state,
        });
        runtimeRef.current.ctx.renderer.render(
          runtimeRef.current.ctx.scene,
          runtimeRef.current.ctx.camera
        );
      };

      canvas.addEventListener('webglcontextlost', onContextLost, false);
      canvas.addEventListener('webglcontextrestored', onContextRestored, false);

      // رندر اولیه همگام قبل از ادامه
      renderFrameRef.current({
        frame: frameRef.current,
        fps,
        durationInFrames,
        progress: durationInFrames > 1 ? frameRef.current / (durationInFrames - 1) : 0,
        ctx,
        state,
      });
      renderer.render(scene, camera);

      continueRender(handle);

      return () => {
        canvas.removeEventListener('webglcontextlost', onContextLost);
        canvas.removeEventListener('webglcontextrestored', onContextRestored);
        if (runtimeRef.current) {
          disposeRef.current?.(runtimeRef.current.state);
        }
        runtimeRef.current = null;
        if (scene) {
          disposeObject3D(scene);
        }
        envTarget?.dispose();
        renderer?.dispose();
        container.innerHTML = '';
      };
    } catch {
      continueRender(handle);
      return undefined;
    }
  }, [width, height, fov, backgroundColor, useRoomEnvironment, useStudioLights, exposure, quality, fps, durationInFrames]);

  useLayoutEffect(() => {
    const rt = runtimeRef.current;
    if (!rt) {
      return;
    }
    renderFrameRef.current({
      frame,
      fps,
      durationInFrames,
      progress: durationInFrames > 1 ? frame / (durationInFrames - 1) : 0,
      ctx: rt.ctx,
      state: rt.state,
    });
    rt.ctx.renderer.render(rt.ctx.scene, rt.ctx.camera);
  }, [frame, fps, durationInFrames]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: backgroundColor ?? 'transparent',
        overflow: 'hidden',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <div
        ref={mountRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
        }}
      />
    </AbsoluteFill>
  );
}
