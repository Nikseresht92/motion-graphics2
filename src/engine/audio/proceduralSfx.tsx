import React from 'react';
import { Audio, Sequence } from 'remotion';
import { clamp, seededRandom } from '../utils';

export type ProceduralSfxPreset =
  | 'whoosh'
  | 'pop'
  | 'clockTick'
  | 'horn'
  | 'ding'
  | 'ancEngage'
  | 'revealHit'
  | 'lofiChillPad'
  | 'subtleBgmLoop';

export interface ProceduralSfxCue {
  /** فریم شروع افکت صوتی */
  readonly frame: number;
  /** نوع افکت صوتی ۱۰۰٪ کدنویسی‌شده */
  readonly preset: ProceduralSfxPreset;
  /** ولوم بین 0 تا 1 (پیش‌فرض 0.35) */
  readonly volume?: number;
  /** سرعت پخش / تغییر زیر و بمی (پیش‌فرض 1) */
  readonly playbackRate?: number;
  /** طول سکانس پخش به فریم (برای پدهای موسیقی طولانی‌تر مثل lofiChillPad) */
  readonly durationInFrames?: number;
}

const SAMPLE_RATE = 22050;
const sfxDataUriCache = new Map<ProceduralSfxPreset, string>();

/**
 * تبدیل آرایه نمونه‌های صوتی Float32 (-1..1) به رشته استاندارد WAV Base64
 * (کاملاً کدی و سازگار با مرورگر AI Studio و Chromium لوکال Remotion)
 */
function encodeFloatSamplesToWavDataUri(samples: Float32Array): string {
  const numSamples = samples.length;
  const dataSize = numSamples * 2;
  const bytes = new Uint8Array(44 + dataSize);
  const view = new DataView(bytes.buffer);

  const writeStr = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) {
      bytes[offset + i] = text.charCodeAt(i);
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  for (let i = 0; i < numSamples; i++) {
    const s = clamp(samples[i], -1, 1);
    view.setInt16(44 + i * 2, Math.round(s * 32767), true);
  }

  let binary = '';
  const chunkSize = 0x4000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }

  const base64 =
    typeof btoa === 'function'
      ? btoa(binary)
      : Buffer.from(bytes).toString('base64');

  return `data:audio/wav;base64,${base64}`;
}

