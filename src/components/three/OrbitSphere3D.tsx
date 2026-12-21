import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { cn } from '../../utils/format';

interface OrbitSphere3DProps {
  className?: string;
  heightClass?: string;
}

/**
 * Interactive 3D NOID Orbit System visualization — glowing crimson core star
 * with tilted orbital rings, pulsing planetoid nodes, and gentle parallax.
 */
export const OrbitSphere3D: React.FC<OrbitSphere3DProps> = ({
  className,
  heightClass = 'h-[280px] sm:h-[360px]',
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const w = container.clientWidth || 360;
    const h = container.clientHeight || 320;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    camera.position.set(0, 1.4, 8.2);
    camera.lookAt(0, 0, 0);

    const system = new THREE.Group();
    scene.add(system);

    // Core glowing star
    const coreGeo = new THREE.SphereGeometry(0.68, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xff2240 });
    const core = new THREE.Mesh(coreGeo, coreMat);
    system.add(core);

    const glowGeo = new THREE.SphereGeometry(1.05, 32, 32);
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xe51937, transparent: true, opacity: 0.22 });
    const glow = new THREE.Mesh(glowGeo, glowMat);
    system.add(glow);

    // Wireframe identity sphere shell
    const shellGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const shell = new THREE.Mesh(shellGeo, shellMat);
    system.add(shell);

    // Tilted Orbital Rings + Orbiting Nodes
    const ringConfigs = [
      { radius: 2.0, tiltX: 0.9, tiltZ: 0.25, speed: 0.9, color: 0xe51937, nodeSize: 0.14, nodeColor: 0xffffff },
      { radius: 2.6, tiltX: 1.25, tiltZ: -0.45, speed: -0.62, color: 0xff3b58, nodeSize: 0.18, nodeColor: 0xe51937 },
      { radius: 3.15, tiltX: 0.6, tiltZ: 0.72, speed: 0.44, color: 0xffffff, nodeSize: 0.12, nodeColor: 0xff4d67 },
    ];

    const orbiters: { pivot: THREE.Group; speed: number }[] = [];
    const disposableGeos: THREE.BufferGeometry[] = [coreGeo, glowGeo, shellGeo];
    const disposableMats: THREE.Material[] = [coreMat, glowMat, shellMat];

    ringConfigs.forEach((cfg) => {
      const holder = new THREE.Group();
      holder.rotation.x = cfg.tiltX;
      holder.rotation.z = cfg.tiltZ;

      const rGeo = new THREE.TorusGeometry(cfg.radius, 0.014, 12, 100);
      const rMat = new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: cfg.color === 0xffffff ? 0.22 : 0.68 });
      const ring = new THREE.Mesh(rGeo, rMat);
      holder.add(ring);
      disposableGeos.push(rGeo);
      disposableMats.push(rMat);

      const pivot = new THREE.Group();
      const nGeo = new THREE.SphereGeometry(cfg.nodeSize, 16, 16);
      const nMat = new THREE.MeshBasicMaterial({ color: cfg.nodeColor });
      const node = new THREE.Mesh(nGeo, nMat);
      node.position.x = cfg.radius;
      pivot.add(node);
      holder.add(pivot);
      disposableGeos.push(nGeo);
      disposableMats.push(nMat);

      system.add(holder);
      orbiters.push({ pivot, speed: cfg.speed });
    });

    // Surrounding stardust
    const pCount = 120;
    const posArr = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 3.2 + Math.random() * 2.1;
      posArr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      posArr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      posArr[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    const pMat = new THREE.PointsMaterial({ color: 0xff3b58, size: 0.055, transparent: true, opacity: 0.65 });
    const pts = new THREE.Points(pGeo, pMat);
    system.add(pts);
    disposableGeos.push(pGeo);
    disposableMats.push(pMat);

    const mouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    container.addEventListener('pointermove', onMove);

    const ro = new ResizeObserver(() => {
      const nw = container.clientWidth || 300;
      const nh = container.clientHeight || 300;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(container);

    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      shell.rotation.y = t * 0.18;
      shell.rotation.x = t * 0.1;
      glow.scale.setScalar(1 + Math.sin(t * 2.4) * 0.1);
      pts.rotation.y = -t * 0.08;

      orbiters.forEach(({ pivot, speed }) => {
        pivot.rotation.z = t * speed;
      });

      system.rotation.y += (mouse.x * 0.55 - system.rotation.y) * 0.06;
      system.rotation.x += (mouse.y * 0.35 - system.rotation.x) * 0.06;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      container.removeEventListener('pointermove', onMove);
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} className={cn('w-full', heightClass, className)} aria-label="Interactive 3D Orbit Sphere" />;
};
