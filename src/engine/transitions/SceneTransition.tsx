import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { clamp, smoothstep } from '../utils';

export type TransitionStyle =
  | 'iris'
  | 'wipe-left'
  | 'wipe-right'
  | 'wipe-up'
  | 'curtain'
  | 'flash';

export interface SceneTransitionProps {
  /** فریم فعلی سراسری یا محلی */
  frame: number;
  /** فریم نقطه اوج کات (جایی که صفحه کاملاً پوشانده می‌شود) */
  cutFrame: number;
  /** کل طول ترنزیشن به فریم (نصف قبل از کات، نصف بعد از کات) */
  durationInFrames?: number;
  style?: TransitionStyle;
  color?: string;
  accentColor?: string;
  /** مرکز دایره در حالت iris */
  irisCenterX?: number;
  irisCenterY?: number;
}

/**
 * ترنزیشن‌های ۱۰۰٪ کدنویسی‌شده و بدون تصویر برای اتصال سینمایی صحنه‌ها.
 */
export const SceneTransition: React.FC<SceneTransitionProps> = ({
  frame,
  cutFrame,
  durationInFrames = 18,
  style = 'iris',
  color = '#0B1126',
  accentColor = '#38BDF8',
  irisCenterX,
  irisCenterY,
}) => {
  const { width, height } = useVideoConfig();
  const half = Math.max(2, durationInFrames / 2);
  const start = cutFrame - half;
  const end = cutFrame + half;

  if (frame < start || frame > end) {
    return null;
  }

  // 0 در ابتدا -> 1 در لحظه cutFrame -> 0 در انتها
  const cover =
    frame <= cutFrame
      ? smoothstep(start, cutFrame, frame)
      : 1 - smoothstep(cutFrame, end, frame);

  if (cover <= 0.002) {
    return null;
  }

  if (style === 'flash') {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: color,
          opacity: clamp(cover * 0.92, 0, 1),
          pointerEvents: 'none',
        }}
      />
    );
  }

  if (style === 'iris') {
    const cx = irisCenterX ?? width / 2;
    const cy = irisCenterY ?? height / 2;
    const maxR = Math.hypot(width, height) * 0.62;
    const r = maxR * cover;
    const ringR = Math.min(maxR, r * 1.08);
    return (
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <circle cx={cx} cy={cy} r={ringR} fill={accentColor} opacity={0.45} />
          <circle cx={cx} cy={cy} r={r} fill={color} />
        </svg>
      </AbsoluteFill>
    );
  }

  if (style === 'curtain') {
    const panelH = (height / 2 + 12) * cover;
    return (
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: panelH,
            backgroundColor: color,
            borderBottom: `6px solid ${accentColor}`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: panelH,
            backgroundColor: color,
            borderTop: `6px solid ${accentColor}`,
          }}
        />
      </AbsoluteFill>
    );
  }

  // Wipe جهت‌دار (چپ، راست یا بالا)
  const isClosing = frame <= cutFrame;
  const p = isClosing ? cover : 1 - cover;

  if (style === 'wipe-up') {
    const translateY = isClosing ? (1 - p) * height : -p * height;
    return (
      <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: color,
            borderTop: `10px solid ${accentColor}`,
            borderBottom: `10px solid ${accentColor}`,
            transform: `translate3d(0, ${translateY.toFixed(1)}px, 0)`,
          }}
        />
      </AbsoluteFill>
    );
  }

  const dir = style === 'wipe-left' ? -1 : 1;
  const translateX = isClosing ? -dir * (1 - p) * width : dir * p * width;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: color,
          borderLeft: `10px solid ${accentColor}`,
          borderRight: `10px solid ${accentColor}`,
          transform: `translate3d(${translateX.toFixed(1)}px, 0, 0)`,
        }}
      />
    </AbsoluteFill>
  );
};
