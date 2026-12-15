import React, { useCallback } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import * as THREE from 'three';
import {
  BidiText,
  DEFAULT_FONT_FAMILY,
  ProceduralThreeStage,
  createBrushedMetalTexture,
  createRadialShadowTexture,
  createTechGridTexture,
  rangeMap,
  springPreset,
  useResponsiveStage,
  type ThreeRenderFrameArgs,
  type ThreeStageContext,
} from '../../../engine';

interface KineticCore3DState {
  rootGroup: THREE.Group;
  outerRing: THREE.Mesh;
  midRing: THREE.Mesh;
  innerRing: THREE.Mesh;
  crystalCore: THREE.Mesh;
  orbitGroup: THREE.Group;
  pedestal: THREE.Mesh;
}

/**
 * صحنه ۳: گرافیک سه‌بعدی ۱۰۰٪ رویه‌ای با Three.js (بدون مدل یا تکسچر خارجی).
 * شامل سازه چندقطعه فلزی و کریستالی با بافت‌های CanvasTexture، نورپردازی RoomEnvironment و دوربین مداری.
 */
export const Scene3Procedural3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stage = useResponsiveStage();

  const onSetup = useCallback((ctx: ThreeStageContext): KineticCore3DState => {
    const { scene, maxAnisotropy } = ctx;
    scene.fog = new THREE.FogExp2('#060A14', 0.042);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // بافت‌های رویه‌ای بدون فایل تصویر
    const brushedMetal = createBrushedMetalTexture({
      baseColor: '#1E293B',
      streakColor: 'rgba(148, 163, 184, 0.2)',
      seed: 4,
      anisotropy: maxAnisotropy,
    });

    const goldMetalTex = createBrushedMetalTexture({
      baseColor: '#D97706',
      streakColor: 'rgba(254, 240, 138, 0.25)',
      seed: 12,
      anisotropy: maxAnisotropy,
    });

    const gridTex = createTechGridTexture({
      bgColor: '#081020',
      lineColor: 'rgba(56, 189, 248, 0.22)',
      accentColor: 'rgba(56, 189, 248, 0.7)',
      cells: 10,
      anisotropy: maxAnisotropy,
    });
    gridTex.repeat.set(3, 3);

    // صفحه زمین فنی + سایه تماس نرم
    const floorGeo = new THREE.CircleGeometry(9, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      map: gridTex,
      roughness: 0.75,
      metalness: 0.15,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.25;
    floor.receiveShadow = true;
    scene.add(floor);

    const shadowGeo = new THREE.PlaneGeometry(5.2, 5.2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: createRadialShadowTexture(256),
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.22;
    scene.add(shadowPlane);

    // پایه صنعتی پخ‌دار
    const pedestalGeo = new THREE.CylinderGeometry(1.45, 1.85, 0.36, 40);
    const pedestalMat = new THREE.MeshStandardMaterial({
      map: brushedMetal,
      metalness: 0.85,
      roughness: 0.28,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -2.04;
    pedestal.castShadow = true;
    pedestal.receiveShadow = true;
    rootGroup.add(pedestal);

    // حلقه بیرونی تیتانیوم برس‌خورده
    const outerRingMat = new THREE.MeshPhysicalMaterial({
      map: brushedMetal,
      color: '#94A3B8',
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 0.6,
    });
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.95, 0.13, 24, 72),
      outerRingMat
    );
    outerRing.castShadow = true;
    rootGroup.add(outerRing);

    // حلقه میانی طلایی آنودایزشده
    const midRingMat = new THREE.MeshPhysicalMaterial({
      map: goldMetalTex,
      color: '#FBBF24',
      metalness: 0.94,
      roughness: 0.22,
      clearcoat: 0.8,
    });
    const midRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.48, 0.095, 22, 64),
      midRingMat
    );
    midRing.castShadow = true;
    rootGroup.add(midRing);

    // حلقه داخلی فیروزه‌ای درخشان
    const innerRingMat = new THREE.MeshStandardMaterial({
      color: '#0EA5E9',
      emissive: '#0284C7',
      emissiveIntensity: 0.75,
      metalness: 0.65,
      roughness: 0.25,
    });
    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.06, 0.065, 20, 56),
      innerRingMat
    );
    rootGroup.add(innerRing);

    // هسته کریستالی چندوجهی
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: '#38BDF8',
      emissive: '#0369A1',
      emissiveIntensity: 0.55,
      metalness: 0.2,
      roughness: 0.08,
      clearcoat: 1,
      flatShading: true,
    });
    const crystalCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.68, 0),
      crystalMat
    );
    crystalCore.castShadow = true;
    rootGroup.add(crystalCore);

    // ماهواره‌های مداری چندقطعه (Accent Detail)
    const orbitGroup = new THREE.Group();
    const nodeGeo = new THREE.OctahedronGeometry(0.16, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: '#FEF08A',
      emissive: '#F59E0B',
      emissiveIntensity: 0.9,
      metalness: 0.5,
      roughness: 0.2,
    });
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(Math.cos(ang) * 2.45, Math.sin(ang * 2) * 0.42, Math.sin(ang) * 2.45);
      orbitGroup.add(node);
    }
    rootGroup.add(orbitGroup);

    return {
      rootGroup,
      outerRing,
      midRing,
      innerRing,
      crystalCore,
      orbitGroup,
      pedestal,
    };
  }, []);

  const onRenderFrame = useCallback(
    ({ frame: f, progress, ctx, state }: ThreeRenderFrameArgs<KineticCore3DState>) => {
      const enterScale = rangeMap(f, 0, 18, 0.45, 1, 'cinematic');
      const floatY = Math.sin(f * 0.07) * 0.14;

      state.rootGroup.scale.setScalar(enterScale);
      state.outerRing.position.y = floatY;
      state.midRing.position.y = floatY;
      state.innerRing.position.y = floatY;
      state.crystalCore.position.y = floatY;
      state.orbitGroup.position.y = floatY;

      state.outerRing.rotation.set(f * 0.018, f * 0.024, 0.35);
      state.midRing.rotation.set(-f * 0.028 + 0.8, f * 0.02, f * 0.015);
      state.innerRing.rotation.set(f * 0.04, -f * 0.032, 0.6);
      state.crystalCore.rotation.set(f * 0.025, f * 0.042, f * 0.012);
      state.orbitGroup.rotation.y = -f * 0.03;

      // چرخش مداری نرم دوربین حول سازه سه‌بعدی
      const camAngle = -0.35 + progress * 1.15;
      const radius = 7.4 - Math.sin(progress * Math.PI) * 0.9;
      ctx.camera.position.set(
        Math.sin(camAngle) * radius,
        1.15 + Math.sin(progress * Math.PI * 2) * 0.35,
        Math.cos(camAngle) * radius
      );
      ctx.camera.lookAt(0, -0.1, 0);
    },
    []
  );

  const titlePop = springPreset(frame, fps, 8, 'cinematic');

  return (
    <AbsoluteFill>
      <ProceduralThreeStage
        onSetup={onSetup}
        onRenderFrame={onRenderFrame}
        fov={40}
        backgroundColor="#060A14"
        useRoomEnvironment
        useStudioLights
      />

      {/* تیتر فارسی روی استیج سه‌بعدی (بدون backdrop-filter برای حفظ پرفورمنس WebGL) */}
      <div
        style={{
          position: 'absolute',
          top: stage.isLandscape ? 58 : 240,
          left: stage.safeRect.left,
          right: stage.safeRect.right,
          textAlign: 'center',
          direction: 'rtl',
          fontFamily: DEFAULT_FONT_FAMILY,
          opacity: titlePop,
          transform: `translate3d(0, ${((1 - titlePop) * 28).toFixed(1)}px, 0)`,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontSize: stage.isLandscape ? 54 : 60,
            fontWeight: 900,
            color: '#FFFFFF',
            textShadow: '0 6px 0 rgba(2, 6, 23, 0.92)',
          }}
        >
          <BidiText text="سه‌بعدی رویه‌ای با Three.js" />
        </div>
        <div
          style={{
            marginTop: 12,
            fontSize: stage.isLandscape ? 26 : 30,
            fontWeight: 700,
            color: '#7DD3FC',
          }}
        >
          متریال فلز، بافت شبکه و نورپردازی استودیویی — کاملاً کدنویسی‌شده
        </div>
      </div>
    </AbsoluteFill>
  );
};
