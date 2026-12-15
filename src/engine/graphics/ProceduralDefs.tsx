import React, { useId } from 'react';
import { AbsoluteFill } from 'remotion';
import { useEngineQuality } from '../context';
import { clamp } from '../utils';

/**
 * لایه بافت کاغذ / گرین چاپ کاملاً رویه‌ای و بدون فایل تصویر.
 * از seed ثابت استفاده می‌کند تا در رندر ویدیو پرش فریم (flicker) نداشته باشد.
 * در حالت preview سبک‌تر یا غیرفعال می‌شود و در رندر محلی با کیفیت کامل اعمال می‌گردد.
 */
export interface PaperGrainOverlayProps {
  opacity?: number;
  baseFrequency?: number;
  seed?: number;
  /** اگر true باشد حتی در پیش‌نمایش استودیو هم نمایش داده می‌شود */
  showInPreview?: boolean;
}

export const PaperGrainOverlay: React.FC<PaperGrainOverlayProps> = ({
  opacity = 0.065,
  baseFrequency = 0.72,
  seed = 11,
  showInPreview = false,
}) => {
  const quality = useEngineQuality();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  if ((quality === 'preview' && !showInPreview) || opacity <= 0.005) {
    return null;
  }

  const filterId = `paper-grain-${uid}`;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        mixBlendMode: 'overlay',
        opacity: clamp(opacity, 0, 0.25),
      }}
    >
      <svg width="100%" height="100%">
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency={baseFrequency}
            numOctaves={3}
            seed={seed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>
    </AbsoluteFill>
  );
};

/**
 * پترن نقطه‌ای هالفتون / استیپل وکتور بدون تداخل شناسه
 */
export interface ProceduralSvgPatternsProps {
  prefix: string;
  dotColor?: string;
  gridColor?: string;
}

export const ProceduralSvgPatterns: React.FC<ProceduralSvgPatternsProps> = ({
  prefix,
  dotColor = '#0F172A',
  gridColor = 'rgba(255, 255, 255, 0.08)',
}) => {
  return (
    <defs>
      <pattern
        id={`${prefix}-stipple`}
        width={10}
        height={10}
        patternUnits="userSpaceOnUse"
      >
        <circle cx={2.5} cy={2.5} r={1.25} fill={dotColor} opacity={0.28} />
        <circle cx={7.5} cy={7.5} r={0.95} fill={dotColor} opacity={0.18} />
      </pattern>

      <pattern
        id={`${prefix}-grid`}
        width={48}
        height={48}
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M 48 0 L 0 0 0 48"
          fill="none"
          stroke={gridColor}
          strokeWidth={1.2}
        />
      </pattern>

      <filter
        id={`${prefix}-soft-glow`}
        x="-30%"
        y="-30%"
        width="160%"
        height="160%"
      >
        <feGaussianBlur stdDeviation="8" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
};
