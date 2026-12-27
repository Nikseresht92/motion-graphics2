import React from 'react';
import {
  BRIGHT_PALETTE,
  Burst,
  DEFAULT_FONT_FAMILY,
  StatusStamp,
  seededRandom,
} from '../../../engine';

const {
  ink: INK,
  coral: CORAL,
  teal: TEAL,
  yellow: YELLOW,
  violet: VIOLET,
  pink: PINK,
  sky: SKY,
} = BRIGHT_PALETTE;

export const BigEarbud: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  flip?: boolean;
  tipScale?: number;
  tipColor?: string;
  bodyColor?: string;
  accent?: string;
  opacity?: number;
}> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
  flip = false,
  tipScale = 1,
  tipColor = PINK,
  bodyColor = '#FFFFFF',
  accent = CORAL,
  opacity = 1,
}) => (
  <g
    transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -scale : scale} ${scale})`}
    opacity={opacity}
  >
    {/* سایه سخت */}
    <ellipse cx={26} cy={308} rx={150} ry={30} fill={INK} opacity={0.25} />
    {/* ساقه: از زیر بدنه به پایین، با شیب ملایم به سمت جلو */}
    <g transform="rotate(-7 95 60)">
      <rect x={56} y={38} width={88} height={258} rx={44} fill={bodyColor} stroke={INK} strokeWidth={12} />
      <rect x={80} y={74} width={40} height={182} rx={20} fill={accent} opacity={0.45} />
      <circle cx={100} cy={264} r={12} fill={INK} />
      <circle cx={100} cy={228} r={7} fill={INK} opacity={0.55} />
    </g>
    {/* بدنه اصلی */}
    <ellipse cx={45} cy={-5} rx={128} ry={115} fill={bodyColor} stroke={INK} strokeWidth={13} />
    <ellipse cx={74} cy={-24} rx={90} ry={80} fill={accent} opacity={0.3} />
    <path
      d="M-30 -84 C12 -112 80 -108 118 -66"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth={22}
      strokeLinecap="round"
      opacity={0.95}
    />
    <circle cx={94} cy={32} r={19} fill={accent} stroke={INK} strokeWidth={8} />
    <circle cx={94} cy={32} r={7} fill="#FFFFFF" />
    {/* نازل: از سمت چپ بدنه به سمت کانال گوش */}
    <path
      d="M-68 -38 L-132 -26 L-132 26 L-68 42 Z"
      fill="#D7E6F5"
      stroke={INK}
      strokeWidth={10}
      strokeLinejoin="round"
    />
    {/* سری سیلیکونی در نمای جانبی: گنبد پروفایل روی نازل، دهانه رو به کانال */}
    <g transform={`translate(-132 0) scale(${tipScale}) translate(132 0)`}>
      <path
        d="M-128 -50 C-172 -68 -210 -42 -217 0 C-210 42 -172 68 -128 50 C-116 32 -116 -32 -128 -50 Z"
        fill={tipColor}
        stroke={INK}
        strokeWidth={12}
        strokeLinejoin="round"
      />
      <path
        d="M-154 -54 C-140 -30 -140 30 -154 54"
        fill="none"
        stroke={INK}
        strokeWidth={7}
        opacity={0.4}
      />
      <ellipse cx={-210} cy={0} rx={14} ry={30} fill="#7C2440" opacity={0.9} />
      <path
        d="M-198 -36 C-184 -18 -184 18 -198 36"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={11}
        strokeLinecap="round"
        opacity={0.85}
      />
    </g>
  </g>
);

/**
 * گوش در نمای جانبی. قرارداد جهت: گوش راست با جلوی صورت به سمت چپ تصویر
 * (تراگوس جلوی کانال، لبه هلیکس در پشت/راست، لاله پایین) و گوش چپ آینه آن است.
 */
export const EarDiagram: React.FC<{
  x: number;
  y: number;
  scale?: number;
  side?: 'left' | 'right';
  skin?: string;
}> = ({ x, y, scale = 1, side = 'right', skin = '#FFBE82' }) => (
  <g
    transform={`translate(${x} ${y}) scale(${side === 'left' ? -scale : scale} ${scale})`}
  >
    {/* سایه سخت */}
    <path
      d="M-58 -248 C38 -292 158 -228 196 -104 C226 -4 204 128 128 214 C96 250 60 268 22 272 C-18 302 -92 298 -118 240 C-134 204 -126 158 -132 96 C-140 10 -132 -96 -104 -172 C-92 -208 -78 -232 -58 -248 Z"
      fill={INK}
      opacity={0.28}
      transform="translate(20 24)"
    />
    {/* پوسته بیرونی گوش راست: جلو چپ، پشت راست */}
    <path
      d="M-58 -248 C38 -292 158 -228 196 -104 C226 -4 204 128 128 214 C96 250 60 268 22 272 C-18 302 -92 298 -118 240 C-134 204 -126 158 -132 96 C-140 10 -132 -96 -104 -172 C-92 -208 -78 -232 -58 -248 Z"
      fill={skin}
      stroke={INK}
      strokeWidth={15}
      strokeLinejoin="round"
    />
    {/* لبه هلیکس در بالا و پشت */}
    <path
      d="M-52 -188 C34 -218 122 -164 146 -62 C164 16 146 108 92 168"
      fill="none"
      stroke="#D97A3D"
      strokeWidth={22}
      strokeLinecap="round"
      opacity={0.9}
    />
    {/* آنتی‌هلیکس */}
    <path
      d="M-6 -96 C52 -78 78 -28 66 36 C58 82 30 116 -8 128"
      fill="none"
      stroke="#B84E22"
      strokeWidth={17}
      strokeLinecap="round"
      opacity={0.9}
    />
    <path
      d="M66 36 C40 18 6 20 -20 44"
      fill="none"
      stroke="#B84E22"
      strokeWidth={14}
      strokeLinecap="round"
      opacity={0.8}
    />
    {/* کونکا و دهانه کانال */}
    <ellipse cx={-28} cy={28} rx={64} ry={86} fill="#A85A38" opacity={0.65} />
    <ellipse
      cx={-42}
      cy={22}
      rx={32}
      ry={45}
      fill="#5E2A1E"
      transform="rotate(-8 -42 22)"
    />
    {/* تراگوس: زائده جلوی کانال، سمت صورت */}
    <path
      d="M-118 -8 C-92 -24 -70 -10 -72 24 C-74 58 -96 80 -118 68 C-136 50 -136 10 -118 -8 Z"
      fill="#F5A968"
      stroke={INK}
      strokeWidth={10}
      strokeLinejoin="round"
    />
    {/* آنتی‌تراگوس */}
    <path
      d="M24 126 C50 114 72 132 64 158 C56 182 24 184 10 162 C0 146 6 132 24 126 Z"
      fill="#F5A968"
      stroke={INK}
      strokeWidth={6}
      strokeLinejoin="round"
      opacity={0.9}
    />
    {/* لاله گوش پایین */}
    <path
      d="M-96 196 C-60 238 8 248 54 222 C30 262 -34 282 -76 256 C-104 238 -110 216 -96 196 Z"
      fill="#F5A968"
      opacity={0.85}
    />
    <path
      d="M-104 -150 C-84 -196 -30 -226 34 -222"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth={16}
      strokeLinecap="round"
      opacity={0.7}
    />
  </g>
);

/** موج‌های بیس فراری از درز شل + نت‌های موسیقی */
export const BassWaves: React.FC<{
  x: number;
  y: number;
  frame: number;
  color?: string;
  leak?: boolean;
  scale?: number;
}> = ({ x, y, frame, color = VIOLET, leak = false, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {[0, 1, 2].map((i) => {
      const p = ((frame * 0.024 + i / 3) % 1 + 1) % 1;
      const r = 52 + p * 190;
      return (
        <path
          key={i}
          d={`M${-r * 0.72} ${-r * 0.72} A${r} ${r} 0 0 1 ${-r * 0.72} ${r * 0.72}`}
          fill="none"
          stroke={i % 2 === 0 ? color : YELLOW}
          strokeWidth={24 - p * 9}
          strokeLinecap="round"
          opacity={(1 - p) * 0.95}
          transform={leak ? `translate(${-p * 60} ${-p * 120}) rotate(${-20 * p})` : undefined}
        />
      );
    })}
    {leak
      ? Array.from({ length: 7 }, (_, i) => {
          const p = ((frame * 0.032 + i / 7) % 1 + 1) % 1;
          const px = -40 - p * 210 + Math.sin(i * 2.4) * 44;
          const py = -50 - p * 300;
          return (
            <text
              key={`note-${i}`}
              x={px}
              y={py}
              fontSize={88 - p * 24}
              fontWeight={900}
              fill={i % 2 === 0 ? YELLOW : '#FFFFFF'}
              stroke={INK}
              strokeWidth={2}
              opacity={1 - p}
              transform={`rotate(${-24 + p * 40} ${px} ${py})`}
            >
              ♪
            </text>
          );
        })
      : null}
  </g>
);

export const SodaBottle: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  capLoose: number;
}> = ({ x, y, scale = 1, frame, capLoose }) => {
  const capRotate = -5 - capLoose * 22 + Math.sin(frame * 0.4) * 5 * capLoose;
  const capX = capLoose * 54;
  const capY = -capLoose * 34 + Math.sin(frame * 0.5) * 9 * capLoose;
  // سیلوئت بطری: دهانه، گردن، شانه منحنی، بدنه و کف گلبرگی
  const silhouette =
    'M-58 -318 L58 -318 L62 -252 C62 -228 84 -214 112 -188 C162 -142 188 -78 188 30 L188 318 C188 366 172 398 140 416 Q116 436 90 420 Q66 438 40 422 Q16 440 -8 424 Q-32 440 -58 422 Q-84 438 -108 420 Q-134 436 -154 412 C-178 392 -188 360 -188 318 L-188 30 C-188 -78 -162 -142 -112 -188 C-84 -214 -62 -228 -62 -252 Z';
  const foamPulse = 1 + Math.sin(frame * 0.35) * 0.12;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id="soda-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E8FAFF" />
          <stop offset="45%" stopColor="#BDEFFF" />
          <stop offset="100%" stopColor="#7FD4F2" />
        </linearGradient>
        <linearGradient id="soda-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF9A3D" />
          <stop offset="45%" stopColor="#FF5A2D" />
          <stop offset="100%" stopColor="#E8321E" />
        </linearGradient>
        <linearGradient id="soda-label" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFB300" />
          <stop offset="50%" stopColor="#FFD93D" />
          <stop offset="100%" stopColor="#FF9E00" />
        </linearGradient>
        <linearGradient id="soda-cap" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FF7A5C" />
          <stop offset="50%" stopColor="#FF4D3D" />
          <stop offset="100%" stopColor="#D92B1F" />
        </linearGradient>
        <clipPath id="soda-clip">
          <path d={silhouette} />
        </clipPath>
      </defs>

      {/* برست گاز پشت در بطری */}
      <Burst
        x={6}
        y={-378}
        r={150 + capLoose * 95 + Math.sin(frame * 0.3) * 14}
        fill={YELLOW}
        rotate={frame * 0.5}
        opacity={0.5 + capLoose * 0.42}
      />
      {/* سایه زیر بطری */}
      <ellipse cx={16} cy={456} rx={196} ry={34} fill={INK} opacity={0.28} />

      {/* بدنه شیشه‌ای */}
      <path d={silhouette} fill="url(#soda-glass)" fillOpacity={0.92} />

      <g clipPath="url(#soda-clip)">
        {/* مایع با سطح موج‌دار */}
        <path
          d="M-196 -128 C-130 -160 -70 -110 0 -134 C70 -158 130 -112 196 -140 L196 452 L-196 452 Z"
          fill="url(#soda-liquid)"
        />
        {/* کف روی سطح مایع */}
        {[-168, -118, -64, -10, 46, 100, 152].map((fx, i) => (
          <circle
            key={`foam-${fx}`}
            cx={fx}
            cy={-140 + Math.sin(frame * 0.22 + i * 1.9) * 7}
            r={(24 + (i % 3) * 8) * foamPulse}
            fill="#FFF3D6"
            opacity={0.95}
          />
        ))}
        <path
          d="M-196 -128 C-130 -160 -70 -110 0 -134 C70 -158 130 -112 196 -140"
          fill="none"
          stroke="#FFE9B8"
          strokeWidth={16}
          strokeLinecap="round"
        />
        {/* حباب‌های بالارونده داخل نوشابه */}
        {Array.from({ length: 30 }, (_, i) => {
          const bx =
            -152 + seededRandom(900 + i * 3) * 304 + Math.sin(frame * 0.13 + i * 2.1) * 9;
          const speed = 2.2 + seededRandom(1200 + i) * 3.4;
          const by = 404 - ((frame * speed + i * 53) % 516);
          const r = 5 + seededRandom(1500 + i) * 15;
          return (
            <g key={`bubble-${i}`} opacity={0.85}>
              <circle cx={bx} cy={by} r={r} fill="#FFFFFF" opacity={0.5} />
              <circle cx={bx - r * 0.32} cy={by - r * 0.32} r={r * 0.34} fill="#FFFFFF" opacity={0.95} />
            </g>
          );
        })}

        {/* برچسب منحنی دور بدنه */}
        <path
          d="M-196 126 Q0 96 196 126 L196 292 Q0 322 -196 292 Z"
          fill="url(#soda-label)"
          stroke={INK}
          strokeWidth={11}
        />
        <path
          d="M-196 238 C-120 190 -52 272 26 224 C92 184 146 244 196 212"
          fill="none"
          stroke={TEAL}
          strokeWidth={30}
          strokeLinecap="round"
        />
        <path
          d="M-196 262 C-120 218 -52 292 26 248 C92 212 146 266 196 238"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={12}
          strokeLinecap="round"
          opacity={0.9}
        />
        {/* نشان حبابی وسط برچسب، بدون برند */}
        <circle cx={0} cy={186} r={58} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
        <circle cx={-20} cy={204} r={16} fill="#BDEFFF" stroke={INK} strokeWidth={6} />
        <circle cx={14} cy={182} r={24} fill="#FF7A2D" stroke={INK} strokeWidth={6} />
        <circle cx={24} cy={212} r={11} fill={YELLOW} stroke={INK} strokeWidth={5} />
        <circle cx={-28} cy={168} r={9} fill={TEAL} stroke={INK} strokeWidth={4} />
        {/* سایه لبه‌های برچسب برای حس انحنا */}
        <rect x={-196} y={96} width={44} height={226} fill={INK} opacity={0.16} />
        <rect x={152} y={96} width={44} height={226} fill={INK} opacity={0.22} />

        {/* سایه سمت راست بدنه */}
        <path
          d="M118 -170 C164 -120 188 -60 188 40 L188 452 L118 452 C140 260 140 -20 118 -170 Z"
          fill="#0B5E7A"
          opacity={0.2}
        />
        {/* برق عمودی شیشه */}
        <path
          d="M-136 -116 C-154 40 -152 220 -128 356"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={26}
          strokeLinecap="round"
          opacity={0.42}
        />
        <path
          d="M-96 -150 C-108 -40 -106 120 -92 300"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={13}
          strokeLinecap="round"
          opacity={0.65}
        />
        <path
          d="M-118 -196 C-78 -226 -20 -238 34 -228"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={15}
          strokeLinecap="round"
          opacity={0.7}
        />
        {/* قطره‌های شبنم روی بدنه */}
        {Array.from({ length: 18 }, (_, i) => {
          const upper = i < 7;
          const dx = -158 + seededRandom(2100 + i * 7) * 316;
          const dy = upper
            ? -96 + seededRandom(2300 + i * 5) * 180
            : 322 + seededRandom(2500 + i * 5) * 76;
          const r = 6 + seededRandom(2700 + i) * 8;
          return (
            <g key={`dew-${i}`} opacity={0.9}>
              {i % 4 === 0 ? (
                <path
                  d={`M${dx} ${dy - r * 3.4} L${dx} ${dy - r}`}
                  stroke="#FFFFFF"
                  strokeWidth={5}
                  strokeLinecap="round"
                  opacity={0.55}
                />
              ) : null}
              <ellipse cx={dx} cy={dy} rx={r * 0.78} ry={r * 1.12} fill="#DFF6FF" stroke="#FFFFFF" strokeWidth={3} />
              <circle cx={dx - r * 0.28} cy={dy - r * 0.4} r={r * 0.3} fill="#FFFFFF" />
            </g>
          );
        })}
        {/* فرورفتگی کف بطری */}
        <ellipse cx={0} cy={424} rx={104} ry={22} fill="#B81F12" opacity={0.45} />
      </g>

      {/* خط دور بطری */}
      <path d={silhouette} fill="none" stroke={INK} strokeWidth={14} strokeLinejoin="round" />

      {/* رزوه‌های گردن، زیر درِ شل دیده می‌شوند */}
      {[-296, -276].map((ty) => (
        <path
          key={ty}
          d={`M-60 ${ty} Q0 ${ty + 13} 60 ${ty}`}
          fill="none"
          stroke="#2E9CC4"
          strokeWidth={8}
          strokeLinecap="round"
          opacity={0.85}
        />
      ))}
      {/* حلقه یقه گردن */}
      <rect x={-82} y={-248} width={164} height={36} rx={13} fill="#9ADFFF" stroke={INK} strokeWidth={11} />
      <line x1={-62} y1={-236} x2={62} y2={-236} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.8} />

      {/* دهانه باز بطری */}
      <ellipse cx={0} cy={-318} rx={58} ry={15} fill="#7A2E1D" stroke={INK} strokeWidth={9} />
      <ellipse cx={-8} cy={-320} rx={34} ry={8} fill="#FF8A3D" opacity={0.9} />

      {/* کف سرریز از دهانه و چکه روی گردن */}
      <g opacity={capLoose}>
        {[
          { cx: -52, cy: -326, r: 27 },
          { cx: -24, cy: -340, r: 33 },
          { cx: 8, cy: -344, r: 26 },
          { cx: -66, cy: -302, r: 20 },
        ].map((b, i) => (
          <circle
            key={`spill-${i}`}
            cx={b.cx}
            cy={b.cy + Math.sin(frame * 0.3 + i * 1.6) * 5}
            r={b.r * foamPulse}
            fill="#FFF3D6"
            stroke={INK}
            strokeWidth={6}
          />
        ))}
        {Array.from({ length: 3 }, (_, i) => {
          const p = ((frame * 0.028 + i / 3) % 1 + 1) % 1;
          return (
            <ellipse
              key={`drip-${i}`}
              cx={-72 + Math.sin(i * 2.2) * 8}
              cy={-296 + p * 118}
              rx={11}
              ry={17}
              fill="#FFF3D6"
              stroke={INK}
              strokeWidth={5}
              opacity={1 - p * 0.55}
            />
          );
        })}
      </g>

      {/* درِ پیچی شل: بدنه شیاردار، سطح بالا و نوار پلمب */}
      <g transform={`translate(${capX} ${capY}) rotate(${capRotate} 0 -356)`}>
        <rect x={-88} y={-404} width={176} height={82} rx={18} fill="url(#soda-cap)" stroke={INK} strokeWidth={12} />
        {Array.from({ length: 11 }, (_, i) => -70 + i * 14).map((lx) => (
          <line
            key={lx}
            x1={lx}
            y1={-394}
            x2={lx}
            y2={-348}
            stroke="#8F130B"
            strokeWidth={7}
            strokeLinecap="round"
            opacity={0.55}
          />
        ))}
        <rect x={-88} y={-346} width={176} height={24} fill="#B81F12" opacity={0.85} />
        <line
          x1={-84}
          y1={-346}
          x2={84}
          y2={-346}
          stroke="#FFFFFF"
          strokeWidth={6}
          strokeDasharray="14 11"
          opacity={0.9}
        />
        <ellipse cx={0} cy={-404} rx={88} ry={21} fill="#FF8A70" stroke={INK} strokeWidth={11} />
        <ellipse cx={-16} cy={-408} rx={44} ry={10} fill="#FFFFFF" opacity={0.55} />
        <path
          d="M-66 -392 L-66 -338"
          stroke="#FFFFFF"
          strokeWidth={13}
          strokeLinecap="round"
          opacity={0.65}
        />
      </g>

      {/* فواره گاز از شکاف درِ شل */}
      <g opacity={capLoose}>
        {[-38, -8, 24].map((sx, i) => (
          <path
            key={`spray-${i}`}
            d={`M${sx} -336 Q${sx - 44 - i * 26} ${-430 - i * 22} ${sx - 88 - i * 44} ${-492 - i * 30}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={11 - i * 2}
            strokeLinecap="round"
            strokeDasharray="4 26"
            strokeDashoffset={-frame * 7 - i * 13}
            opacity={0.95 - i * 0.18}
          />
        ))}
        {Array.from({ length: 22 }, (_, i) => {
          const p = ((frame * 0.042 + i / 22) % 1 + 1) % 1;
          const px = -26 - p * 255 + Math.sin(i * 2.7 + frame * 0.08) * (22 + p * 58);
          const py = -338 - p * 196 + p * p * 96;
          return (
            <circle
              key={`fizz-${i}`}
              cx={px}
              cy={py}
              r={9 + (1 - p) * 18}
              fill="#FFFFFF"
              stroke={SKY}
              strokeWidth={6}
              opacity={(1 - p) * 0.98}
            />
          );
        })}
      </g>
    </g>
  );
};

