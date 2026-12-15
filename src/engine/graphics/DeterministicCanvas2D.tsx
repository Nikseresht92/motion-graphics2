import React, { useLayoutEffect, useRef } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { useEngineQuality } from '../context';

export interface Canvas2DFrameContext {
  readonly frame: number;
  readonly fps: number;
  readonly width: number;
  readonly height: number;
  readonly durationInFrames: number;
  readonly progress: number;
  readonly quality: 'preview' | 'final';
}

export interface DeterministicCanvas2DProps {
  /** تابع رسم قطعی که در هر فریم Remotion به صورت همگام اجرا می‌شود */
  onDraw: (ctx: CanvasRenderingContext2D, info: Canvas2DFrameContext) => void;
  /** ضریب وضوح در حالت final (پیش‌فرض 1، برای خطوط بسیار ریز می‌توان 1.5 گذاشت) */
  pixelScale?: number;
  style?: React.CSSProperties;
}

/**
 * بوم HTML5 Canvas 2D کاملاً دترمینستیک برای Remotion (بدون requestAnimationFrame).
 * مناسب سیستم ذرات، چمن و باد، باران، امواج صوتی و جلوه‌هایی که در SVG سنگین می‌شوند.
 */
export const DeterministicCanvas2D: React.FC<DeterministicCanvas2DProps> = ({
  onDraw,
  pixelScale = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps, durationInFrames } = useVideoConfig();
  const quality = useEngineQuality();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawRef = useRef(onDraw);
  drawRef.current = onDraw;

  const effectiveScale = quality === 'preview' ? Math.min(1, pixelScale) : pixelScale;
  const backingWidth = Math.max(1, Math.round(width * effectiveScale));
  const backingHeight = Math.max(1, Math.round(height * effectiveScale));

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    ctx.save();
    ctx.setTransform(effectiveScale, 0, 0, effectiveScale, 0, 0);
    ctx.clearRect(0, 0, width, height);

    drawRef.current(ctx, {
      frame,
      fps,
      width,
      height,
      durationInFrames,
      progress: durationInFrames > 1 ? frame / (durationInFrames - 1) : 0,
      quality,
    });

    ctx.restore();
  }, [frame, fps, width, height, durationInFrames, effectiveScale, quality]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', ...style }}>
      <canvas
        ref={canvasRef}
        width={backingWidth}
        height={backingHeight}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />
    </AbsoluteFill>
  );
};
