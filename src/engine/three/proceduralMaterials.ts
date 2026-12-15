import * as THREE from 'three';
import { seededRandom } from '../utils';

/**
 * تولید بافت فلز برس‌خورده به صورت ۱۰۰٪ رویه‌ای با HTML5 Canvas (بدون تصویر خارجی)
 */
export const createBrushedMetalTexture = (options?: {
  size?: number;
  baseColor?: string;
  streakColor?: string;
  seed?: number;
  anisotropy?: number;
}): THREE.CanvasTexture => {
  const size = options?.size ?? 512;
  const baseColor = options?.baseColor ?? '#1E293B';
  const streakColor = options?.streakColor ?? 'rgba(226, 232, 240, 0.14)';
  const seed = options?.seed ?? 1;

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 650; i++) {
      const y = seededRandom(seed * 100 + i * 3.1) * size;
      const x = seededRandom(seed * 200 + i * 5.7) * size;
      const len = 30 + seededRandom(seed * 300 + i * 7.3) * (size * 0.45);
      ctx.fillStyle = streakColor;
      ctx.fillRect(x, y, len, 1.2);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  if (options?.anisotropy) {
    texture.anisotropy = options.anisotropy;
  }
  texture.needsUpdate = true;
  return texture;
};

/**
 * تولید بافت شبکه فنی / Blueprint رویه‌ای برای سطوح 3D
 */
export const createTechGridTexture = (options?: {
  size?: number;
  bgColor?: string;
  lineColor?: string;
  accentColor?: string;
  cells?: number;
  anisotropy?: number;
}): THREE.CanvasTexture => {
  const size = options?.size ?? 512;
  const bgColor = options?.bgColor ?? '#0B1120';
  const lineColor = options?.lineColor ?? 'rgba(56, 189, 248, 0.25)';
  const accentColor = options?.accentColor ?? 'rgba(56, 189, 248, 0.65)';
  const cells = options?.cells ?? 8;

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, size, size);

    const step = size / cells;
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 2;
    for (let i = 0; i <= cells; i++) {
      const pos = i * step;
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(size, pos);
      ctx.stroke();
    }

    ctx.fillStyle = accentColor;
    for (let gx = 0; gx <= cells; gx++) {
      for (let gy = 0; gy <= cells; gy++) {
        ctx.beginPath();
        ctx.arc(gx * step, gy * step, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  if (options?.anisotropy) {
    texture.anisotropy = options.anisotropy;
  }
  texture.needsUpdate = true;
  return texture;
};

/**
 * تولید بافت سایه تماس نرم زیر آبجکت سه‌بعدی (Contact Shadow Plane)
 */
export const createRadialShadowTexture = (size = 256): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, 'rgba(2, 6, 23, 0.72)');
    grad.addColorStop(0.55, 'rgba(2, 6, 23, 0.28)');
    grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
};

/**
 * آزادسازی کامل تمام منابع GPU یک درخت Object3D (جلوگیری از نشت حافظه در Studio)
 */
export const disposeObject3D = (root: THREE.Object3D): void => {
  root.traverse((node) => {
    if (node instanceof THREE.Mesh || node instanceof THREE.Line || node instanceof THREE.Points) {
      node.geometry?.dispose();
      const materials = Array.isArray(node.material) ? node.material : [node.material];
      for (const mat of materials) {
        if (!mat) {
          continue;
        }
        const record = mat as unknown as Record<string, unknown>;
        for (const value of Object.values(record)) {
          if (value instanceof THREE.Texture) {
            value.dispose();
          }
        }
        mat.dispose();
      }
    }
  });
};