export const TipStand: React.FC<{
  x: number;
  y: number;
  label: string;
  tipScale: number;
  color: string;
  active: number;
  status: 'bad' | 'good' | 'wait';
  frame: number;
}> = ({ x, y, label, tipScale, color, active, status, frame }) => {
  const shake = status === 'bad' ? Math.sin(frame * 0.95) * 9 * active : 0;
  const bob = Math.sin(frame * 0.07 + x) * 6;
  const lift = active * -46;
  const stampScale = 0.4 + active * 1.05;
  return (
    <g transform={`translate(${x + shake} ${y + lift + bob})`}>
      {active > 0.3 ? (
        <Burst x={0} y={-60} r={210} fill={YELLOW} rotate={frame * 0.4} opacity={0.5 * active} />
      ) : null}
      <ellipse cx={8} cy={292} rx={150} ry={32} fill={INK} opacity={0.3} />
      <rect
        x={-148}
        y={-278}
        width={296}
        height={548}
        rx={52}
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth={active > 0.45 ? 14 : 9}
      />
      <rect x={-148} y={-278} width={296} height={548} rx={52} fill={color} opacity={0.14} />
      <BigEarbud
        x={22}
        y={-38}
        scale={0.74}
        rotate={-4}
        tipScale={tipScale}
        tipColor={color}
        accent={color}
      />
      <g transform="translate(0 196)">
        <rect x={-108} y={-50} width={216} height={100} rx={50} fill={color} stroke={INK} strokeWidth={8} />
        <text
          x={0}
          y={18}
          textAnchor="middle"
          fontFamily={DEFAULT_FONT_FAMILY}
          fontSize={54}
          fontWeight={900}
          fill="#FFFFFF"
        >
          {label}
        </text>
      </g>
      {status !== 'wait' && active > 0.2 ? (
        <StatusStamp x={122} y={-232} status={status} scale={stampScale} />
      ) : null}
    </g>
  );
};

