import React from 'react';
import { BRIGHT_PALETTE } from '../graphics/BoldStyle';
import { blendHexColors } from '../themes';

/**
 * مسکات ثابت کانال: سر بزرگ، دسته‌موی امضادار، هودی فیروزه‌ای و
 * اوت‌لاین ضخیم. کنار HumanCharacter زندگی می‌کند و جای آن را نمی‌گیرد؛
 * هویتش ثابت است و فقط رنگ هودی برای هر موضوع عوض می‌شود.
 * مثل بقیه موتور قطعی و فریم‌محور است؛ مبدا روی زمین زیر پاهاست.
 */

export type MascotEmotion =
  | 'neutral'
  | 'happy'
  | 'surprised'
  | 'confused'
  | 'thinking'
  | 'confident'
  | 'disappointed';

export type MascotPose =
  | 'idle'
  | 'point'
  | 'stop'
  | 'hold'
  | 'shrug'
  | 'celebrate'
  | 'think'
  /** هر دو دست رو به جلو/راست؛ هل‌دادن یا گرفتن یک جسم */
  | 'push'
  /** دست‌ها بالا و بدن عقب؛ پرش از ترس */
  | 'startle'
  /** شست بالا با دست راست */
  | 'thumbsUp'
  /** دست راست جلوی دهان؛ سرفه یا بوکشیدن */
  | 'cough'
  /** خم‌شدن و سرک‌کشیدن با یک دست کنار چشم */
  | 'peek';

export type MascotLook = 'center' | 'left' | 'right' | 'up' | 'down';
export type MascotMouth = 'auto' | 'closed' | 'smile' | 'open' | 'o';

export interface MascotCharacterProps {
  /** موقعیت مرکز زمین زیر پاها */
  x: number;
  y: number;
  scale?: number;
  frame: number;
  fps?: number;
  emotion?: MascotEmotion;
  pose?: MascotPose;
  look?: MascotLook;
  mouth?: MascotMouth;
  /** دهان در حال حرف‌زدن چرخه می‌خورد */
  talking?: boolean;
  autoBlink?: boolean;
  /** چرخش کل بدن دور نقطه زمین؛ مثبت یعنی خم به راست */
  bodyLean?: number;
  /** اسکواش‌استرچ عمودی: کمتر از ۱ فشرده، بیشتر از ۱ کشیده */
  squash?: number;
  /** اسکواش افقی مکمل؛ پیش‌فرض از squash مشتق می‌شود تا حجم حفظ شود */
  stretchX?: number;
  /** چرخش اضافه سر، مثلا برای تکان «نه» */
  headShake?: number;
  /** جابه‌جایی دقیق مردمک به پیکسل محلی؛ روی look سوار می‌شود */
  gazeOffset?: [number, number];
  /** رنگ هودی برای تنوع موضوعی؛ هویت مسکات ثابت می‌ماند */
  hoodieColor?: string;
  skinColor?: string;
  hairColor?: string;
  showGroundShadow?: boolean;
}

const INK = BRIGHT_PALETTE.ink;

interface ArmPoints {
  elbow: [number, number];
  hand: [number, number];
}

const POSES: Record<MascotPose, { left: ArmPoints; right: ArmPoints; headTilt: number; lean: number }> = {
  idle: {
    left: { elbow: [-102, -200], hand: [-96, -126] },
    right: { elbow: [102, -200], hand: [96, -126] },
    headTilt: 0,
    lean: 0,
  },
  point: {
    left: { elbow: [-102, -200], hand: [-96, -126] },
    right: { elbow: [112, -238], hand: [178, -258] },
    headTilt: -3,
    lean: 2,
  },
  stop: {
    left: { elbow: [-102, -200], hand: [-96, -126] },
    right: { elbow: [108, -214], hand: [128, -300] },
    headTilt: 2,
    lean: -2,
  },
  hold: {
    left: { elbow: [-112, -214], hand: [-58, -176] },
    right: { elbow: [112, -214], hand: [58, -176] },
    headTilt: 0,
    lean: 0,
  },
  shrug: {
    left: { elbow: [-116, -230], hand: [-142, -290] },
    right: { elbow: [116, -230], hand: [142, -290] },
    headTilt: 5,
    lean: 0,
  },
  celebrate: {
    left: { elbow: [-118, -300], hand: [-152, -398] },
    right: { elbow: [118, -300], hand: [152, -398] },
    headTilt: -4,
    lean: 0,
  },
  think: {
    left: { elbow: [-102, -200], hand: [-96, -126] },
    right: { elbow: [118, -204], hand: [80, -294] },
    headTilt: 7,
    lean: 2,
  },
  push: {
    left: { elbow: [6, -238], hand: [128, -286] },
    right: { elbow: [118, -224], hand: [196, -238] },
    headTilt: -2,
    lean: 7,
  },
  startle: {
    left: { elbow: [-128, -300], hand: [-164, -414] },
    right: { elbow: [128, -300], hand: [164, -414] },
    headTilt: -5,
    lean: -6,
  },
  thumbsUp: {
    left: { elbow: [-102, -200], hand: [-96, -126] },
    right: { elbow: [120, -206], hand: [152, -292] },
    headTilt: -3,
    lean: 2,
  },
  cough: {
    left: { elbow: [-102, -200], hand: [-96, -126] },
    right: { elbow: [116, -198], hand: [44, -298] },
    headTilt: 9,
    lean: 5,
  },
  peek: {
    left: { elbow: [-102, -200], hand: [-96, -126] },
    right: { elbow: [124, -268], hand: [86, -404] },
    headTilt: -8,
    lean: 9,
  },
};

