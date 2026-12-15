import React, { createContext, useContext, useEffect, useId, useState } from 'react';
import {
  Img,
  continueRender,
  delayRender,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { DEFAULT_FONT_FAMILY, DEFAULT_MONO_FAMILY } from '../context';
import { drawSvgPath, rangeMap, springPreset } from '../core/motion';
import { useResponsiveStage } from '../graphics/ArtPresets';
import { BidiText } from '../typography/CaptionOverlay';
import { clamp, withAlpha } from '../utils';

export type ProductMockupShape =
  | 'earbuds'
  | 'phone'
  | 'watch'
  | 'bottle'
  | 'box'
  | 'gadget';

export type ProductStageStyle =
  | 'pedestal'
  | 'floating'
  | 'glass-card'
  | 'blueprint-frame'
  | 'minimal';

export type ProductEntryStyle = 'pop' | 'rise' | 'tilt-in' | 'none';

export type ProductPhotoStatus = 'loaded' | 'placeholder';

interface ProductPackshotContextValue {
  width: number;
  height: number;
  accentColor: string;
  entryDelay: number;
}

const ProductPackshotContext = createContext<ProductPackshotContextValue>({
  width: 460,
  height: 460,
  accentColor: '#38BDF8',
  entryDelay: 0,
});

const productProbeCache = new Map<string, ProductPhotoStatus>();

function isKnownPlaceholderSrc(src?: string): boolean {
  if (!src || src.trim().length === 0) {
    return true;
  }
  return src.includes('missing-product-placeholder');
}

/**
 * هوک هوشمند تشخیص عکس محصول واقعی در مقابل حالت ماکت (AI Studio ↔ لوکال):
 * - اگر فایل واقعی محصول وجود داشته باشد (ابعاد > 2px)، وضعیت 'loaded' برمی‌گرداند.
 * - اگر فایل هنوز در AI Studio آپلود نشده باشد یا fallback یک‌در‌یک باشد، بدون هیچ خطایی 'placeholder' برمی‌گرداند.
 */
export function useProductPhotoStatus(src?: string): ProductPhotoStatus {
  const knownPlaceholder = isKnownPlaceholderSrc(src);
  const cached = !knownPlaceholder && src ? productProbeCache.get(src) : undefined;

  const [status, setStatus] = useState<ProductPhotoStatus>(() => {
    if (knownPlaceholder) {
      return 'placeholder';
    }
    return cached ?? 'placeholder';
  });

  useEffect(() => {
    if (knownPlaceholder || !src) {
      setStatus('placeholder');
      return;
    }

    const existing = productProbeCache.get(src);
    if (existing) {
      setStatus(existing);
      return;
    }

    let cancelled = false;
    const handle = delayRender(`Probing product photo: ${src}`);
    const img = new window.Image();

    const finish = (result: ProductPhotoStatus) => {
      productProbeCache.set(src, result);
      if (!cancelled) {
        setStatus(result);
      }
      continueRender(handle);
    };

    img.onload = () => {
      const isRealPhoto = img.naturalWidth > 2 && img.naturalHeight > 2;
      finish(isRealPhoto ? 'loaded' : 'placeholder');
    };

    img.onerror = () => {
      finish('placeholder');
    };

    img.src = src;

    return () => {
      cancelled = true;
      img.onload = null;
      img.onerror = null;
    };
  }, [knownPlaceholder, src]);

  return knownPlaceholder ? 'placeholder' : status;
}

interface ProductMockupVectorProps {
  shape: ProductMockupShape;
  accentColor: string;
  secondaryAccent: string;
  label?: string;
  slotHint?: string;
  frame: number;
}

const ProductMockupVector: React.FC<ProductMockupVectorProps> = ({
  shape,
  accentColor,
  secondaryAccent,
  label,
  slotHint,
  frame,
}) => {
  const uid = useId().replace(/:/g, '');
  const scanY = 48 + ((frame * 3.4) % 240);

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 340 340"
      style={{ display: 'block', overflow: 'visible' }}
    >
      <defs>
        <linearGradient id={`body-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="55%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#172554" />
        </linearGradient>
        <linearGradient id={`rim-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentColor} />
          <stop offset="100%" stopColor={secondaryAccent} />
        </linearGradient>
        <linearGradient id={`scan-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={withAlpha(accentColor, 0)} />
          <stop offset="50%" stopColor={withAlpha(accentColor, 0.32)} />
          <stop offset="100%" stopColor={withAlpha(accentColor, 0)} />
        </linearGradient>
      </defs>

      {/* خطوط گوشه فریم استودیویی */}
      <g stroke={withAlpha(accentColor, 0.45)} strokeWidth={2.5} fill="none">
        <path d="M 38 66 L 38 38 L 66 38" />
        <path d="M 274 38 L 302 38 L 302 66" />
        <path d="M 38 274 L 38 302 L 66 302" />
        <path d="M 274 302 L 302 302 L 302 274" />
      </g>

      {/* سیلوئت صنعتی متناسب با نوع محصول */}
      {shape === 'earbuds' ? (
        <g>
          {/* کیس شارژ */}
          <rect
            x={96}
            y={128}
            width={148}
            height={118}
            rx={44}
            fill={`url(#body-${uid})`}
            stroke={`url(#rim-${uid})`}
            strokeWidth={3}
          />
          <line
            x1={104}
            y1={168}
            x2={236}
            y2={168}
            stroke={withAlpha(accentColor, 0.4)}
            strokeWidth={2}
          />
          <circle cx={170} cy={188} r={4.5} fill={accentColor} />
          {/* ایرباد چپ و راست بالای کیس */}
          <g transform="translate(122, 74) rotate(-14)">
            <ellipse
              cx={0}
              cy={18}
              rx={16}
              ry={18}
              fill={`url(#body-${uid})`}
              stroke={accentColor}
              strokeWidth={2.5}
            />
            <rect
              x={-5}
              y={26}
              width={11}
              height={34}
              rx={5}
              fill="#0F172A"
              stroke={accentColor}
              strokeWidth={2}
            />
          </g>
          <g transform="translate(218, 74) rotate(14)">
            <ellipse
              cx={0}
              cy={18}
              rx={16}
              ry={18}
              fill={`url(#body-${uid})`}
              stroke={secondaryAccent}
              strokeWidth={2.5}
            />
            <rect
              x={-6}
              y={26}
              width={11}
              height={34}
              rx={5}
              fill="#0F172A"
              stroke={secondaryAccent}
              strokeWidth={2}
            />
          </g>
        </g>
      ) : shape === 'phone' ? (
        <g>
          <rect
            x={108}
            y={46}
            width={124}
            height={226}
            rx={26}
            fill={`url(#body-${uid})`}
            stroke={`url(#rim-${uid})`}
            strokeWidth={3.2}
          />
          <rect
            x={118}
            y={60}
            width={104}
            height={198}
            rx={18}
            fill="#020617"
            stroke={withAlpha(accentColor, 0.28)}
            strokeWidth={1.5}
          />
          <rect x={148} y={68} width={44} height={9} rx={4.5} fill="#1E293B" />
          {/* ماژول دوربین */}
          <circle cx={142} cy={104} r={14} fill="#0F172A" stroke={accentColor} strokeWidth={2} />
          <circle cx={142} cy={104} r={6} fill={withAlpha(accentColor, 0.45)} />
          <circle cx={142} cy={138} r={14} fill="#0F172A" stroke={secondaryAccent} strokeWidth={2} />
          <circle cx={142} cy={138} r={6} fill={withAlpha(secondaryAccent, 0.45)} />
        </g>
      ) : shape === 'watch' ? (
        <g>
          <rect
            x={142}
            y={42}
            width={56}
            height={68}
            rx={14}
            fill="#1E293B"
            stroke={withAlpha(accentColor, 0.45)}
            strokeWidth={2}
          />
          <rect
            x={142}
            y={216}
            width={56}
            height={68}
            rx={14}
            fill="#1E293B"
            stroke={withAlpha(accentColor, 0.45)}
            strokeWidth={2}
          />
          <rect
            x={112}
            y={94}
            width={116}
            height={138}
            rx={30}
            fill={`url(#body-${uid})`}
            stroke={`url(#rim-${uid})`}
            strokeWidth={3.5}
          />
          <circle
            cx={170}
            cy={163}
            r={38}
            fill="none"
            stroke={withAlpha(accentColor, 0.6)}
            strokeWidth={3}
            strokeDasharray="160 55"
          />
          <line x1={170} y1={163} x2={170} y2={138} stroke="#FFFFFF" strokeWidth={3.5} strokeLinecap="round" />
          <line x1={170} y1={163} x2={192} y2={163} stroke={secondaryAccent} strokeWidth={3} strokeLinecap="round" />
          <rect x={228} y={136} width={10} height={28} rx={4} fill={accentColor} />
        </g>
      ) : shape === 'bottle' ? (
        <g>
          <rect
            x={146}
            y={54}
            width={48}
            height={36}
            rx={8}
            fill="#1E293B"
            stroke={secondaryAccent}
            strokeWidth={2.5}
          />
          <path
            d="M 142 90 L 198 90 L 214 128 L 214 252 Q 214 270 196 270 L 144 270 Q 126 270 126 252 L 126 128 Z"
            fill={`url(#body-${uid})`}
            stroke={`url(#rim-${uid})`}
            strokeWidth={3}
          />
          <rect
            x={138}
            y={144}
            width={64}
            height={80}
            rx={10}
            fill={withAlpha(accentColor, 0.12)}
            stroke={withAlpha(accentColor, 0.45)}
            strokeWidth={1.8}
          />
        </g>
      ) : shape === 'box' ? (
        <g>
          <polygon
            points="170,64 264,108 170,152 76,108"
            fill="#1E293B"
            stroke={accentColor}
            strokeWidth={2.5}
          />
          <polygon
            points="76,108 170,152 170,256 76,212"
            fill="#0F172A"
            stroke={withAlpha(accentColor, 0.7)}
            strokeWidth={2.5}
          />
          <polygon
            points="264,108 170,152 170,256 264,212"
            fill="#172554"
            stroke={secondaryAccent}
            strokeWidth={2.5}
          />
        </g>
      ) : (
        <g>
          <rect
            x={86}
            y={94}
            width={168}
            height={146}
            rx={32}
            fill={`url(#body-${uid})`}
            stroke={`url(#rim-${uid})`}
            strokeWidth={3}
          />
          <circle
            cx={170}
            cy={167}
            r={44}
            fill="#020617"
            stroke={accentColor}
            strokeWidth={2.8}
          />
          <circle cx={170} cy={167} r={22} fill={withAlpha(accentColor, 0.25)} stroke={secondaryAccent} strokeWidth={2} />
        </g>
      )}

      {/* خط اسکن نوری متحرک روی ماکت */}
      <rect x={44} y={scanY} width={252} height={24} fill={`url(#scan-${uid})`} />

      {/* برچسب راهنمای اسلات محصول (فقط در حالت ماکت دیده می‌شود؛ با قرار دادن عکس واقعی خودکار حذف می‌شود) */}
      <g transform="translate(170, 294)">
        <rect
          x={-114}
          y={-22}
          width={228}
          height={44}
          rx={12}
          fill="rgba(15, 23, 42, 0.92)"
          stroke={withAlpha(accentColor, 0.65)}
          strokeWidth={1.6}
        />
        <text
          x={0}
          y={slotHint ? -3 : 6}
          textAnchor="middle"
          fill="#F8FAFC"
          fontFamily={DEFAULT_FONT_FAMILY}
          fontSize={16}
          fontWeight={800}
        >
          {label ?? 'جایگاه عکس محصول واقعی'}
        </text>
        {slotHint ? (
          <text
            x={0}
            y={14}
            textAnchor="middle"
            fill={accentColor}
            fontFamily={DEFAULT_MONO_FAMILY}
            fontSize={11.5}
            fontWeight={600}
          >
            {slotHint}
          </text>
        ) : null}
      </g>
    </svg>
  );
};