function synthesizePresetSamples(preset: ProceduralSfxPreset): Float32Array {
  if (preset === 'whoosh') {
    const duration = 0.42;
    const len = Math.floor(SAMPLE_RATE * duration);
    const out = new Float32Array(len);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const env = Math.sin(t * Math.PI) ** 1.6;
      const noise = seededRandom(i * 1.13 + 17) * 2 - 1;
      const cutoff = 0.04 + Math.sin(t * Math.PI) * 0.24;
      lp += (noise - lp) * cutoff;
      const tone = Math.sin(2 * Math.PI * (140 + t * 280) * (i / SAMPLE_RATE)) * 0.14;
      out[i] = (lp * 1.55 + tone) * env * 0.72;
    }
    return out;
  }

  if (preset === 'pop') {
    const duration = 0.14;
    const len = Math.floor(SAMPLE_RATE * duration);
    const out = new Float32Array(len);
    let phase = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const freq = 340 + 620 * Math.exp(-t * 10);
      phase += (2 * Math.PI * freq) / SAMPLE_RATE;
      const env = Math.sin(Math.min(1, t * 8) * (Math.PI / 2)) * Math.exp(-t * 14);
      out[i] = Math.sin(phase) * env * 0.78;
    }
    return out;
  }

  if (preset === 'clockTick') {
    const duration = 0.08;
    const len = Math.floor(SAMPLE_RATE * duration);
    const out = new Float32Array(len);
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const env = Math.exp(-t * 95);
      const click =
        Math.sin(2 * Math.PI * 1950 * t) * 0.65 +
        Math.sin(2 * Math.PI * 3400 * t) * 0.35 +
        (seededRandom(i * 3.7 + 9) * 2 - 1) * 0.22;
      out[i] = click * env * 0.62;
    }
    return out;
  }

  if (preset === 'horn') {
    const duration = 0.36;
    const len = Math.floor(SAMPLE_RATE * duration);
    const out = new Float32Array(len);
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const p = i / len;
      const env = Math.min(1, p * 12) * Math.min(1, (1 - p) * 10);
      // بوق دوتُن کلاسیک ماشین (405Hz + 508Hz با هارمونیک ملایم)
      const f1 = 405;
      const f2 = 508;
      const s =
        Math.sin(2 * Math.PI * f1 * t) * 0.42 +
        Math.sin(2 * Math.PI * f2 * t) * 0.42 +
        Math.sin(2 * Math.PI * f1 * 2 * t) * 0.14 +
        Math.sin(2 * Math.PI * f2 * 2 * t) * 0.1;
      out[i] = Math.tanh(s * 1.4) * env * 0.48;
    }
    return out;
  }

  if (preset === 'ding') {
    const duration = 0.72;
    const len = Math.floor(SAMPLE_RATE * duration);
    const out = new Float32Array(len);
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const attack = Math.min(1, t / 0.008);
      const env1 = Math.exp(-t * 4.5);
      const env2 = Math.exp(-t * 7.5);
      const s =
        Math.sin(2 * Math.PI * 1046.5 * t) * 0.46 * env1 +
        Math.sin(2 * Math.PI * 1318.5 * t) * 0.32 * env1 +
        Math.sin(2 * Math.PI * 1568.0 * t) * 0.24 * env2 +
        Math.sin(2 * Math.PI * 2093.0 * t) * 0.14 * env2;
      out[i] = s * attack * 0.72;
    }
    return out;
  }

  if (preset === 'ancEngage') {
    // سوییپ عمیق آرامش‌بخش + حس خلاء شدن ناگهانی صدای محیط
    const duration = 0.68;
    const len = Math.floor(SAMPLE_RATE * duration);
    const out = new Float32Array(len);
    let phase = 0;
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const p = i / len;
      const sweepFreq = 320 * Math.pow(0.18, p);
      phase += (2 * Math.PI * sweepFreq) / SAMPLE_RATE;
      const noise = seededRandom(i * 2.1 + 5) * 2 - 1;
      lp += (noise - lp) * (0.18 * (1 - p * 0.92));
      const chime =
        Math.sin(2 * Math.PI * 587.3 * t) * Math.exp(-t * 5.2) * 0.28 +
        Math.sin(2 * Math.PI * 880 * t) * Math.exp(-t * 6.5) * 0.2;
      const env = Math.sin(Math.min(1, p * 6) * (Math.PI / 2)) * (1 - p * 0.85);
      out[i] = (Math.sin(phase) * 0.48 + lp * 0.4 + chime) * env * 0.72;
    }
    return out;
  }

  if (preset === 'lofiChillPad') {
    // پد موسیقی آرام لوفای ۱۲ ثانیه‌ای (Fmaj7 -> Em7 -> Dm7 -> Cmaj7) با گرمای پیانو الکتریک و بیس نرم
    const duration = 12.2;
    const len = Math.floor(SAMPLE_RATE * duration);
    const out = new Float32Array(len);
    const chords: ReadonlyArray<readonly number[]> = [
      [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
      [164.81, 196.0, 246.94, 293.66, 392.0], // Em7
      [146.83, 174.61, 220.0, 261.63, 329.63], // Dm9
      [130.81, 164.81, 196.0, 246.94, 293.66], // Cmaj9
    ];
    const chordSec = 3.0;
    let lp = 0;

    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const chordIdx = Math.min(chords.length - 1, Math.floor(t / chordSec));
      const localT = t - chordIdx * chordSec;
      const chord = chords[chordIdx];

      const fadeIn = clamp(t / 1.1, 0, 1);
      const fadeOut = clamp((duration - t) / 1.4, 0, 1);
      const chordEnv =
        Math.min(1, localT / 0.14) *
        (0.55 + 0.45 * Math.exp(-localT * 0.55));
      // ضربان ملایم ریتم آرام (90 BPM)
      const beatPulse = 0.86 + 0.14 * Math.sin(2 * Math.PI * 1.5 * t);

      let sum = 0;
      for (let n = 0; n < chord.length; n++) {
        const freq = chord[n];
        const weight = n === 0 ? 0.34 : 0.17;
        sum +=
          (Math.sin(2 * Math.PI * freq * t) +
            Math.sin(2 * Math.PI * freq * 2 * t) * 0.18 * Math.exp(-localT * 1.2)) *
          weight;
      }
      // فیلتر نرم برای حس گرم Lo-Fi
      lp += (sum - lp) * 0.22;
      out[i] = lp * chordEnv * beatPulse * fadeIn * fadeOut * 0.82;
    }
    return out;
  }

  if (preset === 'subtleBgmLoop') {
    // بستر موسیقی پس‌زمینه مدرن و مینیمال ۸ ثانیه‌ای (قابل لوپ) برای تمایز واضح با موزیک موردعلاقه
    const duration = 8.0;
    const len = Math.floor(SAMPLE_RATE * duration);
    const out = new Float32Array(len);
    const notes = [220.0, 261.63, 293.66, 261.63, 196.0, 246.94, 293.66, 246.94];
    const stepSec = 0.5;
    let lp = 0;

    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const stepIdx = Math.floor(t / stepSec);
      const localT = t - stepIdx * stepSec;
      const freq = notes[stepIdx % notes.length];
      const pluckEnv = Math.min(1, localT / 0.015) * Math.exp(-localT * 5.2);
      const bassFreq = stepIdx % 8 < 4 ? 110.0 : 98.0;
      const bass = Math.sin(2 * Math.PI * bassFreq * t) * 0.28;
      const pluck =
        (Math.sin(2 * Math.PI * freq * t) * 0.42 +
          Math.sin(2 * Math.PI * freq * 1.5 * t) * 0.14) *
        pluckEnv;
      const loopEdge =
        clamp(t / 0.08, 0, 1) * clamp((duration - t) / 0.08, 0, 1);
      lp += (bass + pluck - lp) * 0.26;
      out[i] = lp * loopEdge * 0.72;
    }
    return out;
  }

  // revealHit: ضربه سینمایی نرم + درخشش استودیویی برای رونمایی محصول
  const duration = 0.82;
  const len = Math.floor(SAMPLE_RATE * duration);
  const out = new Float32Array(len);
  let subPhase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const p = i / len;
    const subFreq = 125 * Math.pow(0.35, Math.min(1, p * 2.5));
    subPhase += (2 * Math.PI * subFreq) / SAMPLE_RATE;
    const subEnv = Math.min(1, t / 0.01) * Math.exp(-t * 4.2);
    const shimmer =
      (Math.sin(2 * Math.PI * 784 * t) * 0.22 +
        Math.sin(2 * Math.PI * 1174.7 * t) * 0.18 +
        Math.sin(2 * Math.PI * 1568 * t) * 0.14) *
      Math.exp(-t * 3.8);
    out[i] = clamp(Math.sin(subPhase) * subEnv * 0.75 + shimmer, -1, 1) * 0.76;
  }
  return out;
}