const LOOK_OFFSET: Record<MascotLook, [number, number]> = {
  center: [0, 0],
  left: [-7, 0],
  right: [7, 0],
  up: [0, -6],
  down: [0, 6],
};

export const MascotCharacter: React.FC<MascotCharacterProps> = ({
  x,
  y,
  scale = 1,
  frame,
  fps = 30,
  emotion = 'neutral',
  pose = 'idle',
  look = 'center',
  mouth = 'auto',
  talking = false,
  autoBlink = true,
  bodyLean = 0,
  squash = 1,
  stretchX,
  headShake = 0,
  gazeOffset,
  hoodieColor = BRIGHT_PALETTE.teal,
  skinColor = '#FFC79A',
  hairColor = '#26324D',
  showGroundShadow = true,
}) => {
  const hoodieShade = blendHexColors(hoodieColor, '#0F172A', 0.26);
  const skinShade = blendHexColors(skinColor, '#9A3412', 0.18);
  const hairHi = blendHexColors(hairColor, '#818CF8', 0.3);
  const p = POSES[pose];

  const bob = Math.sin((frame / fps) * Math.PI * 2 * 0.55) * 4;
  const celebrateBounce = pose === 'celebrate' ? Math.abs(Math.sin(frame * 0.22)) * -14 : 0;
  const bodyY = bob + celebrateBounce;
  const wave = pose === 'celebrate' ? Math.sin(frame * 0.35) * 10 : 0;

  // پلک‌زدن قطعی: هر ~۳٫۷ ثانیه یک پلک ۶ فریمی
  const blinkCycle = ((frame % 112) + 112) % 112;
  const blinking = autoBlink && blinkCycle < 6 && emotion !== 'happy';
  const eyeScaleY = blinking ? 0.12 : 1;

  const baseLook =
    emotion === 'thinking' && look === 'center' ? LOOK_OFFSET.up : LOOK_OFFSET[look];
  const lookOffset: [number, number] = gazeOffset
    ? [baseLook[0] + gazeOffset[0], baseLook[1] + gazeOffset[1]]
    : baseLook;
  const sx = stretchX ?? 1 + (1 - squash) * 0.55;

  const arm = (side: 'left' | 'right') => {
    const a = p[side];
    const sign = side === 'left' ? -1 : 1;
    const shoulder: [number, number] = [sign * 74, -252 + bodyY];
    const elbow: [number, number] = [a.elbow[0], a.elbow[1] + bodyY + (side === 'left' ? wave : -wave) * 0.4];
    const hand: [number, number] = [a.hand[0], a.hand[1] + bodyY + (side === 'left' ? wave : -wave)];
    const d = `M ${shoulder[0]} ${shoulder[1]} Q ${elbow[0]} ${elbow[1]} ${hand[0]} ${hand[1]}`;
    return (
      <g key={side}>
        <path d={d} fill="none" stroke={INK} strokeWidth={47} strokeLinecap="round" />
        <path d={d} fill="none" stroke={hoodieColor} strokeWidth={36} strokeLinecap="round" />
        <path d={d} fill="none" stroke={hoodieShade} strokeWidth={36} strokeLinecap="round" opacity={0.35} strokeDasharray="0 999" />
        {renderHand(hand[0], hand[1], side, pose, skinColor)}
      </g>
    );
  };

  return (
    <g transform={`translate(${x} ${y})`}>
      {showGroundShadow && (
        <ellipse cx={0} cy={6 * scale} rx={104 * scale * sx} ry={17 * scale} fill={INK} opacity={0.22} />
      )}
      <g transform={`rotate(${bodyLean}) scale(${scale * sx} ${scale * squash})`}>

      {/* پاها و کفش‌ها */}
      <g transform={`translate(0 ${bodyY * 0.35})`}>
        <path d="M -44 -96 L -40 -18 L -12 -18 L -10 -96 Z" fill="#2B3A67" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M 44 -96 L 40 -18 L 12 -18 L 10 -96 Z" fill="#22315A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M -58 -20 Q -62 2 -38 2 L -6 2 Q 2 -12 -12 -20 Z" fill={BRIGHT_PALETTE.coral} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M 58 -20 Q 62 2 38 2 L 6 2 Q -2 -12 12 -20 Z" fill={BRIGHT_PALETTE.coral} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M -56 -6 L -8 -6 M 56 -6 L 8 -6" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />
      </g>

      <g transform={`rotate(${p.lean} 0 -120)`}>

        {/* کلاه هودی پشت گردن */}
        <path
          d={`M -58 ${-292 + bodyY} Q 0 ${-338 + bodyY} 58 ${-292 + bodyY} Q 30 ${-262 + bodyY} 0 ${-266 + bodyY} Q -30 ${-262 + bodyY} -58 ${-292 + bodyY} Z`}
          fill={hoodieShade}
          stroke={INK}
          strokeWidth={7}
          strokeLinejoin="round"
        />

        {/* بدن هودی */}
        <path
          d={`M -82 ${-278 + bodyY} Q 0 ${-304 + bodyY} 82 ${-278 + bodyY} L 88 ${-122 + bodyY} Q 86 ${-96 + bodyY} 52 ${-94 + bodyY} L -52 ${-94 + bodyY} Q -86 ${-96 + bodyY} -88 ${-122 + bodyY} Z`}
          fill={hoodieColor}
          stroke={INK}
          strokeWidth={8}
          strokeLinejoin="round"
        />
        <path
          d={`M 40 ${-290 + bodyY} Q 76 ${-276 + bodyY} 82 ${-200 + bodyY} L 86 ${-122 + bodyY} Q 84 ${-100 + bodyY} 54 ${-96 + bodyY} L 40 ${-96 + bodyY} Z`}
          fill={hoodieShade}
          opacity={0.45}
        />
        {/* زیپ و جیب کانگورویی و بندهای هودی */}
        <path d={`M 0 ${-286 + bodyY} L 0 ${-150 + bodyY}`} stroke={INK} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 10" />
        <path
          d={`M -46 ${-152 + bodyY} L 46 ${-152 + bodyY} L 36 ${-106 + bodyY} L -36 ${-106 + bodyY} Z`}
          fill={hoodieShade}
          stroke={INK}
          strokeWidth={6}
          strokeLinejoin="round"
          opacity={0.9}
        />
        <path d={`M -18 ${-282 + bodyY} Q -22 ${-246 + bodyY} -14 ${-228 + bodyY}`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" />
        <path d={`M 18 ${-282 + bodyY} Q 22 ${-246 + bodyY} 14 ${-228 + bodyY}`} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" />
        <circle cx={-14} cy={-224 + bodyY} r={6} fill={BRIGHT_PALETTE.yellow} stroke={INK} strokeWidth={4} />
        <circle cx={14} cy={-224 + bodyY} r={6} fill={BRIGHT_PALETTE.yellow} stroke={INK} strokeWidth={4} />
        {/* نشان ستاره روی سینه؛ امضای مسکات */}
        <path
          d={`M 0 ${-212 + bodyY} l 7 14 l 15 2 l -11 10 l 3 15 l -14 -8 l -14 8 l 3 -15 l -11 -10 l 15 -2 Z`}
          fill={BRIGHT_PALETTE.yellow}
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />

        {/* هر دو بازو جلوی بدن تا دست‌ها در پوز ارائه و فکرکردن خوانا بمانند */}
        {arm('left')}
        {arm('right')}

        {/* سر */}
        <g transform={`translate(0 ${bodyY}) rotate(${p.headTilt + headShake} 0 -330)`}>
          <circle cx={-100} cy={-356} r={24} fill={skinColor} stroke={INK} strokeWidth={7} />
          <circle cx={100} cy={-356} r={24} fill={skinColor} stroke={INK} strokeWidth={7} />
          <circle cx={-100} cy={-356} r={10} fill={skinShade} />
          <circle cx={100} cy={-356} r={10} fill={skinShade} />
          <path
            d="M -104 -368 Q -108 -448 -48 -476 Q 0 -494 48 -476 Q 108 -448 104 -368 Q 102 -290 48 -270 Q 0 -256 -48 -270 Q -102 -290 -104 -368 Z"
            fill={skinColor}
            stroke={INK}
            strokeWidth={8}
            strokeLinejoin="round"
          />
          <path d="M 52 -468 Q 96 -440 92 -360 Q 90 -300 52 -280 Q 74 -372 52 -468 Z" fill={skinShade} opacity={0.5} />
          {/* مو با دسته‌موی امضادار */}
          <path
            d="M -106 -384 Q -112 -470 -40 -492 Q -18 -518 22 -510 Q 44 -540 72 -522 Q 60 -506 78 -496 Q 112 -478 106 -384 Q 92 -424 62 -420 L 44 -440 L 24 -420 L 2 -442 L -20 -420 L -42 -440 L -62 -420 Q -92 -424 -106 -384 Z"
            fill={hairColor}
            stroke={INK}
            strokeWidth={8}
            strokeLinejoin="round"
          />
          <path d="M -70 -470 Q -30 -492 24 -488" fill="none" stroke={hairHi} strokeWidth={10} strokeLinecap="round" opacity={0.8} />
          {/* گونه‌ها */}
          <ellipse cx={-58} cy={-318} rx={17} ry={10} fill={BRIGHT_PALETTE.pink} opacity={emotion === 'disappointed' ? 0.25 : 0.55} />
          <ellipse cx={58} cy={-318} rx={17} ry={10} fill={BRIGHT_PALETTE.pink} opacity={emotion === 'disappointed' ? 0.25 : 0.55} />

          {renderBrows(emotion)}
          {renderEyes(emotion, eyeScaleY, lookOffset)}
          {/* بینی */}
          <path d="M 2 -344 Q 10 -334 2 -328" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          {renderMouth(emotion, mouth, talking, frame)}
        </g>
      </g>
      </g>
    </g>
  );
};

function renderHand(
  hx: number,
  hy: number,
  side: 'left' | 'right',
  pose: MascotPose,
  skin: string,
): React.ReactNode {
  if (pose === 'stop' && side === 'right') {
    // کف دست رو به بیننده با انگشت‌های خوانا
    const fingers = [-24, -8, 8, 24];
    return (
      <g transform={`translate(${hx} ${hy})`}>
        {fingers.map((fx, i) => (
          <rect
            key={fx}
            x={fx - 7}
            y={-58 - (i === 1 || i === 2 ? 8 : 0)}
            width={14}
            height={42}
            rx={7}
            fill={skin}
            stroke={INK}
            strokeWidth={5}
          />
        ))}
        <path d="M -34 -24 Q -36 22 0 26 Q 36 22 34 -24 Q 20 -38 0 -38 Q -20 -38 -34 -24 Z" fill={skin} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -16 -8 Q 0 2 16 -8" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
      </g>
    );
  }
  if (pose === 'thumbsUp' && side === 'right') {
    return (
      <g transform={`translate(${hx} ${hy})`}>
        <rect x={-9} y={-52} width={19} height={40} rx={9} fill={skin} stroke={INK} strokeWidth={5} />
        <path d="M -24 -18 Q -26 22 2 24 Q 28 22 26 -14 Q 24 -30 8 -30 L -10 -30 Q -22 -30 -24 -18 Z" fill={skin} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -14 -12 H 16 M -14 2 H 16" stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.55} />
      </g>
    );
  }
  if (pose === 'point' && side === 'right') {
    return (
      <g transform={`translate(${hx} ${hy})`}>
        <circle cx={0} cy={0} r={21} fill={skin} stroke={INK} strokeWidth={6} />
        <rect x={12} y={-9} width={38} height={16} rx={8} fill={skin} stroke={INK} strokeWidth={5} />
        <path d="M -8 -8 Q 2 -2 -6 8" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
      </g>
    );
  }
  return (
    <g transform={`translate(${hx} ${hy})`}>
      <circle cx={0} cy={0} r={21} fill={skin} stroke={INK} strokeWidth={6} />
      <path d="M -10 -6 Q -2 2 -10 10 M 4 -10 Q 10 0 4 12" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.55} />
    </g>
  );
}

