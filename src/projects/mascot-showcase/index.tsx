import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import {
  BRIGHT_PALETTE,
  BrightBackdrop,
  MascotCharacter,
  StickerChip,
  StickerTitle,
  type MascotEmotion,
  type MascotLook,
  type MascotPose,
} from '../../engine';

export const MASCOT_SHOWCASE_CONFIG = {
  id: 'MascotShowcase',
  durationInFrames: 304,
  fps: 30,
  width: 1080,
  height: 1920,
} as const;

interface Segment {
  label: string;
  emotion: MascotEmotion;
  pose: MascotPose;
  look: MascotLook;
  talking?: boolean;
  top: string;
  bottom: string;
  accent: string;
  hoodie?: string;
}

const SEGMENTS: Segment[] = [
  { label: 'سلام! من مسکاتم', emotion: 'happy', pose: 'hold', look: 'center', talking: true, top: '#FF7A2D', bottom: '#FF2E63', accent: BRIGHT_PALETTE.yellow },
  { label: 'صبر کن!', emotion: 'surprised', pose: 'stop', look: 'center', top: '#00A8FF', bottom: '#6C3CE9', accent: BRIGHT_PALETTE.yellow },
  { label: 'اینجا رو ببین', emotion: 'confident', pose: 'point', look: 'right', talking: true, top: '#00B8A9', bottom: '#0077B6', accent: BRIGHT_PALETTE.coral },
  { label: 'یعنی چی؟', emotion: 'confused', pose: 'shrug', look: 'left', top: '#6C3CE9', bottom: '#FF5D8F', accent: BRIGHT_PALETTE.yellow, hoodie: BRIGHT_PALETTE.violet },
  { label: 'بذار فکر کنم', emotion: 'thinking', pose: 'think', look: 'up', top: '#FFC400', bottom: '#FF7A2D', accent: BRIGHT_PALETTE.teal, hoodie: BRIGHT_PALETTE.coral },
  { label: 'آهان، فهمیدم!', emotion: 'happy', pose: 'celebrate', look: 'center', top: '#FF5D8F', bottom: '#6C3CE9', accent: BRIGHT_PALETTE.yellow },
  { label: 'حیف شد', emotion: 'disappointed', pose: 'idle', look: 'down', top: '#5B7DB1', bottom: '#2B3A67', accent: BRIGHT_PALETTE.sky, hoodie: BRIGHT_PALETTE.sky },
  { label: 'بریم ریل بعدی', emotion: 'neutral', pose: 'idle', look: 'center', talking: true, top: '#00B8A9', bottom: '#00A8FF', accent: BRIGHT_PALETTE.yellow },
];

const SEGMENT_FRAMES = 38;

export const MascotShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const index = Math.min(SEGMENTS.length - 1, Math.floor(frame / SEGMENT_FRAMES));
  const seg = SEGMENTS[index];
  const local = frame - index * SEGMENT_FRAMES;
  const pop = Math.min(1, local / 10);
  const enter = Math.min(1, local / 8);
  const mascotY = 1605 + (1 - enter) * 120;

  return (
    <AbsoluteFill>
      <BrightBackdrop
        id="mascot-showcase"
        top={seg.top}
        bottom={seg.bottom}
        accent={seg.accent}
        frame={frame}
        seed={7}
      />
      <StickerTitle text="مسکات جدید" sub={`${index + 1} از ${SEGMENTS.length}`} pop={pop} fontSize={92} />
      <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <MascotCharacter
          x={540}
          y={mascotY}
          scale={1.85}
          frame={frame}
          emotion={seg.emotion}
          pose={seg.pose}
          look={seg.look}
          talking={seg.talking ?? false}
          hoodieColor={seg.hoodie}
        />
        {/* نسخه کوچک برای چک خوانایی در اندازه بندانگشتی */}
        <MascotCharacter x={150} y={1810} scale={0.34} frame={frame} emotion={seg.emotion} pose={seg.pose} hoodieColor={seg.hoodie} />
      </svg>
      <StickerChip x={540} y={1752} text={seg.label} bg="#FFFFFF" fontSize={58} scale={0.7 + pop * 0.3} rotate={-2} />
    </AbsoluteFill>
  );
};
