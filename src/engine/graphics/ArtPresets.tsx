import React from 'react';
import { useVideoConfig } from 'remotion';
import { useSafeZone } from '../context';
import type { SafeZone } from '../types';

export type ArtPresetId =
  | 'scienceFlat'
  | 'swissEditorial'
  | 'techBlueprint'
  | 'studioDark';

export interface ArtPreset {
  readonly id: ArtPresetId;
  readonly name: string;
  readonly bgPrimary: string;
  readonly bgSecondary: string;
  readonly surface: string;
  readonly inkPrimary: string;
  readonly inkMuted: string;
  readonly accentPrimary: string;
  readonly accentSecondary: string;
  readonly accentWarm: string;
  readonly shadowColor: string;
  readonly gridColor: string;
  readonly captionStyle: 'kurzgesagt' | 'minimal' | 'editorial';
  readonly grainOpacity: number;
}

/**
 * ۴ سبک هنری آماده و کاملاً کدمحور (۱۰۰٪ بدون تصویر) برای حفظ انسجام بصری پروژه‌ها
 */
export const ART_PRESETS: Record<ArtPresetId, ArtPreset> = {
  /** سبک علمی وکتور فلت (الهام‌گرفته از Kurzgesagt با رنگ‌های زنده و سایه Hue-Shifted) */
  scienceFlat: {
    id: 'scienceFlat',
    name: 'علمی فلت وکتور',
    bgPrimary: '#161142',
    bgSecondary: '#2E1065',
    surface: '#1E1B4B',
    inkPrimary: '#FFFFFF',
    inkMuted: '#CBD5E1',
    accentPrimary: '#38BDF8',
    accentSecondary: '#2DD4BF',
    accentWarm: '#FBBF24',
    shadowColor: '#090A26',
    gridColor: 'rgba(56, 189, 248, 0.08)',
    captionStyle: 'kurzgesagt',
    grainOpacity: 0.06,
  },

  /** سبک گرافیک سوئیسی و تحریریه مدرن (پس‌زمینه روشن کاغذی، کنتراست بالا، تیپوگرافی دقیق) */
  swissEditorial: {
    id: 'swissEditorial',
    name: 'سوئیسی تحریریه',
    bgPrimary: '#F5F2EA',
    bgSecondary: '#EAE4D6',
    surface: '#FFFFFF',
    inkPrimary: '#111827',
    inkMuted: '#4B5563',
    accentPrimary: '#DC2626',
    accentSecondary: '#1D4ED8',
    accentWarm: '#D97706',
    shadowColor: '#1E293B',
    gridColor: 'rgba(17, 24, 39, 0.08)',
    captionStyle: 'editorial',
    grainOpacity: 0.08,
  },

  /** سبک نقشه مهندسی و فناوری (Blueprint کبالتی + خطوط وکتور فیروزه‌ای) */
  techBlueprint: {
    id: 'techBlueprint',
    name: 'مهندسی Blueprint',
    bgPrimary: '#081B3B',
    bgSecondary: '#0E2A5C',
    surface: '#0F254D',
    inkPrimary: '#F0F9FF',
    inkMuted: '#93C5FD',
    accentPrimary: '#22D3EE',
    accentSecondary: '#34D399',
    accentWarm: '#FACC15',
    shadowColor: '#040D21',
    gridColor: 'rgba(34, 211, 238, 0.14)',
    captionStyle: 'minimal',
    grainOpacity: 0.04,
  },

  /** سبک استودیویی تیره مدرن (مناسب محصولات، تکنولوژی و صحنه‌های سه‌بعدی) */
  studioDark: {
    id: 'studioDark',
    name: 'استودیویی تیره',
    bgPrimary: '#060A14',
    bgSecondary: '#0F172A',
    surface: '#141C2B',
    inkPrimary: '#F8FAFC',
    inkMuted: '#94A3B8',
    accentPrimary: '#38BDF8',
    accentSecondary: '#A78BFA',
    accentWarm: '#F59E0B',
    shadowColor: '#020617',
    gridColor: 'rgba(148, 163, 184, 0.08)',
    captionStyle: 'minimal',
    grainOpacity: 0.05,
  },
};

export interface ResponsiveStageMetrics {
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: number;
  readonly isLandscape: boolean;
  readonly isPortrait: boolean;
  readonly isSquare: boolean;
  readonly centerX: number;
  readonly centerY: number;
  /** ناحیه امن واقعی که برای 16:9 و 9:16 به صورت هوشمند تنظیم می‌شود */
  readonly safeRect: {
    readonly left: number;
    readonly right: number;
    readonly top: number;
    readonly bottom: number;
    readonly width: number;
    readonly height: number;
  };
  /** ضریب مقیاس استاندارد برای حفظ اندازه مناسب کاراکترها در 9:16 و 16:9 */
  readonly unitScale: number;
}

/**
 * هوک واکنش‌گرای استیج برای پشتیبانی هم‌زمان از ریلز عمودی (9:16) و یوتیوب افقی (16:9)
 */
export const useResponsiveStage = (
  customSafeZone?: Partial<SafeZone>
): ResponsiveStageMetrics => {
  const { width, height } = useVideoConfig();
  const contextSafeZone = useSafeZone();

  const aspectRatio = width / Math.max(1, height);
  const isLandscape = aspectRatio > 1.15;
  const isPortrait = aspectRatio < 0.85;
  const isSquare = !isLandscape && !isPortrait;

  // در حالت افقی 16:9 حاشیه امن اینستاگرام خیلی زیاد است، پس هوشمندانه تعدیل می‌شود
  const baseSafe: SafeZone = isLandscape
    ? { top: 72, bottom: 96, left: 96, right: 96 }
    : contextSafeZone;

  const top = customSafeZone?.top ?? baseSafe.top;
  const bottom = customSafeZone?.bottom ?? baseSafe.bottom;
  const left = customSafeZone?.left ?? baseSafe.left;
  const right = customSafeZone?.right ?? baseSafe.right;

  return {
    width,
    height,
    aspectRatio,
    isLandscape,
    isPortrait,
    isSquare,
    centerX: width / 2,
    centerY: height / 2,
    safeRect: {
      left,
      right,
      top,
      bottom,
      width: Math.max(100, width - left - right),
      height: Math.max(100, height - top - bottom),
    },
    unitScale: Math.min(width, height) / 1080,
  };
};

/**
 * پس‌زمینه آماده سبک هنری انتخابی (با امکان گرید سوئیسی/بلوپرینت)
 */
export const ArtPresetBackdrop: React.FC<{
  preset: ArtPresetId | ArtPreset;
  width: number;
  height: number;
  showGrid?: boolean;
}> = ({ preset, width, height, showGrid = false }) => {
  const p = typeof preset === 'string' ? ART_PRESETS[preset] : preset;
  const gradId = `art-bg-${p.id}`;
  const gridId = `art-grid-${p.id}`;

  return (
    <g>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.bgPrimary} />
          <stop offset="100%" stopColor={p.bgSecondary} />
        </linearGradient>
        {showGrid ? (
          <pattern id={gridId} width={48} height={48} patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke={p.gridColor} strokeWidth={1.2} />
          </pattern>
        ) : null}
      </defs>
      <rect x={0} y={0} width={width} height={height} fill={`url(#${gradId})`} />
      {showGrid ? <rect x={0} y={0} width={width} height={height} fill={`url(#${gridId})`} /> : null}
    </g>
  );
};
