import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  uniform sampler2D uImage;
  uniform sampler2D uDepth;
  uniform vec2 uMouse;
  uniform float uStrength;
  uniform float uScale;
  uniform float uScroll;
  uniform float uScrollStrength;
  uniform vec2 uResolution;
  uniform vec2 uImageResolution;

  varying vec2 vUv;

  vec2 coverUv(vec2 uv, vec2 resolution, vec2 imageResolution) {
    vec2 s = resolution;
    vec2 i = imageResolution;
    float rs = s.x / max(s.y, 1.0);
    float ri = i.x / max(i.y, 1.0);
    vec2 newDim = rs < ri
      ? vec2(i.x * s.y / i.y, s.y)
      : vec2(s.x, i.y * s.x / i.x);
    vec2 offset = (rs < ri
      ? vec2((newDim.x - s.x) * 0.5, 0.0)
      : vec2(0.0, (newDim.y - s.y) * 0.5)) / newDim;
    return uv * s / newDim + offset;
  }

  void main() {
    // Apply object-fit: cover UV math
    vec2 uv = coverUv(vUv, uResolution, uImageResolution);

    // Slight scale zoom so shifted edges never clip
    uv = (uv - 0.5) / uScale + 0.5;

    // Sample grayscale depth map (0.0 = far, 1.0 = near)
    float depth = texture2D(uDepth, clamp(uv, 0.0, 1.0)).r;

    // Blend pointer parallax and scroll-driven depth offset
    vec2 pointerShift = (depth - 0.5) * uMouse * uStrength;
    vec2 scrollShift = vec2(0.0, (depth - 0.5) * uScroll * uScrollStrength);

    vec2 displacedUv = clamp(uv + pointerShift + scrollShift, 0.0, 1.0);
    gl_FragColor = texture2D(uImage, displacedUv);
  }
`;

const DepthParallaxImage = ({
  imageUrl,
  depthUrl,
  alt = '',
  strength = 0.032,
  scale = 1.04,
  lerpFactor = 0.06,
  scrollStrength = 0.025,
  scrollRef = null,
  className = '',
  imgClassName = '',
}) => {
  const containerRef = useRef(null);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !imageUrl || !depthUrl) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      // WebGL unavailable — graceful <img> fallback stays visible
      return;
    }

    let disposed = false;
    let rafId = null;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const uniforms = {
      uImage: { value: null },
      uDepth: { value: null },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uStrength: { value: strength },
      uScale: { value: scale },
      uScroll: { value: 0 },
      uScrollStrength: { value: scrollStrength },
      uResolution: { value: new THREE.Vector2(width, height) },
      uImageResolution: { value: new THREE.Vector2(16, 9) },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      depthTest: false,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');

    let imageTex = null;
    let depthTex = null;
    let loadedCount = 0;

    const onTextureReady = () => {
      loadedCount += 1;
      if (loadedCount === 2 && !disposed) {
        if (imageTex?.image) {
          uniforms.uImageResolution.value.set(
            imageTex.image.naturalWidth || imageTex.image.width || 16,
            imageTex.image.naturalHeight || imageTex.image.height || 9
          );
        }
        renderer.render(scene, camera);
        setCanvasReady(true);
      }
    };

    imageTex = loader.load(imageUrl, onTextureReady, undefined, () => {
      // keep <img> fallback if texture fails
    });
    depthTex = loader.load(depthUrl, onTextureReady, undefined, () => {
      // keep <img> fallback if depth map fails
    });

    imageTex.minFilter = THREE.LinearFilter;
    imageTex.magFilter = THREE.LinearFilter;
    imageTex.generateMipmaps = false;

    depthTex.minFilter = THREE.LinearFilter;
    depthTex.magFilter = THREE.LinearFilter;
    depthTex.generateMipmaps = false;

    uniforms.uImage.value = imageTex;
    uniforms.uDepth.value = depthTex;

    const targetMouse = new THREE.Vector2(0, 0);
    const currentMouse = new THREE.Vector2(0, 0);
    let currentScroll = 0;

    const handlePointerMove = (e) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      targetMouse.set(nx, -ny);
    };

    const handlePointerLeave = () => {
      targetMouse.set(0, 0);
    };

    const handleResize = () => {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      uniforms.uResolution.value.set(w, h);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', handleResize);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(handleResize)
        : null;
    if (resizeObserver) resizeObserver.observe(container);

    const tick = () => {
      if (disposed) return;

      // Smooth lerp (0.06 default) for pointer parallax
      currentMouse.x += (targetMouse.x - currentMouse.x) * lerpFactor;
      currentMouse.y += (targetMouse.y - currentMouse.y) * lerpFactor;
      uniforms.uMouse.value.copy(currentMouse);

      // Blend scroll progress smoothly if provided via ref
      const targetScroll = scrollRef ? scrollRef.current : 0;
      currentScroll += (targetScroll - currentScroll) * lerpFactor;
      uniforms.uScroll.value = currentScroll;

      if (loadedCount === 2) {
        renderer.render(scene, camera);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      if (resizeObserver) resizeObserver.disconnect();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      if (imageTex) imageTex.dispose();
      if (depthTex) depthTex.dispose();
      renderer.dispose();
    };
  }, [imageUrl, depthUrl, strength, scale, lerpFactor, scrollStrength, scrollRef]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Fallback <img> always rendered underneath; stays visible if WebGL unavailable or reduced motion */}
      <img
        src={imageUrl}
        alt={alt}
        className={`absolute inset-0 w-full h-full object-cover select-none ${imgClassName}`}
        draggable={false}
      />

      {/* WebGL Canvas mounts and fades in smoothly once textures are loaded */}
      <div
        ref={containerRef}
        className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-out pointer-events-none ${
          canvasReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};

export default DepthParallaxImage;
