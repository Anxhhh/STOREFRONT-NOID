import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Rotate3d, Sparkles } from 'lucide-react';
import { cn } from '../../utils/format';

export type CardFinish = 'obsidian-red' | 'stealth-black' | 'titanium';

interface NoidCard3DProps {
  finish?: CardFinish;
  engravingText?: string;
  heightClass?: string;
  showControls?: boolean;
  autoFlipHint?: boolean;
  className?: string;
  onFlipChange?: (isBack: boolean) => void;
}

const FINISH_CONFIG: Record<
  CardFinish,
  { base: string; grain: string; edge: number; edgeEmissive: number; accent: string; metalness: number; roughness: number }
> = {
  'obsidian-red': {
    base: '#0d0d10',
    grain: '#2c2c33',
    edge: 0xe51937,
    edgeEmissive: 0xb8112a,
    accent: '#ff2b4a',
    metalness: 0.42,
    roughness: 0.34,
  },
  'stealth-black': {
    base: '#0a0a0d',
    grain: '#222228',
    edge: 0x35353c,
    edgeEmissive: 0x050507,
    accent: '#f4f4f6',
    metalness: 0.46,
    roughness: 0.32,
  },
  titanium: {
    base: '#2b2d33',
    grain: '#484c56',
    edge: 0x9ca3af,
    edgeEmissive: 0x3f434a,
    accent: '#ff2b4a',
    metalness: 0.65,
    roughness: 0.24,
  },
};

function drawEmbossedNoise(ctx: CanvasRenderingContext2D, w: number, h: number, baseColor: string, grainColor: string, isBump = false) {
  ctx.fillStyle = isBump ? '#505050' : baseColor;
  ctx.fillRect(0, 0, w, h);

  // Organic topographic / pebble-leather hairline ridges matching the real NOID Base 1 card
  ctx.save();
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < 650; i++) {
    const cx = rand() * w;
    const cy = rand() * h;
    const r = 10 + rand() * 38;
    const start = rand() * Math.PI * 2;
    const end = start + 0.8 + rand() * 2.4;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * (0.45 + rand() * 0.55), rand() * Math.PI, start, end);
    ctx.strokeStyle = isBump
      ? rand() > 0.45
        ? 'rgba(210,210,210,0.22)'
        : 'rgba(18,18,18,0.35)'
      : grainColor;
    ctx.globalAlpha = isBump ? 0.65 : 0.22 + rand() * 0.22;
    ctx.lineWidth = 1.2 + rand() * 1.8;
    ctx.stroke();
  }

  // Fine micro speckle
  ctx.globalAlpha = isBump ? 0.4 : 0.08;
  for (let i = 0; i < 2400; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const s = 1 + rand() * 2;
    ctx.fillStyle = isBump ? (rand() > 0.5 ? '#c8c8c8' : '#222') : rand() > 0.5 ? '#ffffff' : '#000000';
    ctx.fillRect(x, y, s, s);
  }
  ctx.restore();
}

