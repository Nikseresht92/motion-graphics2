import React from 'react';
import { CameraMotionBlur, Trail } from '@remotion/motion-blur';
import {
  Circle as ShapeCircle,
  Pie as ShapePie,
  Polygon as ShapePolygon,
  Star as ShapeStar,
} from '@remotion/shapes';
import {
  TransitionSeries,
  linearTiming,
  springTiming,
} from '@remotion/transitions';
import { clockWipe } from '@remotion/transitions/clock-wipe';
import { fade } from '@remotion/transitions/fade';
import { flip } from '@remotion/transitions/flip';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { useEngineQuality } from '../context';

export interface AdaptiveMotionBlurProps {
  children: React.ReactNode;
  /** زاویه شاتر (پیش‌فرض 180 درجه سینمایی) */
  shutterAngle?: number;
  /** تعداد نمونه‌برداری در رندر نهایی لوکال (پیش‌فرض 6؛ در پیش‌نمایش AI Studio خودکار سبک می‌شود) */
  samples?: number;
  /** غیرفعال‌سازی کامل در صورت نیاز */
  disabled?: boolean;
}

/**
 * AdaptiveMotionBlur — موشن‌بلور سینمایی هوشمند روی حرکت‌های سریع دوربین و سوژه‌ها:
 * - در AI Studio (حالت preview): سبک و بدون افت فریم (2 نمونه) یا پاس‌ترو اجرا می‌شود.
 * - در رندر نهایی روی کامپیوتر شخصی (حالت final): با نمونه‌برداری کامل After Effects-grade رندر می‌شود.
 */
export const AdaptiveMotionBlur: React.FC<AdaptiveMotionBlurProps> = ({
  children,
  shutterAngle = 160,
  samples = 6,
  disabled = false,
}) => {
  const quality = useEngineQuality();

  if (disabled || quality === 'preview') {
    return <>{children}</>;
  }

  return (
    <CameraMotionBlur shutterAngle={shutterAngle} samples={samples}>
      {children}
    </CameraMotionBlur>
  );
};

export interface MotionTrailProps {
  children: React.ReactNode;
  layers?: number;
  lagInFrames?: number;
  trailOpacity?: number;
}

/**
 * MotionTrail — دنباله حرکتی (Echo / Speed Trail) با تنظیم خودکار برای پیش‌نمایش و رندر نهایی
 */
export const MotionTrail: React.FC<MotionTrailProps> = ({
  children,
  layers = 4,
  lagInFrames = 0.35,
  trailOpacity = 0.45,
}) => {
  const quality = useEngineQuality();
  const effectiveLayers = quality === 'preview' ? Math.min(2, layers) : layers;

  return (
    <Trail
      layers={effectiveLayers}
      lagInFrames={lagInFrames}
      trailOpacity={trailOpacity}
    >
      {children}
    </Trail>
  );
};

export {
  CameraMotionBlur,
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
};
