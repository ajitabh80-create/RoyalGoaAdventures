import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { VOLUMES, type Volume } from '../data/site';

const MONO = 'Inter, Helvetica, Arial, sans-serif';
const SERIF = '"Iowan Old Style", Baskerville, "Times New Roman", serif';

function trackText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  ls: number,
  align: 'center' | 'left' = 'center'
) {
  let width = 0;
  for (const ch of text) width += ctx.measureText(ch).width + ls;
  width -= ls;
  let cx = align === 'center' ? x - width / 2 : x;
  for (const ch of text) {
    ctx.fillText(ch, cx, y);
    cx += ctx.measureText(ch).width + ls;
  }
}

function wrapTitle(ctx: CanvasRenderingContext2D, text: string, maxW: number) {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (ctx.measureText(next).width > maxW && line) {
      lines.push(line);
      line = w;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawCoverTexture(vol: Volume) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 900;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const img = new Image();
  let ready = false;

  const draw = () => {
    if (ready && img.naturalWidth > 0) {
      const s = Math.max(640 / img.naturalWidth, 900 / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx.drawImage(img, (640 - w) / 2, (900 - h) / 2, w, h);
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = vol.color;
      ctx.fillRect(0, 0, 640, 900);
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = vol.color;
      ctx.fillRect(0, 0, 640, 900);
    }

    const g = ctx.createLinearGradient(0, 0, 0, 900);
    g.addColorStop(0, 'rgba(8,10,16,0.42)');
    g.addColorStop(0.42, 'rgba(8,10,16,0.10)');
    g.addColorStop(1, 'rgba(6,7,12,0.94)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 640, 900);

    ctx.strokeStyle = vol.foil;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 2;
    ctx.strokeRect(34, 34, 572, 832);
    ctx.globalAlpha = 1;

    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = vol.foil;
    ctx.font = `500 17px ${MONO}`;
    trackText(ctx, 'ROYAL GOA ADVENTURES', 320, 96, 4.5);

    ctx.fillStyle = 'rgba(244,238,230,0.7)';
    ctx.font = `400 14px ${MONO}`;
    trackText(ctx, `VOLUME ${vol.roman} · ATLANTIZ CASINO`, 320, 126, 3);

    let size = 90;
    ctx.font = `500 ${size}px ${SERIF}`;
    let lines = wrapTitle(ctx, vol.title, 490);
    while (
      size > 48 &&
      (lines.length > 2 || lines.some((l) => ctx.measureText(l).width > 490))
    ) {
      size -= 4;
      ctx.font = `500 ${size}px ${SERIF}`;
      lines = wrapTitle(ctx, vol.title, 490);
    }

    const lh = size * 1.02;
    let y = 566;
    ctx.fillStyle = '#f4eee6';
    lines.forEach((l) => {
      ctx.fillText(l, 76, y);
      y += lh;
    });

    ctx.fillStyle = vol.foil;
    ctx.fillRect(76, 716, 64, 2);

    ctx.fillStyle = '#f4eee6';
    ctx.font = `500 54px ${SERIF}`;
    ctx.fillText(`₹${vol.price.toLocaleString('en-IN')}`, 74, 788);

    ctx.fillStyle = 'rgba(244,238,230,0.55)';
    ctx.font = `500 15px ${MONO}`;
    trackText(ctx, 'PACKAGE PRICE', 78, 816, 3, 'left');

    ctx.fillStyle = vol.foil;
    ctx.font = `500 17px ${MONO}`;
    const otcLine = vol.otc
      ? `₹${vol.otc.toLocaleString('en-IN')} ON-TABLE CREDIT`
      : 'FOOD & SOFT DRINKS INCLUDED';
    trackText(ctx, otcLine, 78, 850, 1.6, 'left');

    texture.needsUpdate = true;
  };

  img.crossOrigin = 'anonymous';
  img.onload = () => {
    ready = true;
    draw();
  };
  img.onerror = draw;
  img.src = vol.photo;
  draw();

  return texture;
}

interface ShelfCanvasProps {
  selected: number;
  onSelect: (index: number) => void;
  onHover: (index: number | null) => void;
}

export const ShelfCanvas = ({ selected, onSelect, onHover }: ShelfCanvasProps) => {
  const mount = useRef<HTMLDivElement | null>(null);
  const state = useRef({ selected, onSelect, onHover });
  state.current = { selected, onSelect, onHover };

  useEffect(() => {
    const el = mount.current;
    if (!el) return undefined;

    RectAreaLightUniformsLib.init();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x171a24);
    scene.fog = new THREE.Fog(0x171a24, 9, 17);

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    camera.position.set(0, 1.45, 6.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    el.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xfff8de, 0.55));

    const key = new THREE.DirectionalLight(0xfff1c0, 2.4);
    key.position.set(-4.5, 7.5, 5.5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -8;
    key.shadow.camera.right = 8;
    key.shadow.camera.top = 8;
    key.shadow.camera.bottom = -4;
    key.shadow.bias = -0.0012;
    scene.add(key);

    const fill = new THREE.DirectionalLight(0x9db8ff, 0.85);
    fill.position.set(5, 3.5, -4);
    scene.add(fill);

    const rect = new THREE.RectAreaLight(0xffc966, 2, 6, 9);
    rect.position.set(0, 2.2, 2.6);
    scene.add(rect);

    const backdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 14),
      new THREE.MeshStandardMaterial({ color: 0x10131b, roughness: 1 })
    );
    backdrop.position.set(0, 3, -2.6);
    backdrop.receiveShadow = true;
    scene.add(backdrop);

    const world = new THREE.Group();
    scene.add(world);

    const gap = 0.055;
    const widths = VOLUMES.map((_, t) => 0.94 + (t % 3) * 0.07);
    const heights = VOLUMES.map((_, t) => 1.5 + ((t * 5) % 3) * 0.07);
    const centers: number[] = [];
    let total = 0;
    widths.forEach((w) => {
      centers.push(total + w / 2);
      total += w + gap;
    });
    total -= gap;
    for (let t = 0; t < centers.length; t += 1) centers[t] -= total / 2;

    const plank = new THREE.Mesh(
      new THREE.BoxGeometry(total + 1.1, 0.13, 1.15),
      new THREE.MeshStandardMaterial({ color: 0x3a2118, roughness: 0.72, metalness: 0.05 })
    );
    plank.position.set(0, -0.065, 0.06);
    plank.receiveShadow = true;
    plank.castShadow = true;
    world.add(plank);

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(total + 0.8, 0.05, 0.9),
      new THREE.MeshStandardMaterial({ color: 0x1c0e0a, roughness: 0.9 })
    );
    base.position.set(0, -0.15, 0.02);
    world.add(base);

    const books: Array<{
      group: THREE.Group;
      baseX: number;
      baseY: number;
      hover: number;
      sel: number;
    }> = [];
    const meshes: THREE.Mesh[] = [];
    const pagesMat = new THREE.MeshStandardMaterial({ color: 0xe6dccb, roughness: 0.95 });

    VOLUMES.forEach((vol, t) => {
      const w = widths[t];
      const h = heights[t];
      const clothMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(vol.color),
        roughness: 0.82,
        metalness: 0.04,
      });
      const backMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(vol.color).multiplyScalar(0.62),
        roughness: 0.9,
      });
      const frontMat = new THREE.MeshStandardMaterial({
        map: drawCoverTexture(vol),
        roughness: 0.52,
        metalness: 0.08,
      });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.26), [
        clothMat,
        clothMat,
        pagesMat,
        pagesMat,
        frontMat,
        backMat,
      ]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData.index = t;

      const group = new THREE.Group();
      group.position.set(centers[t], h / 2, 0);
      group.add(mesh);
      world.add(group);
      books.push({ group, baseX: centers[t], baseY: h / 2, hover: 0, sel: 0 });
      meshes.push(mesh);
    });

    const S: { selected: number; hovered: number | null } = {
      selected: state.current.selected,
      hovered: null,
    };
    let lookY = 0.92;
    let baseY = 1.45;
    const ndc = new THREE.Vector2(0, 0);
    const ray = new THREE.Raycaster();

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      if (camera.aspect < 1) {
        camera.fov = 40;
        camera.position.z = Math.min(11, Math.max(7.2, 2.2 / Math.tan((camera.fov * Math.PI) / 360)));
        lookY = 0.42;
        baseY = 1.3;
      } else {
        camera.fov = 30;
        camera.position.z = 6.6;
        lookY = 0.92;
        baseY = 1.45;
      }
      camera.updateProjectionMatrix();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const pick = (e: PointerEvent | MouseEvent) => {
      const r = renderer.domElement.getBoundingClientRect();
      ndc.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      ndc.y = -(((e.clientY - r.top) / r.height) * 2) + 1;
      ray.setFromCamera(ndc, camera);
      const hits = ray.intersectObjects(meshes, false);
      return hits.length ? (hits[0].object.userData.index as number) : null;
    };

    const onMove = (e: PointerEvent) => {
      const hit = pick(e);
      if (hit !== S.hovered) {
        S.hovered = hit;
        renderer.domElement.style.cursor = hit === null ? 'grab' : 'pointer';
        state.current.onHover(hit);
      }
    };

    const onLeave = () => {
      ndc.x = 0;
      ndc.y = 0;
      if (S.hovered !== null) {
        S.hovered = null;
        state.current.onHover(null);
      }
    };

    let dragX: number | null = null;
    let dragged = false;

    const onDown = (e: PointerEvent) => {
      dragX = e.clientX;
      dragged = false;
    };

    const onDragMove = (e: PointerEvent) => {
      if (dragX === null) return;
      if (Math.abs(e.clientX - dragX) > 30) dragged = true;
    };

    const onUp = (e: PointerEvent) => {
      if (dragX !== null && dragged) {
        const delta = e.clientX - dragX;
        const cur = state.current.selected;
        const next = Math.min(VOLUMES.length - 1, Math.max(0, delta < 0 ? cur + 1 : cur - 1));
        if (next !== cur) state.current.onSelect(next);
      }
      dragX = null;
    };

    const onClick = (e: MouseEvent) => {
      if (dragged) {
        dragged = false;
        return;
      }
      const hit = pick(e);
      if (hit !== null) state.current.onSelect(hit);
    };

    renderer.domElement.addEventListener('pointermove', onMove);
    renderer.domElement.addEventListener('pointermove', onDragMove);
    renderer.domElement.addEventListener('pointerleave', onLeave);
    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('click', onClick);

    const clock = new THREE.Clock();
    let elapsed = 0;
    let raf = 0;

    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;
      S.selected = state.current.selected;

      const targetX = -centers[S.selected];
      world.position.x += (targetX - world.position.x) * Math.min(1, dt * 6);

      books.forEach((b, i) => {
        const r = 1 - Math.pow(1 - Math.min(1, Math.max(0, (elapsed - i * 0.085) / 0.9)), 3);
        const hov = +(S.hovered === i);
        const sel = +(S.selected === i);
        b.hover += (hov - b.hover) * Math.min(1, dt * 9);
        b.sel += (sel - b.sel) * Math.min(1, dt * 7);

        b.group.position.y =
          b.baseY - 0.6 * (1 - r) + b.hover * 0.055 + b.sel * 0.03 + Math.sin(elapsed * 1.7 + i * 0.8) * 0.012 * b.hover;
        b.group.position.z = b.hover * 0.1 + b.sel * 0.14;
        b.group.rotation.x = (1 - r) * 0.4 - b.hover * 0.05;
        b.group.rotation.y = b.hover * 0.08 - b.sel * 0.02;
        b.group.rotation.z = (1 - r) * -0.14;
      });

      camera.position.x += (ndc.x * 0.26 - camera.position.x) * Math.min(1, dt * 2.2);
      camera.position.y += (baseY + ndc.y * 0.1 - camera.position.y) * Math.min(1, dt * 2.2);
      camera.lookAt(0, lookY, 0);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointermove', onMove);
      renderer.domElement.removeEventListener('pointermove', onDragMove);
      renderer.domElement.removeEventListener('pointerleave', onLeave);
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointerup', onUp);
      renderer.domElement.removeEventListener('click', onClick);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m) => {
            const std = m as THREE.MeshStandardMaterial;
            if (std.map) std.map.dispose();
            std.dispose();
          });
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mount} className="absolute inset-0" aria-hidden="true" />;
};

export default ShelfCanvas;
