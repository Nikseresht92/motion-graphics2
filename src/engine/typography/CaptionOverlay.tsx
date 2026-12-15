import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import type { NarrationScript } from '../audio/narration';
import { DEFAULT_FONT_FAMILY, DEFAULT_MONO_FAMILY } from '../context';
import { useResponsiveStage } from '../graphics/ArtPresets';
import { rangeMap, springPreset } from '../core/motion';

/* ============================================================================
   ۱. جداسازی خودکار عبارات انگلیسی و اعداد داخل متن فارسی (Strict Bidi Hygiene)
============================================================================ */

const LTR_TOKEN_RE = /([A-Za-z][A-Za-z0-9._:/+-]*(?:\s+[A-Za-z0-9._:/+-]+)*|@[A-Za-z0-9._-]+)/g;

export interface BidiTextProps {
  text: string;
  ltrColor?: string;
  ltrFontFamily?: string;
}

/**
 * رندر تمیز متن فارسی ترکیبی با کلمات انگلیسی (مثل Three.js، SVG، Remotion، 60fps)
 * بدون بهم‌ریختگی جهت حروف و علائم نگارشی.
 */
export const BidiText: React.FC<BidiTextProps> = ({
  text,
  ltrColor,
  ltrFontFamily = DEFAULT_MONO_FAMILY,
}) => {
  const parts = text.split(LTR_TOKEN_RE);

  return (
    <>
      {parts.map((part, idx) => {
        if (!part) {
          return null;
        }
        const isLtr = idx % 2 === 1;
        if (!isLtr) {
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        }
        return (
          <span
            key={idx}
            dir="ltr"
            style={{
              unicodeBidi: 'isolate',
              display: 'inline-block',
              fontFamily: ltrFontFamily,
              color: ltrColor,
              fontWeight: 800,
              letterSpacing: '0.01em',
            }}
          >
            {part}
          </span>
        );
      })}
    </>
  );
};

/* ============================================================================
   ۲. موتور زیرنویس یکپارچه فارسی (CaptionOverlay)
============================================================================ */

export type CaptionVisualStyle = 'kurzgesagt' | 'minimal' | 'editorial';

export interface CaptionOverlayProps {
  /** اسکریپت ساخته‌شده با defineNarrationScript */
  script: NarrationScript;
  /** استایل بصری زیرنویس */
  style?: CaptionVisualStyle;
  /** رنگ تاکید کلمه فعال یا هایلایت */
  highlightColor?: string;
  /** رنگ متن اصلی */
  textColor?: string;
  /** فعال‌سازی انیمیشن کلمه‌به‌کلمه همگام با ریتم نریشن */
  wordByWord?: boolean;
  /** افست فریم برای تنظیم دقیق سینک روی لوکال پس از اضافه کردن فایل صدا */
  syncOffsetFrames?: number;
  /** مخفی کردن زیرنویس در بازه‌های مشخص (مثلاً صحنه پایانی CTA) */
  hideRanges?: ReadonlyArray<{ readonly from: number; readonly to: number }>;
  /** اندازه فونت سفارشی */
  fontSize?: number;
}

/**
 * کامپوننت زیرنویس فارسی هوشمند متصل به defineNarrationScript.
 * - کاملاً سازگار با ریلز عمودی (9:16) و یوتیوب افقی (16:9)
 * - پشتیبانی خودکار از کلمات انگلیسی داخل متن فارسی (LTR Isolate)
 * - قابل تنظیم دقیق با syncOffsetFrames پس از قرار دادن فایل صدای لوکال
 */
