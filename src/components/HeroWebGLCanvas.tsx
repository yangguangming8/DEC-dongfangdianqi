import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type HeroSceneId =
  | 'wind'
  | 'hydro'
  | 'solar'
  | 'oilgas'
  | 'materials'
  | 'hydrogen'
  | 'epc';

interface HeroWebGLCanvasProps {
  activeScene: HeroSceneId;
  isRtl?: boolean;
}

const SCENE_IMAGES: Record<HeroSceneId, string> = {
  wind: '/images/dec/dec-hero-official-wind.jpg',
  hydro: '/images/dec/dec-hydro-1000mw.jpg',
  solar: '/images/dec/dec-solar-csp.jpg',
  oilgas: '/images/dec/dec-offshore-rig.jpg',
  materials: '/images/dec/dec-dongshu-materials.jpg',
  hydrogen: '/images/dec/dec-hydrogen-bess.jpg',
  epc: '/images/dec/dec-clean-coal.jpg',
};

const SCENE_ORDER: HeroSceneId[] = [
  'wind',
  'hydro',
  'solar',
  'oilgas',
  'materials',
  'hydrogen',
  'epc',
];

/**
 * Cinema-Grade WebGL Live Photo-Motion Engine
 * Renders crisp real photography with zero distortion:
 * - Smooth Ken Burns cinematic camera push-in on scene entrance
 * - Silky GPU crossfade dissolve between scenes
 * - Subtle damped cursor parallax
 */
export default function HeroWebGLCanvas({ activeScene, isRtl = false }: HeroWebGLCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetIndexRef = useRef<number>(SCENE_ORDER.indexOf(activeScene));
  const isRtlRef = useRef<boolean>(isRtl);

  useEffect(() => {
    targetIndexRef.current = Math.max(0, SCENE_ORDER.indexOf(activeScene));
  }, [activeScene]);

  useEffect(() => {
    isRtlRef.current = isRtl;
  }, [isRtl]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const loader = new THREE.TextureLoader();
    const textures: THREE.Texture[] = SCENE_ORDER.map((id) => {
      const tex = loader.load(SCENE_IMAGES[id]);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      return tex;
    });

    const uniforms = {
      uTexA: { value: textures[0] },
      uTexB: { value: textures[0] },
      uBlend: { value: 0.0 },
      uSceneTime: { value: 0.0 },
      uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uFlipX: { value: isRtlRef.current ? 1.0 : 0.0 },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        uniform sampler2D uTexA;
        uniform sampler2D uTexB;
        uniform float uBlend;
        uniform float uSceneTime;
        uniform vec2 uResolution;
        uniform vec2 uMouse;
        uniform float uFlipX;
        varying vec2 vUv;

        // Cover-fit UV calculation for 16:9 imagery inside any viewport aspect
        vec2 coverUv(vec2 uv, float imgAspect, float viewAspect) {
          vec2 res = uv;
          if (viewAspect > imgAspect) {
            float scale = viewAspect / imgAspect;
            res.y = (uv.y - 0.5) / scale + 0.5;
          } else {
            float scale = imgAspect / viewAspect;
            res.x = (uv.x - 0.5) / scale + 0.5;
          }
          return res;
        }

        void main() {
          float viewAspect = uResolution.x / max(1.0, uResolution.y);
          vec2 baseUv = coverUv(vUv, 16.0 / 9.0, viewAspect);

          // Mirror horizontally in RTL so hero subject sits cleanly opposite Arabic/Urdu copy
          if (uFlipX > 0.5) {
            baseUv.x = 1.0 - baseUv.x;
          }

          // Smooth Ken Burns slow cinematic push-in (1.055 -> 1.008) + subtle mouse parallax
          float kbProgress = clamp(uSceneTime / 9.0, 0.0, 1.0);
          float zoom = mix(1.055, 1.008, kbProgress);
          vec2 parallax = uMouse * 0.008;
          vec2 uv = (baseUv - 0.5) / zoom + 0.5 + parallax;
          uv = clamp(uv, 0.001, 0.999);

          vec3 colA = texture2D(uTexA, uv).rgb;
          vec3 colB = texture2D(uTexB, uv).rgb;

          float b = smoothstep(0.0, 1.0, uBlend);
          vec3 col = mix(colA, colB, b);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    let currentIdx = targetIndexRef.current;
    let nextIdx = currentIdx;
    let blend = 0;
    let isTransitioning = false;
    let sceneStart = performance.now() / 1000;

    const targetMouse = new THREE.Vector2(0, 0);
    const smoothMouse = new THREE.Vector2(0, 0);

    const handleMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animId = 0;
    let lastTime = performance.now() / 1000;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const now = performance.now() / 1000;
      const dt = Math.min(now - lastTime, 0.05);
      lastTime = now;

      // Trigger smooth optical crossfade when activeScene changes
      if (!isTransitioning && targetIndexRef.current !== currentIdx) {
        nextIdx = targetIndexRef.current;
        uniforms.uTexA.value = textures[currentIdx];
        uniforms.uTexB.value = textures[nextIdx];
        blend = 0;
        isTransitioning = true;
        sceneStart = now;
      }

      if (isTransitioning) {
        blend += dt * 1.15;
        if (blend >= 1.0) {
          blend = 0;
          currentIdx = nextIdx;
          uniforms.uTexA.value = textures[currentIdx];
          uniforms.uTexB.value = textures[currentIdx];
          isTransitioning = false;
        }
        uniforms.uBlend.value = isTransitioning ? blend : 0.0;
      }

      smoothMouse.lerp(targetMouse, 0.04);
      uniforms.uMouse.value.copy(smoothMouse);
      uniforms.uSceneTime.value = now - sceneStart;
      uniforms.uFlipX.value = isRtlRef.current ? 1.0 : 0.0;

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      textures.forEach((t) => t.dispose());
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full overflow-hidden"
    />
  );
}
