import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ArtPresetBackdrop,
  BidiText,
  DEFAULT_FONT_FAMILY,
  ProductCallout,
  ProductPackshot,
  springPreset,
  useResponsiveStage,
} from '../../../engine';
// ایمپورت کنترل‌شده از پوشه مجاز products/ — اگر فایل هنوز روی لوکال گذاشته نشده باشد،
// پلاگین remotion.config.ts بدون خطا ماکت استودیویی برداری را نمایش می‌دهد.
import demoProductPhoto from '../products/demo-earbuds.png';

/**
 * صحنه ۴: نمایش سیستم معرفی محصول واقعی (ProductPackshot + ProductCallout)
 * - در AI Studio بدون عکس واقعی، ماکت صنعتی برداری همراه با پدیستال، هاله نور،
 *   چرخش سه‌بعدی و خطوط راهنمای SVG نمایش داده می‌شود.
 * - روی لوکال کافیست فایل واقعی (png/webp/jpg) را در products/demo-earbuds.png قرار دهید.
 */
export const Scene4ProductSlot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stage = useResponsiveStage();

  const headerPop = springPreset(frame, fps, 4, 'cinematic');
  const packshotSize = stage.isLandscape ? 430 : 470;

  return (
    <AbsoluteFill>
      <svg
        width={stage.width}
        height={stage.height}
        viewBox={`0 0 ${stage.width} ${stage.height}`}
        style={{ position: 'absolute', inset: 0 }}
      >
        <ArtPresetBackdrop
          preset="studioDark"
          width={stage.width}
          height={stage.height}
          showGrid
        />
      </svg>

      {/* هدر معرفی قابلیت اسلات محصول واقعی */}
      <div
        style={{
          position: 'absolute',
          top: stage.isLandscape ? 54 : 230,
          left: stage.safeRect.left,
          right: stage.safeRect.right,
          textAlign: 'center',
          direction: 'rtl',
          fontFamily: DEFAULT_FONT_FAMILY,
          opacity: headerPop,
          transform: `translate3d(0, ${((1 - headerPop) * 24).toFixed(1)}px, 0)`,
        }}
      >
        <div
          style={{
            fontSize: stage.isLandscape ? 52 : 58,
            fontWeight: 900,
            color: '#FFFFFF',
            textShadow: '0 6px 0 rgba(2, 6, 23, 0.9)',
          }}
        >
          استیج معرفی{' '}
          <span style={{ color: '#38BDF8' }}>محصول واقعی</span>
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: stage.isLandscape ? 25 : 29,
            fontWeight: 700,
            color: '#CBD5E1',
          }}
        >
          <BidiText text="ماکت کدی در پیش‌نمایش AI Studio ← عکس واقعی محصول هنگام رندر لوکال" />
        </div>
      </div>

      {/* مرکز استیج محصول واقعی با پدیستال کدی و Calloutهای فنی */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: stage.isLandscape ? 90 : 30,
        }}
      >
        <ProductPackshot
          src={demoProductPhoto}
          label="اسلات عکس محصول واقعی"
          slotHint="products/demo-earbuds.png"
          mockupShape="earbuds"
          width={packshotSize}
          height={packshotSize}
          stageStyle="pedestal"
          accentColor="#38BDF8"
          secondaryAccent="#FBBF24"
          entryStyle="tilt-in"
          entryDelay={6}
          floatAmplitude={10}
          tilt3D
          specularSweep
        >
          <ProductCallout
            anchorX={0.64}
            anchorY={0.28}
            labelX={stage.isLandscape ? 1.08 : 0.94}
            labelY={0.14}
            title="حذف نویز 42dB"
            detail="تشخیص خودکار عکس PNG"
            accentColor="#38BDF8"
            delay={14}
            align={stage.isLandscape ? 'left' : 'right'}
          />
          <ProductCallout
            anchorX={0.34}
            anchorY={0.58}
            labelX={stage.isLandscape ? -0.08 : 0.06}
            labelY={0.74}
            title="نور و سایه ۱۰۰٪ کدی"
            detail="پدیستال + درخشش استودیویی"
            accentColor="#FBBF24"
            delay={24}
            align={stage.isLandscape ? 'right' : 'left'}
          />
        </ProductPackshot>
      </div>
    </AbsoluteFill>
  );
};