export const CaptionOverlay: React.FC<CaptionOverlayProps> = ({
  script,
  style = 'kurzgesagt',
  highlightColor = '#FEF08A',
  textColor,
  wordByWord = true,
  syncOffsetFrames = 0,
  hideRanges,
  fontSize,
}) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stage = useResponsiveStage();

  const frame = rawFrame - syncOffsetFrames;

  if (hideRanges) {
    for (let i = 0; i < hideRanges.length; i++) {
      const r = hideRanges[i];
      if (rawFrame >= r.from && rawFrame <= r.to) {
        return null;
      }
    }
  }

  const beat = script.getActiveBeat(frame);
  if (!beat) {
    return null;
  }

  const localFrame = frame - beat.from;
  const enter = springPreset(localFrame, fps, 0, 'snappy');
  const exitOpacity = rangeMap(
    frame,
    Math.max(beat.from, beat.end - 6),
    beat.end,
    1,
    0
  );
  const opacity = Math.min(enter, exitOpacity);
  if (opacity <= 0.01) {
    return null;
  }

  const resolvedFontSize =
    fontSize ?? (stage.isLandscape ? 42 : 44);
  const resolvedTextColor =
    textColor ?? (style === 'editorial' ? '#111827' : '#FFFFFF');

  const bottomOffset = stage.isLandscape
    ? 68
    : Math.max(250, stage.safeRect.bottom - 145);

  const containerStyle: React.CSSProperties = {
    position: 'absolute',
    left: stage.safeRect.left,
    right: stage.safeRect.right,
    bottom: bottomOffset,
    display: 'flex',
    justifyContent: 'center',
    pointerEvents: 'none',
    opacity,
    transform: `translate3d(0, ${((1 - enter) * 18).toFixed(1)}px, 0)`,
    zIndex: 80,
  };

  const boxStyle: React.CSSProperties =
    style === 'kurzgesagt'
      ? {
          maxWidth: stage.isLandscape ? 1160 : 880,
          textAlign: 'center',
          direction: 'rtl',
          fontFamily: DEFAULT_FONT_FAMILY,
          fontSize: resolvedFontSize,
          fontWeight: 900,
          lineHeight: 1.48,
          color: resolvedTextColor,
          textShadow:
            '0 5px 0 rgba(9, 10, 38, 0.94), 0 0 24px rgba(9, 10, 38, 0.55)',
        }
      : style === 'editorial'
        ? {
            maxWidth: stage.isLandscape ? 1120 : 860,
            padding: '14px 28px',
            borderRadius: 12,
            backgroundColor: 'rgba(255, 255, 255, 0.94)',
            borderRight: `6px solid ${highlightColor}`,
            boxShadow: '0 12px 30px rgba(15, 23, 42, 0.16)',
            textAlign: 'center',
            direction: 'rtl',
            fontFamily: DEFAULT_FONT_FAMILY,
            fontSize: resolvedFontSize - 4,
            fontWeight: 800,
            lineHeight: 1.5,
            color: resolvedTextColor,
          }
        : {
            maxWidth: stage.isLandscape ? 1120 : 860,
            padding: '12px 26px',
            borderRadius: 16,
            backgroundColor: 'rgba(6, 10, 20, 0.82)',
            border: '1.5px solid rgba(56, 189, 248, 0.28)',
            textAlign: 'center',
            direction: 'rtl',
            fontFamily: DEFAULT_FONT_FAMILY,
            fontSize: resolvedFontSize - 2,
            fontWeight: 800,
            lineHeight: 1.48,
            color: resolvedTextColor,
          };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        {wordByWord ? (
          beat.words.map((w, idx) => {
            const isActive = frame >= w.from && frame <= w.end;
            const isHighlighted =
              beat.highlight !== undefined &&
              beat.highlight.includes(w.text.replace(/[،.؟!؛:«»]/g, ''));
            const wordColor =
              isHighlighted
                ? highlightColor
                : isActive && style !== 'editorial'
                  ? highlightColor
                  : undefined;
            const scale = isActive ? 1.05 : 1;

            return (
              <React.Fragment key={idx}>
                <span
                  style={{
                    display: 'inline-block',
                    color: wordColor,
                    transform: scale !== 1 ? `scale(${scale})` : undefined,
                  }}
                >
                  <BidiText text={w.text} ltrColor={wordColor} />
                </span>
                {idx < beat.words.length - 1 ? ' ' : null}
              </React.Fragment>
            );
          })
        ) : (
          <BidiText text={beat.text} />
        )}
      </div>
    </div>
  );
};