function renderBrows(emotion: MascotEmotion): React.ReactNode {
  const brow = (d: string) => (
    <path d={d} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
  );
  switch (emotion) {
    case 'happy':
      return <>{brow('M -62 -416 Q -40 -428 -18 -416')}{brow('M 18 -416 Q 40 -428 62 -416')}</>;
    case 'surprised':
      return <>{brow('M -62 -428 Q -40 -440 -18 -428')}{brow('M 18 -428 Q 40 -440 62 -428')}</>;
    case 'confused':
      return <>{brow('M -62 -430 Q -40 -438 -18 -424')}{brow('M 18 -410 L 62 -420')}</>;
    case 'thinking':
      return <>{brow('M -62 -414 L -18 -420')}{brow('M 18 -420 L 62 -414')}</>;
    case 'confident':
      return <>{brow('M -62 -420 L -18 -412')}{brow('M 18 -412 L 62 -420')}</>;
    case 'disappointed':
      return <>{brow('M -62 -408 L -18 -422')}{brow('M 18 -422 L 62 -408')}</>;
    default:
      return <>{brow('M -62 -418 Q -40 -426 -18 -418')}{brow('M 18 -418 Q 40 -426 62 -418')}</>;
  }
}

function renderEyes(
  emotion: MascotEmotion,
  scaleY: number,
  lookOffset: [number, number],
): React.ReactNode {
  if (emotion === 'happy') {
    return (
      <>
        <path d="M -60 -384 Q -40 -404 -20 -384" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <path d="M 20 -384 Q 40 -404 60 -384" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      </>
    );
  }
  const eye = (cx: number) => {
    const big = emotion === 'surprised';
    const rx = big ? 21 : 17;
    const ry = (big ? 26 : 22) * scaleY;
    const lid = emotion === 'confident' || emotion === 'disappointed';
    return (
      <g key={cx}>
        <ellipse cx={cx} cy={-382} rx={rx} ry={Math.max(ry, 2)} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
        {scaleY > 0.3 && (
          <>
            <circle cx={cx + lookOffset[0]} cy={-380 + lookOffset[1]} r={big ? 9 : 8} fill={INK} />
            <circle cx={cx + lookOffset[0] + 3} cy={-384 + lookOffset[1]} r={3} fill="#FFFFFF" />
          </>
        )}
        {lid && scaleY > 0.3 && (
          <path
            d={`M ${cx - rx} -392 Q ${cx} -402 ${cx + rx} -392 L ${cx + rx} -404 L ${cx - rx} -404 Z`}
            fill={INK}
            opacity={0.85}
          />
        )}
      </g>
    );
  };
  return <>{eye(-40)}{eye(40)}</>;
}