function drawFrontTexture(
  canvas: HTMLCanvasElement,
  finish: CardFinish,
  logoImg: HTMLImageElement | null,
  engravingText?: string,
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { width: w, height: h } = canvas;
  const cfg = FINISH_CONFIG[finish];

  drawEmbossedNoise(ctx, w, h, cfg.base, cfg.grain, false);

  // Subtle crimson vignette on left/right edges matching studio lighting
  const rad = ctx.createRadialGradient(w * 0.85, h * 0.15, 20, w * 0.5, h * 0.5, w * 0.75);
  rad.addColorStop(0, finish === 'titanium' ? 'rgba(255,255,255,0.14)' : 'rgba(229,25,55,0.14)');
  rad.addColorStop(0.55, 'rgba(0,0,0,0)');
  rad.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, w, h);

  // Hairline inner bezel border
  ctx.strokeStyle = finish === 'stealth-black' ? 'rgba(255,255,255,0.1)' : 'rgba(229,25,55,0.35)';
  ctx.lineWidth = 3;
  roundRectPath(ctx, 14, 14, w - 28, h - 28, 30);
  ctx.stroke();

  // Top labels: ORBIT (left) & BASE 1 (right)
  ctx.fillStyle = cfg.accent;
  ctx.font = '700 28px "Space Grotesk", "Inter", sans-serif';
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillText('ORBIT', 54, 48);

  ctx.textAlign = 'right';
  ctx.fillText('BASE 1', w - 54, 48);

  // Subtle contactless NFC wave icon under BASE 1
  ctx.save();
  ctx.translate(w - 72, 114);
  ctx.strokeStyle = 'rgba(255,255,255,0.68)';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  [10, 19, 28].forEach((r) => {
    ctx.beginPath();
    ctx.arc(0, 0, r, -0.75, 0.75);
    ctx.stroke();
  });
  ctx.restore();

  // Optional custom engraving text centered mid-card
  if (engravingText && engravingText.trim()) {
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.font = '600 28px "Space Grotesk", "Inter", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const text = engravingText.trim().toUpperCase().slice(0, 22);
    ctx.letterSpacing = '4px';
    ctx.fillText(text, 56, h * 0.45);
    ctx.restore();
  }

  // Huge metallic silver NOID. wordmark across lower third (handles both transparent and black-bg PNGs!)
  const drawMetallicWordmark = () => {
    const drawCrispVectorFallback = () => {
      const grad = ctx.createLinearGradient(0, h * 0.56, w, h * 0.92);
      grad.addColorStop(0, '#e4e4e7');
      grad.addColorStop(0.28, '#ffffff');
      grad.addColorStop(0.55, '#cbd5e1');
      grad.addColorStop(0.82, '#ffffff');
      grad.addColorStop(1, '#d4d4d8');
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.85)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 4;
      ctx.fillStyle = grad;
      ctx.font = '900 186px "Unbounded", "Arial Black", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText('NOID.', w / 2, h - 46);
      ctx.restore();
    };

    if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
      const targetW = w * 0.86;
      const aspect = logoImg.naturalHeight / logoImg.naturalWidth;
      const targetH = targetW * aspect;
      const x = (w - targetW) / 2;
      const y = h - targetH - 36;

      // Draw logo onto offscreen canvas, turn dark/black background transparent via luminance
      const off = document.createElement('canvas');
      off.width = Math.round(targetW);
      off.height = Math.round(targetH);
      const octx = off.getContext('2d');
      if (octx) {
        try {
          octx.drawImage(logoImg, 0, 0, off.width, off.height);
          const imgData = octx.getImageData(0, 0, off.width, off.height);
          const d = imgData.data;
          let whitePixelCount = 0;
          for (let i = 0; i < d.length; i += 4) {
            const lum = (d[i] + d[i + 1] + d[i + 2]) / 3;
            if (d[i + 3] < 20 || lum < 55) {
              d[i + 3] = 0;
            } else {
              // Map bright logo pixels to luminous brushed-silver alpha
              const a = Math.min(255, Math.round(((lum - 45) / 200) * 255));
              d[i + 3] = a;
              whitePixelCount++;
            }
          }
          // Sanity check: only use masked PNG if real white lettering was found
          if (whitePixelCount > 800) {
            octx.putImageData(imgData, 0, 0);

            // Paint brushed metallic silver foil strictly over the logo glyphs
            octx.globalCompositeOperation = 'source-in';
            const silver = octx.createLinearGradient(0, 0, off.width, off.height);
            silver.addColorStop(0, '#d4d4d8');
            silver.addColorStop(0.24, '#ffffff');
            silver.addColorStop(0.48, '#b8bec9');
            silver.addColorStop(0.72, '#ffffff');
            silver.addColorStop(1, '#d1d5db');
            octx.fillStyle = silver;
            octx.fillRect(0, 0, off.width, off.height);

            // Subtle foil grain texture drawn ONLY over existing logo pixels (source-atop!)
            octx.globalCompositeOperation = 'source-atop';
            octx.globalAlpha = 0.24;
            for (let i = 0; i < 85; i++) {
              octx.strokeStyle = i % 2 === 0 ? '#71717a' : '#ffffff';
              octx.lineWidth = 1.6;
              octx.beginPath();
              const lx = (i * 37) % off.width;
              const ly = (i * 29) % off.height;
              octx.moveTo(lx, ly);
              octx.lineTo(lx + 46, ly + (i % 3 === 0 ? 18 : -16));
              octx.stroke();
            }
            octx.globalAlpha = 1;
            octx.globalCompositeOperation = 'source-over';

            ctx.save();
            ctx.shadowColor = 'rgba(255,255,255,0.22)';
            ctx.shadowBlur = 10;
            ctx.drawImage(off, x, y);
            ctx.shadowColor = 'rgba(0,0,0,0.85)';
            ctx.shadowBlur = 14;
            ctx.shadowOffsetY = 4;
            ctx.drawImage(off, x, y);
            ctx.restore();
            return;
          }
        } catch {
          // fallback below
        }
      }
    }
    drawCrispVectorFallback();
  };

  drawMetallicWordmark();
}