/**
 * تولید (و کش‌کردن) Data URI افکت صوتی کاملاً کدی بدون نیاز به هیچ فایل خارجی
 */
export function getProceduralSfxUri(preset: ProceduralSfxPreset): string {
  const cached = sfxDataUriCache.get(preset);
  if (cached) {
    return cached;
  }
  const samples = synthesizePresetSamples(preset);
  const uri = encodeFloatSamplesToWavDataUri(samples);
  sfxDataUriCache.set(preset, uri);
  return uri;
}

export interface ProceduralSfxTrackProps {
  cues: readonly ProceduralSfxCue[];
  /** ضریب ولوم کل ترک افکت‌ها (پیش‌فرض 1) */
  masterVolume?: number;
}

/**
 * ترک آماده پخش افکت‌های صوتی رویه‌ای در تایم‌لاین Remotion
 */
export const ProceduralSfxTrack: React.FC<ProceduralSfxTrackProps> = ({
  cues,
  masterVolume = 1,
}) => {
  if (masterVolume <= 0 || cues.length === 0) {
    return null;
  }

  return (
    <>
      {cues.map((cue, idx) => {
        const vol = clamp((cue.volume ?? 0.35) * masterVolume, 0, 1);
        if (vol <= 0.001) {
          return null;
        }
        const defaultFrames = cue.preset === 'lofiChillPad' ? 370 : 36;
        return (
          <Sequence
            key={`${cue.preset}-${cue.frame}-${idx}`}
            from={Math.max(0, Math.round(cue.frame))}
            durationInFrames={cue.durationInFrames ?? defaultFrames}
            layout="none"
          >
            <Audio
              src={getProceduralSfxUri(cue.preset)}
              volume={vol}
              playbackRate={cue.playbackRate ?? 1}
            />
          </Sequence>
        );
      })}
    </>
  );
};