function renderMouth(
  emotion: MascotEmotion,
  mouth: MascotMouth,
  talking: boolean,
  frame: number,
): React.ReactNode {
  let shape: Exclude<MascotMouth, 'auto'> | 'grin' | 'flat' | 'wavy' = 'smile';
  if (talking) {
    const cycle = Math.floor(frame / 4) % 4;
    shape = cycle === 0 ? 'open' : cycle === 1 ? 'o' : cycle === 2 ? 'smile' : 'closed';
  } else if (mouth !== 'auto') {
    shape = mouth;
  } else {
    switch (emotion) {
      case 'happy':
      case 'confident':
        shape = 'grin';
        break;
      case 'surprised':
        shape = 'o';
        break;
      case 'confused':
        shape = 'wavy';
        break;
      case 'thinking':
        shape = 'flat';
        break;
      case 'disappointed':
        shape = 'closed';
        break;
      default:
        shape = 'smile';
    }
  }

  switch (shape) {
    case 'grin':
      return (
        <g>
          <path d="M -30 -306 Q 0 -272 30 -306 Q 0 -292 -30 -306 Z" fill="#7C2D3E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M -24 -304 Q 0 -294 24 -304 L 20 -294 Q 0 -286 -20 -294 Z" fill="#FFFFFF" />
          <path d="M -14 -288 Q 0 -280 14 -288 Q 0 -276 -14 -288 Z" fill={BRIGHT_PALETTE.pink} />
        </g>
      );
    case 'open':
      return <ellipse cx={0} cy={-298} rx={16} ry={20} fill="#7C2D3E" stroke={INK} strokeWidth={6} />;
    case 'o':
      return <circle cx={0} cy={-300} r={13} fill="#7C2D3E" stroke={INK} strokeWidth={6} />;
    case 'flat':
      return <path d="M -18 -300 L 20 -304" stroke={INK} strokeWidth={7} strokeLinecap="round" />;
    case 'wavy':
      return (
        <path d="M -24 -300 Q -12 -310 0 -300 Q 12 -290 24 -300" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      );
    case 'closed':
      return emotion === 'disappointed' ? (
        <path d="M -22 -292 Q 0 -306 22 -292" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      ) : (
        <path d="M -16 -300 Q 0 -294 16 -300" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      );
    default:
      return <path d="M -26 -308 Q 0 -284 26 -308" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />;
  }
}