export interface ProductPackshotProps {
  /** مسیر عکس محصول واقعی (مثلاً import hero from './products/hero.png' یا staticFile('products/hero.png')) */
  src?: string;
  /** نام محصول برای نمایش روی ماکت موقت */
  label?: string;
  /** راهنمای مسیر فایل محلی روی ماکت موقت (مثلاً products/earbud.png) */
  slotHint?: string;
  /** فرم ماکت برداری در صورت نبود عکس واقعی */
  mockupShape?: ProductMockupShape;
  width?: number;
  height?: number;
  stageStyle?: ProductStageStyle;
  accentColor?: string;
  secondaryAccent?: string;
  entryStyle?: ProductEntryStyle;
  entryDelay?: number;
  floatAmplitude?: number;
  tilt3D?: boolean;
  specularSweep?: boolean;
  contactShadow?: boolean;
  objectFit?: 'contain' | 'cover';
  /** گردی گوشه عکس (برای عکس‌های مستطیلی بدون برش پس‌زمینه) */
  borderRadius?: number;
  /** سایه دور سیلوئت عکس PNG بدون پس‌زمینه */
  cutoutDropShadow?: boolean;
  style?: React.CSSProperties;
  /** برای قرار دادن ProductCalloutها روی محصول */
  children?: React.ReactNode;
}