function drawBackTexture(canvas: HTMLCanvasElement, finish: CardFinish) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { width: w, height: h } = canvas;
  const cfg = FINISH_CONFIG[finish];

  drawEmbossedNoise(ctx, w, h, cfg.base, cfg.grain, false);

  const cx = w * 0.52;
  const cy = h * 0.48;
  const red = finish === 'stealth-black' ? '#e51937' : '#ff223f';

  // Inner edge glow border
  ctx.strokeStyle = 'rgba(229,25,55,0.35)';
  ctx.lineWidth = 3;
  roundRectPath(ctx, 14, 14, w - 28, h - 28, 30);
  ctx.stroke();

  // Concentric orbital & comet trajectories matching the uploaded photo
  ctx.save();
  ctx.strokeStyle = red;
  ctx.shadowColor = 'rgba(229,25,55,0.7)';
  ctx.shadowBlur = 8;

  const orbits = [
    { rx: 60, ry: 48, rot: -0.2, lw: 2, dash: [] },
    { rx: 105, ry: 80, rot: 0.35, lw: 1.8, dash: [] },
    { rx: 155, ry: 112, rot: -0.4, lw: 1.8, dash: [8, 6] },
    { rx: 225, ry: 155, rot: 0.12, lw: 1.6, dash: [] },
    { rx: 325, ry: 210, rot: -0.18, lw: 1.5, dash: [4, 7] },
    { rx: 390, ry: 105, rot: -0.68, lw: 2, dash: [] },
    { rx: 370, ry: 95, rot: 0.52, lw: 1.8, dash: [] },
  ];

  orbits.forEach((o) => {
    ctx.beginPath();
    ctx.setLineDash(o.dash);
    ctx.lineWidth = o.lw;
    ctx.ellipse(cx, cy, o.rx, o.ry, o.rot, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Dramatic Comet of 1811 trajectory arc with arrowhead
  ctx.setLineDash([]);
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(60, h * 0.28);
  ctx.quadraticCurveTo(w * 0.52, h * 0.08, w - 65, h * 0.12);
  ctx.stroke();
  // arrowhead
  ctx.beginPath();
  ctx.fillStyle = red;
  ctx.moveTo(w - 50, h * 0.12);
  ctx.lineTo(w - 78, h * 0.1 - 8);
  ctx.lineTo(w - 74, h * 0.14 + 8);
  ctx.closePath();
  ctx.fill();

  // Diagonal Halley's Comet curve
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(48, h * 0.44);
  ctx.quadraticCurveTo(w * 0.45, h * 0.56, w - 95, h * 0.94);
  ctx.stroke();

  // Glowing central star burst
  const starGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, 56);
  starGlow.addColorStop(0, '#ff6b7f');
  starGlow.addColorStop(0.28, red);
  starGlow.addColorStop(1, 'rgba(229,25,55,0)');
  ctx.fillStyle = starGlow;
  ctx.beginPath();
  ctx.arc(cx, cy, 56, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#ff3853';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    const len = i % 2 === 0 ? 38 : 22;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6);
    ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
    ctx.stroke();
  }
  ctx.fillStyle = '#fff5f5';
  ctx.beginPath();
  ctx.arc(cx, cy, 7, 0, Math.PI * 2);
  ctx.fill();

  // Typography annotations matching the uploaded card
  ctx.shadowBlur = 0;
  ctx.fillStyle = red;
  ctx.font = '600 18px "Space Grotesk", "Inter", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('COMET OF 1811', w - 235, h * 0.08);
  ctx.fillText('3066 Years', cx + 10, h * 0.17);
  ctx.font = '700 17px "Space Grotesk", "Inter", sans-serif';
  ctx.fillText('ORBITS:', cx + 38, h * 0.25);
  ctx.fillText('5 P+4 PLANETOIDS', cx + 38, h * 0.285);

  ctx.font = '600 17px "Space Grotesk", "Inter", sans-serif';
  ctx.fillText("Halley's Comet", 66, h * 0.43);
  ctx.fillText("Halley's Comet: 76½ Years", 66, h * 0.495);

  // Jupiter dot & label
  ctx.beginPath();
  ctx.fillStyle = red;
  ctx.arc(218, h * 0.65, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '700 22px "Space Grotesk", "Inter", sans-serif';
  ctx.fillText('Jupiter', 240, h * 0.658);

  // Encke & Biela labels
  ctx.font = '600 17px "Space Grotesk", "Inter", sans-serif';
  ctx.fillText("Encke's Comet", cx + 48, cy + 72);
  ctx.fillText("Biela's Comet", cx - 50, h * 0.81);
  ctx.fillText("Biela's Comet: 6.6 Years", w * 0.66, h * 0.72);

  // Saturn icon & label
  const sx = w - 98;
  const sy = h - 78;
  ctx.fillStyle = red;
  ctx.beginPath();
  ctx.arc(sx, sy, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = red;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(sx, sy, 32, 9, -0.35, 0, Math.PI * 2);
  ctx.stroke();
  ctx.font = '700 24px "Space Grotesk", "Inter", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('Saturn', sx - 42, sy + 8);
  ctx.restore();

  // Crisp QR code bottom-left
  const qrSize = 112;
  const qx = 46;
  const qy = h - qrSize - 42;
  ctx.fillStyle = '#ffffff';
  roundRectPath(ctx, qx - 8, qy - 8, qrSize + 16, qrSize + 16, 10);
  ctx.fill();

  const modules = 13;
  const cell = qrSize / modules;
  ctx.fillStyle = '#09090b';
  const drawFinder = (r: number, c: number) => {
    ctx.fillRect(qx + c * cell, qy + r * cell, cell * 3, cell * 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(qx + (c + 0.55) * cell, qy + (r + 0.55) * cell, cell * 1.9, cell * 1.9);
    ctx.fillStyle = '#09090b';
    ctx.fillRect(qx + (c + 1) * cell, qy + (r + 1) * cell, cell, cell);
  };
  drawFinder(0, 0);
  drawFinder(0, modules - 3);
  drawFinder(modules - 3, 0);

  let qseed = 1337;
  for (let r = 0; r < modules; r++) {
    for (let c = 0; c < modules; c++) {
      const inTL = r < 4 && c < 4;
      const inTR = r < 4 && c > modules - 5;
      const inBL = r > modules - 5 && c < 4;
      if (inTL || inTR || inBL) continue;
      qseed = (qseed * 48271) % 2147483647;
      if (qseed % 100 > 46) {
        ctx.fillRect(qx + c * cell, qy + r * cell, cell * 0.92, cell * 0.92);
      }
    }
  }
}

function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createRoundedCardShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  return s;
}

export const NoidCard3D: React.FC<NoidCard3DProps> = ({
  finish = 'obsidian-red',
  engravingText,
  heightClass = 'h-[300px] sm:h-[380px] lg:h-[430px]',
  showControls = true,
  autoFlipHint = true,
  className,
  onFlipChange,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isBack, setIsBack] = useState(false);
  const [webglError, setWebglError] = useState(false);

  const flipTargetRef = useRef(0);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const lastDragRef = useRef({ x: 0, y: 0 });
  const propsRef = useRef({ finish, engravingText });
  propsRef.current = { finish, engravingText };
  const updateTexturesRef = useRef<((f: CardFinish, engrave?: string) => void) | null>(null);

  const toggleFlip = () => {
    setIsBack((prev) => {
      const next = !prev;
      flipTargetRef.current = next ? Math.PI : 0;
      onFlipChange?.(next);
      return next;
    });
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    // Lighting — moody crimson rim + crisp studio key + cool silver edge fill
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimRedLeft = new THREE.PointLight(0xff1e3c, 9, 18);
    rimRedLeft.position.set(-4.2, 0.6, 2.4);
    scene.add(rimRedLeft);

    const rimRedBack = new THREE.PointLight(0xe51937, 7, 18);
    rimRedBack.position.set(2.5, -2.2, -3.5);
    scene.add(rimRedBack);

    const silverFill = new THREE.DirectionalLight(0xdbeafe, 1.15);
    silverFill.position.set(-5, -3, 3);
    scene.add(silverFill);

    // Card Dimensions matching ISO ID-1 (85.6 × 54 mm ratio)
    const cw = 3.85;
    const ch = 2.43;
    const cr = 0.22;
    const depth = 0.085;

    const cardGroup = new THREE.Group();
    scene.add(cardGroup);

    // Core Beveled Edge Mesh (crimson anodized metal rim!)
    const cardShape = createRoundedCardShape(cw, ch, cr);
    const bodyGeo = new THREE.ExtrudeGeometry(cardShape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.018,
      bevelSegments: 4,
      curveSegments: 24,
    });
    bodyGeo.center();

    const edgeMat = new THREE.MeshStandardMaterial({
      color: FINISH_CONFIG[finish].edge,
      emissive: FINISH_CONFIG[finish].edgeEmissive,
      emissiveIntensity: 0.55,
      metalness: 0.88,
      roughness: 0.22,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, edgeMat);
    cardGroup.add(bodyMesh);

    // Bump map shared for both embossed faces
    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = 512;
    bumpCanvas.height = 323;
    const bctx = bumpCanvas.getContext('2d');
    if (bctx) drawEmbossedNoise(bctx, 512, 323, '#000', '#fff', true);
    const bumpTex = new THREE.CanvasTexture(bumpCanvas);

    // Front & Back Face Canvases
    const frontCanvas = document.createElement('canvas');
    frontCanvas.width = 1024;
    frontCanvas.height = 646;
    const frontTex = new THREE.CanvasTexture(frontCanvas);
    frontTex.colorSpace = THREE.SRGBColorSpace;
    frontTex.anisotropy = 4;

    const backCanvas = document.createElement('canvas');
    backCanvas.width = 1024;
    backCanvas.height = 646;
    const backTex = new THREE.CanvasTexture(backCanvas);
    backTex.colorSpace = THREE.SRGBColorSpace;
    backTex.anisotropy = 4;

    // Rounded plane geometry for crisp UV mapping on faces
    const faceGeo = new THREE.ShapeGeometry(cardShape, 24);
    const pos = faceGeo.attributes.position;
    const uvs = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      uvs[i * 2] = (pos.getX(i) + cw / 2) / cw;
      uvs[i * 2 + 1] = (pos.getY(i) + ch / 2) / ch;
    }
    faceGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

    const frontMat = new THREE.MeshStandardMaterial({
      map: frontTex,
      bumpMap: bumpTex,
      bumpScale: 0.032,
      metalness: FINISH_CONFIG[finish].metalness,
      roughness: FINISH_CONFIG[finish].roughness,
    });
    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      bumpMap: bumpTex,
      bumpScale: 0.028,
      metalness: FINISH_CONFIG[finish].metalness,
      roughness: FINISH_CONFIG[finish].roughness,
    });

    const frontFace = new THREE.Mesh(faceGeo, frontMat);
    frontFace.position.z = depth / 2 + 0.019;
    cardGroup.add(frontFace);

    const backFace = new THREE.Mesh(faceGeo, backMat);
    backFace.position.z = -(depth / 2 + 0.019);
    backFace.rotation.y = Math.PI;
    cardGroup.add(backFace);

    // Subtle floating orbital halo ring behind card
    const ringGeo = new THREE.RingGeometry(2.55, 2.575, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xe51937,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    const haloRing = new THREE.Mesh(ringGeo, ringMat);
    haloRing.rotation.x = Math.PI * 0.42;
    haloRing.rotation.y = -0.18;
    haloRing.position.z = -0.5;
    scene.add(haloRing);

    const ringGeo2 = new THREE.RingGeometry(3.05, 3.062, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
    });
    const haloRing2 = new THREE.Mesh(ringGeo2, ringMat2);
    haloRing2.rotation.x = -Math.PI * 0.38;
    haloRing2.rotation.y = 0.28;
    haloRing2.position.z = -0.8;
    scene.add(haloRing2);

    // Orbiting crimson spark particles
    const particleCount = 65;
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const rad = 2.4 + Math.random() * 2.1;
      pPos[i * 3] = Math.cos(a) * rad;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 3.1;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 2.5 - 0.4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({ color: 0xff2a48, size: 0.045, transparent: true, opacity: 0.72 });
    const sparks = new THREE.Points(pGeo, pMat);
    scene.add(sparks);

    // Load actual NOID. PNG logo to stamp in metallic silver
    let loadedLogo: HTMLImageElement | null = null;
    const redraw = (f: CardFinish, engrave?: string) => {
      const cfg = FINISH_CONFIG[f];
      edgeMat.color.setHex(cfg.edge);
      edgeMat.emissive.setHex(cfg.edgeEmissive);
      frontMat.metalness = cfg.metalness;
      frontMat.roughness = cfg.roughness;
      backMat.metalness = cfg.metalness;
      backMat.roughness = cfg.roughness;

      drawFrontTexture(frontCanvas, f, loadedLogo, engrave);
      drawBackTexture(backCanvas, f);
      frontTex.needsUpdate = true;
      backTex.needsUpdate = true;
    };

    updateTexturesRef.current = redraw;
    redraw(finish, engravingText);

    const img = new Image();
    img.src = './assets/noid-logo.png';
    img.onload = () => {
      loadedLogo = img;
      redraw(propsRef.current.finish, propsRef.current.engravingText);
    };

    // Pointer interactivity
    const onPointerDown = (e: PointerEvent) => {
      isDraggingRef.current = true;
      lastDragRef.current = { x: e.clientX, y: e.clientY };
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerTargetRef.current = { x: nx, y: ny };

      if (isDraggingRef.current) {
        const dx = e.clientX - lastDragRef.current.x;
        const dy = e.clientY - lastDragRef.current.y;
        dragOffsetRef.current.y += dx * 0.008;
        dragOffsetRef.current.x = Math.max(-0.7, Math.min(0.7, dragOffsetRef.current.x + dy * 0.006));
        lastDragRef.current = { x: e.clientX, y: e.clientY };
      }
    };
    const onPointerUp = () => {
      isDraggingRef.current = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // ResizeObserver for crisp responsive sizing
    const ro = new ResizeObserver(() => {
      const nw = container.clientWidth || 300;
      const nh = container.clientHeight || 300;
      camera.aspect = nw / nh;
      camera.position.z = nw < 380 ? 8.6 : nw < 520 ? 8.0 : 7.3;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(container);

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth float + gentle idle breathing sway
      cardGroup.position.y = Math.sin(t * 1.15) * 0.1;

      const targetY = flipTargetRef.current + dragOffsetRef.current.y + pointerTargetRef.current.x * 0.34 + Math.sin(t * 0.65) * 0.14;
      const targetX = dragOffsetRef.current.x + pointerTargetRef.current.y * 0.22 + Math.cos(t * 0.55) * 0.06;
      const targetZ = Math.sin(t * 0.48) * 0.04;

      cardGroup.rotation.y += (targetY - cardGroup.rotation.y) * 0.08;
      cardGroup.rotation.x += (targetX - cardGroup.rotation.x) * 0.08;
      cardGroup.rotation.z += (targetZ - cardGroup.rotation.z) * 0.06;

      // Gently relax drag offset when released
      if (!isDraggingRef.current) {
        dragOffsetRef.current.x *= 0.96;
        dragOffsetRef.current.y *= 0.96;
      }

      haloRing.rotation.z = t * 0.12;
      haloRing2.rotation.z = -t * 0.08;
      sparks.rotation.y = t * 0.06;

      // Orbiting specular crimson light
      rimRedLeft.position.x = -3.8 + Math.sin(t * 0.9) * 1.4;
      rimRedLeft.position.y = Math.cos(t * 0.7) * 1.5;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.dispose();
      bodyGeo.dispose();
      faceGeo.dispose();
      ringGeo.dispose();
      ringGeo2.dispose();
      pGeo.dispose();
      edgeMat.dispose();
      frontMat.dispose();
      backMat.dispose();
      bumpTex.dispose();
      frontTex.dispose();
      backTex.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-render textures cleanly whenever finish or engraving changes
  useEffect(() => {
    updateTexturesRef.current?.(finish, engravingText);
  }, [finish, engravingText]);

  if (webglError) {
    return (
      <div className={cn('relative rounded-3xl overflow-hidden bg-black/70 border border-white/10 flex items-center justify-center', heightClass, className)}>
        <img src="./images/noid-orbit-base1-real.jpg" alt="NOID Orbit Base 1 Card" className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div className={cn('relative w-full select-none', className)}>
      <div
        ref={mountRef}
        className={cn('w-full cursor-grab active:cursor-grabbing touch-none', heightClass)}
        aria-label="Interactive 3D NOID Orbit Base 1 Metal Card"
      />

      {showControls && (
        <div className="flex items-center justify-center gap-2 mt-1">
          <button
            type="button"
            onClick={toggleFlip}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-black/75 hover:bg-noid-red border border-white/15 hover:border-noid-red text-[11px] font-bold tracking-wide text-white backdrop-blur-md shadow-noid-glow-sm active:scale-95 transition"
          >
            <Rotate3d className="w-3.5 h-3.5" />
            {isBack ? 'View Front (NOID.)' : 'Flip to Orbit Map'}
          </button>
          {autoFlipHint && (
            <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10.5px] font-medium text-noid-secondary">
              <Sparkles className="w-3 h-3 text-noid-red" /> Drag to tilt 3D
            </span>
          )}
        </div>
      )}
    </div>
  );
};