/**
 * ProductPackshot — استیج استودیویی ۱۰۰٪ کدی برای نمایش عکس محصول واقعی
 * با قابلیت Fallback هوشمند:
 * - اگر عکس واقعی موجود باشد (چه در AI Studio و چه روی لوکال)، عکس واقعی با نورپردازی، سایه تماس،
 *   انیمیشن شناور، چرخش سه‌بعدی نرم و درخشش استودیویی نمایش داده می‌شود.
 * - اگر هنوز عکس واقعی اضافه نشده باشد، بدون خطا یک ماکت برداری صنعتی با همان ابعاد نشان می‌دهد.
 */
export const ProductPackshot: React.FC<ProductPackshotProps> = ({
  src,
  label,
  slotHint,
  mockupShape = 'gadget',
  width = 460,
  height = 460,
  stageStyle = 'pedestal',
  accentColor = '#38BDF8',
  secondaryAccent = '#FBBF24',
  entryStyle = 'pop',
  entryDelay = 0,
  floatAmplitude = 10,
  tilt3D = true,
  specularSweep = true,
  contactShadow = true,
  objectFit = 'contain',
  borderRadius = 24,
  cutoutDropShadow = true,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const photoStatus = useProductPhotoStatus(src);

  const entry =
    entryStyle === 'none' ? 1 : springPreset(frame, fps, entryDelay, 'cinematic');

  const floatWave = Math.sin((frame - entryDelay) * 0.085);
  const floatY = floatWave * floatAmplitude * entry;

  let entryScale = 1;
  let entryTranslateY = 0;
  let entryRotateY = 0;

  if (entryStyle === 'pop') {
    entryScale = 0.72 + entry * 0.28;
    entryTranslateY = (1 - entry) * 34;
  } else if (entryStyle === 'rise') {
    entryScale = 0.92 + entry * 0.08;
    entryTranslateY = (1 - entry) * 90;
  } else if (entryStyle === 'tilt-in') {
    entryScale = 0.82 + entry * 0.18;
    entryRotateY = (1 - entry) * -28;
  }

  const idleRotateY = tilt3D ? Math.sin(frame * 0.045) * 9 : 0;
  const idleRotateX = tilt3D ? Math.cos(frame * 0.038) * 4.5 : 0;

  // سایه تماس وقتی محصول بالاتر می‌رود کوچک‌تر و نرم‌تر می‌شود
  const shadowScale = clamp(1 - floatWave * 0.09, 0.82, 1.12) * entry;
  const shadowOpacity = clamp(0.56 - floatWave * 0.14, 0.25, 0.72) * entry;

  // درخشش عبوری استودیویی هر ۲.۵ ثانیه یک‌بار
  const sweepCycle = ((frame - entryDelay) % 75) / 75;
  const sweepX = rangeMap(sweepCycle, 0.18, 0.52, -135, 165, 'easeInOut');
  const sweepOpacity =
    sweepCycle > 0.16 && sweepCycle < 0.54
      ? Math.sin(((sweepCycle - 0.16) / 0.38) * Math.PI) * 0.34
      : 0;

  const isCardFrame =
    stageStyle === 'glass-card' || stageStyle === 'blueprint-frame';

  return (
    <ProductPackshotContext.Provider
      value={{ width, height, accentColor, entryDelay }}
    >
      <div
        style={{
          position: 'relative',
          width,
          height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: entry,
          ...style,
        }}
      >
        {/* هاله نوری استودیویی هم‌رنگ با پریست صحنه */}
        {stageStyle !== 'minimal' ? (
          <div
            style={{
              position: 'absolute',
              inset: -width * 0.12,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${withAlpha(
                accentColor,
                0.3
              )} 0%, ${withAlpha(secondaryAccent, 0.1)} 42%, transparent 72%)`,
              pointerEvents: 'none',
            }}
          />
        ) : null}

        {/* پایه/پدیستال استودیویی کدنویسی‌شده */}
        {stageStyle === 'pedestal' ? (
          <svg
            width={width * 1.1}
            height={height * 0.34}
            viewBox="0 0 500 160"
            style={{
              position: 'absolute',
              bottom: -height * 0.1,
              left: -width * 0.05,
              pointerEvents: 'none',
            }}
          >
            <ellipse
              cx={250}
              cy={100}
              rx={210 * entry}
              ry={44 * entry}
              fill={withAlpha(accentColor, 0.12)}
              stroke={withAlpha(accentColor, 0.55)}
              strokeWidth={2.5}
            />
            <ellipse
              cx={250}
              cy={100}
              rx={162 * entry}
              ry={31 * entry}
              fill="rgba(15, 23, 42, 0.78)"
              stroke={withAlpha(secondaryAccent, 0.45)}
              strokeWidth={1.8}
            />
            <ellipse
              cx={250}
              cy={96}
              rx={124 * shadowScale}
              ry={21 * shadowScale}
              fill={`rgba(2, 6, 23, ${shadowOpacity.toFixed(2)})`}
            />
          </svg>
        ) : contactShadow ? (
          <div
            style={{
              position: 'absolute',
              bottom: -14,
              width: width * 0.68,
              height: Math.max(24, height * 0.09),
              borderRadius: '50%',
              background: `radial-gradient(ellipse, rgba(2, 6, 23, ${shadowOpacity.toFixed(
                2
              )}) 0%, transparent 72%)`,
              transform: `scale(${shadowScale.toFixed(3)})`,
              pointerEvents: 'none',
            }}
          />
        ) : null}

        {/* بدنه اصلی محصول (با پرسپکتیو سه‌بعدی و شناوری) */}
        <div
          style={{
            position: 'relative',
            width: isCardFrame ? width * 0.92 : width,
            height: isCardFrame ? height * 0.92 : height,
            borderRadius: isCardFrame ? borderRadius : 0,
            background:
              stageStyle === 'glass-card'
                ? 'linear-gradient(155deg, rgba(30, 41, 59, 0.92), rgba(15, 23, 42, 0.96))'
                : stageStyle === 'blueprint-frame'
                  ? 'rgba(8, 16, 36, 0.86)'
                  : 'transparent',
            border:
              stageStyle === 'glass-card'
                ? `2px solid ${withAlpha(accentColor, 0.48)}`
                : stageStyle === 'blueprint-frame'
                  ? `2px dashed ${withAlpha(accentColor, 0.55)}`
                  : 'none',
            boxShadow:
              stageStyle === 'glass-card'
                ? `0 24px 60px rgba(2, 6, 23, 0.65), inset 0 1px 0 ${withAlpha(
                    '#FFFFFF',
                    0.18
                  )}`
                : 'none',
            overflow: isCardFrame ? 'hidden' : 'visible',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: isCardFrame ? 24 : 0,
            transform: `perspective(1200px) translate3d(0, ${(
              entryTranslateY + floatY
            ).toFixed(2)}px, 0) scale(${entryScale.toFixed(3)}) rotateY(${(
              entryRotateY + idleRotateY
            ).toFixed(2)}deg) rotateX(${idleRotateX.toFixed(2)}deg)`,
          }}
        >
          {photoStatus === 'loaded' && src ? (
            <Img
              src={src}
              style={{
                width: '100%',
                height: '100%',
                objectFit,
                borderRadius: isCardFrame ? Math.max(8, borderRadius - 10) : borderRadius,
                filter: cutoutDropShadow
                  ? `drop-shadow(0 20px 28px rgba(2, 6, 23, 0.55)) drop-shadow(0 0 22px ${withAlpha(
                      accentColor,
                      0.22
                    )})`
                  : undefined,
              }}
            />
          ) : (
            <ProductMockupVector
              shape={mockupShape}
              accentColor={accentColor}
              secondaryAccent={secondaryAccent}
              label={label}
              slotHint={slotHint}
              frame={frame}
            />
          )}

          {/* افکت نور درخشش عبوری: در حالت عکس PNG شفاف، دقیقاً روی سیلوئت خود محصول ماسک می‌شود */}
          {specularSweep && sweepOpacity > 0.01 ? (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                borderRadius: isCardFrame ? borderRadius : 0,
                pointerEvents: 'none',
                ...(photoStatus === 'loaded' && src && !isCardFrame
                  ? {
                      maskImage: `url("${src}")`,
                      WebkitMaskImage: `url("${src}")`,
                      maskSize: objectFit,
                      WebkitMaskSize: objectFit,
                      maskRepeat: 'no-repeat',
                      WebkitMaskRepeat: 'no-repeat',
                      maskPosition: 'center',
                      WebkitMaskPosition: 'center',
                    }
                  : {}),
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '-25%',
                  left: `${sweepX.toFixed(1)}%`,
                  width: '32%',
                  height: '150%',
                  background: `linear-gradient(90deg, transparent, rgba(255,255,255,${sweepOpacity.toFixed(
                    3
                  )}), transparent)`,
                  transform: 'skewX(-24deg)',
                }}
              />
            </div>
          ) : null}
        </div>

        {/* لایه Calloutهای SVG و برچسب‌های فنی روی محصول */}
        {children}
      </div>
    </ProductPackshotContext.Provider>
  );
};

export interface ProductCalloutProps {
  /** مختصات افقی نقطه هدف روی محصول (0 تا 1) */
  anchorX: number;
  /** مختصات عمودی نقطه هدف روی محصول (0 تا 1) */
  anchorY: number;
  /** مختصات افقی کارت توضیح (می‌تواند بیرون از 0..1 باشد، مثلاً 1.12 یا -0.15) */
  labelX: number;
  /** مختصات عمودی کارت توضیح (0 تا 1) */
  labelY: number;
  title: string;
  detail?: string;
  accentColor?: string;
  delay?: number;
  align?: 'left' | 'right';
}

/**
 * ProductCallout — خط راهنمای فنی SVG با نقطه پالس‌دار و کارت مشخصات فارسی/انگلیسی روی عکس محصول
 */
export const ProductCallout: React.FC<ProductCalloutProps> = ({
  anchorX,
  anchorY,
  labelX,
  labelY,
  title,
  detail,
  accentColor,
  delay = 14,
  align,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ctx = useContext(ProductPackshotContext);

  const color = accentColor ?? ctx.accentColor;
  const startFrame = ctx.entryDelay + delay;
  const dotPop = springPreset(frame, fps, startFrame, 'snappy');
  const lineProgress = rangeMap(frame, startFrame + 4, startFrame + 20, 0, 1, 'cinematic');
  const cardPop = springPreset(frame, fps, startFrame + 12, 'smooth');

  const ax = anchorX * ctx.width;
  const ay = anchorY * ctx.height;
  const lx = labelX * ctx.width;
  const ly = labelY * ctx.height;

  const resolvedAlign = align ?? (lx >= ax ? 'left' : 'right');
  const elbowX = ax + (lx - ax) * 0.42;
  const pathD = `M ${ax.toFixed(1)} ${ay.toFixed(1)} L ${elbowX.toFixed(1)} ${ly.toFixed(
    1
  )} L ${lx.toFixed(1)} ${ly.toFixed(1)}`;
  const dash = drawSvgPath(pathD, lineProgress);

  const pulse = 1 + Math.sin(frame * 0.16) * 0.25;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'visible',
      }}
    >
      <svg
        width={ctx.width}
        height={ctx.height}
        viewBox={`0 0 ${ctx.width} ${ctx.height}`}
        style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
      >
        <path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={dash.strokeDasharray}
          strokeDashoffset={dash.strokeDashoffset}
        />
        <circle
          cx={ax}
          cy={ay}
          r={13 * pulse * dotPop}
          fill={withAlpha(color, 0.24)}
        />
        <circle
          cx={ax}
          cy={ay}
          r={5.5 * dotPop}
          fill="#FFFFFF"
          stroke={color}
          strokeWidth={2.5}
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          left: lx,
          top: ly,
          transform: `translate(${resolvedAlign === 'left' ? '8px' : 'calc(-100% - 8px)'}, -50%) scale(${(
            0.85 +
            cardPop * 0.15
          ).toFixed(3)})`,
          opacity: cardPop,
          backgroundColor: 'rgba(11, 17, 38, 0.94)',
          border: `2px solid ${withAlpha(color, 0.72)}`,
          borderRadius: 14,
          padding: '10px 16px',
          minWidth: 168,
          maxWidth: 250,
          direction: 'rtl',
          textAlign: 'right',
          fontFamily: DEFAULT_FONT_FAMILY,
          boxShadow: '0 10px 26px rgba(2, 6, 23, 0.55)',
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.2,
          }}
        >
          <BidiText text={title} />
        </div>
        {detail ? (
          <div
            style={{
              marginTop: 4,
              fontSize: 16,
              fontWeight: 600,
              color,
              lineHeight: 1.25,
            }}
          >
            <BidiText text={detail} />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export interface ProductCompareItem {
  src?: string;
  label: string;
  spec?: string;
  slotHint?: string;
  mockupShape?: ProductMockupShape;
  accentColor?: string;
  isWinner?: boolean;
}

export interface ProductCompareStageProps {
  left: ProductCompareItem;
  right: ProductCompareItem;
  vsLabel?: string;
  entryDelay?: number;
}

/**
 * ProductCompareStage — صحنه مقایسه دوتایی محصولات واقعی (خودکار سازگار با 9:16 و 16:9)
 */
export const ProductCompareStage: React.FC<ProductCompareStageProps> = ({
  left,
  right,
  vsLabel = 'VS',
  entryDelay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stage = useResponsiveStage();
  const vsPop = springPreset(frame, fps, entryDelay + 12, 'pop');

  const cardSize = stage.isLandscape ? 370 : 340;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: stage.isLandscape ? 'row' : 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: stage.isLandscape ? 54 : 34,
        width: '100%',
      }}
    >
      {[left, right].map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx === 1 ? (
            <div
              style={{
                width: 78,
                height: 78,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #F59E0B, #EF4444)',
                border: '3px solid #FEF08A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: DEFAULT_FONT_FAMILY,
                fontSize: 28,
                fontWeight: 900,
                color: '#FFFFFF',
                transform: `scale(${vsPop.toFixed(3)})`,
                boxShadow: '0 10px 28px rgba(239, 68, 68, 0.4)',
                flexShrink: 0,
              }}
            >
              {vsLabel}
            </div>
          ) : null}

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <ProductPackshot
              src={item.src}
              label={item.label}
              slotHint={item.slotHint}
              mockupShape={item.mockupShape ?? 'gadget'}
              width={cardSize}
              height={cardSize * 0.82}
              stageStyle={item.isWinner ? 'glass-card' : 'blueprint-frame'}
              accentColor={item.accentColor ?? (idx === 0 ? '#38BDF8' : '#FBBF24')}
              entryDelay={entryDelay + idx * 8}
              floatAmplitude={7}
            />
            <div
              style={{
                direction: 'rtl',
                textAlign: 'center',
                fontFamily: DEFAULT_FONT_FAMILY,
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF' }}>
                <BidiText text={item.label} />
              </div>
              {item.spec ? (
                <div
                  style={{
                    marginTop: 4,
                    fontSize: 20,
                    fontWeight: 600,
                    color: item.accentColor ?? '#94A3B8',
                  }}
                >
                  <BidiText text={item.spec} />
                </div>
              ) : null}
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};
