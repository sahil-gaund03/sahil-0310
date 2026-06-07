import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

export const ParticleBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!containerRef.current || initializedRef.current) return;
    initializedRef.current = true;

    const container = containerRef.current;
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const particleCount = isMobile ? 22000 : isTablet ? 55000 : 100000;

    const CONFIG = {
      particleCount: particleCount,
      cameraZ: isMobile ? 32 : 28,
      bgColor: 0x030305
    };

    const STATE = {
      mouse: new THREE.Vector2(0, 0),
      hands: {
        active: false,
        left: { pos: new THREE.Vector3(-100, 0, 0), target: new THREE.Vector3(-100, 0, 0), state: 0 },
        right: { pos: new THREE.Vector3(100, 0, 0), target: new THREE.Vector3(100, 0, 0), state: 0 },
      },
      mode: 0,
      targetMode: 0,
      audioLevel: 0,
      audioEnabled: false,
      time: 0,
      colorPalette: 0
    };

    // --- SCENE SETUP ---
    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      powerPreference: "high-performance",
      alpha: false,
      stencil: false,
      depth: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.toneMapping = THREE.CineonToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    console.log("ParticleBackground mounted");
    console.log("isMobile:", isMobile);
    console.log("particleCount:", particleCount);
    console.log("renderer capabilities:", renderer.capabilities);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(CONFIG.bgColor, 0.015);
    scene.background = new THREE.Color(CONFIG.bgColor);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
    camera.position.z = CONFIG.cameraZ;

    // --- POST PROCESSING ---
    const renderScene = new RenderPass(scene, camera);
    const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 0.4, 0.85);
    bloomPass.threshold = 0.1;
    bloomPass.strength = isMobile ? 0.45 : 1.0;
    bloomPass.radius = isMobile ? 0.4 : 0.8;

    const outputShader = {
      uniforms: {
        "tDiffuse": { value: null },
        "uTime": { value: 0 },
        "uRGBShift": { value: 0.002 }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float uTime;
        uniform float uRGBShift;
        varying vec2 vUv;
        
        float random(vec2 p) {
          return fract(sin(dot(p.xy, vec2(12.9898, 78.233))) * 43758.5453);
        }

        void main() {
          vec2 uv = vUv;
          float dist = distance(uv, vec2(0.5));
          vec2 offset = (uv - 0.5) * dist * uRGBShift;
          
          float r = texture2D(tDiffuse, uv + offset).r;
          float g = texture2D(tDiffuse, uv).g;
          float b = texture2D(tDiffuse, uv - offset).b;
          
          vec3 color = vec3(r, g, b);
          float noise = (random(uv + uTime) - 0.5) * 0.04;
          color += noise;
          
          gl_FragColor = vec4(color, 1.0);
        }
      `
    };

    const finalPass = new ShaderPass(outputShader);
    const composer = new EffectComposer(renderer);
    composer.addPass(renderScene);
    composer.addPass(bloomPass);
    composer.addPass(finalPass);

    // --- PARTICLE SYSTEM ---
    const particleVertexShader = `
      uniform float uTime;
      uniform float uMode;
      uniform vec3 uHandLeft;
      uniform vec3 uHandRight;
      uniform float uHandLeftState;
      uniform float uHandRightState;
      uniform float uAudio;
      uniform float uSizeMultiplier;
      
      attribute vec3 aRandom;
      attribute float aIndex;

      varying vec3 vColor;
      varying float vAlpha;
      varying float vDist;

      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
      vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

      float snoise(vec3 v) {
        const vec2 C = vec2(1.0/6.0, 1.0/3.0);
        const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
        vec3 i  = floor(v + dot(v, C.yyy));
        vec3 x0 = v - i + dot(i, C.xxx);
        vec3 g = step(x0.yzx, x0.xyz);
        vec3 l = 1.0 - g;
        vec3 i1 = min(g.xyz, l.zxy);
        vec3 i2 = max(g.xyz, l.zxy);
        vec3 x1 = x0 - i1 + C.xxx;
        vec3 x2 = x0 - i2 + C.yyy;
        vec3 x3 = x0 - D.yyy;
        i = mod289(i);
        vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
        float n_ = 0.142857142857;
        vec3 ns = n_ * D.wyz - D.xzx;
        vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
        vec4 x_ = floor(j * ns.z);
        vec4 y_ = floor(j - 7.0 * x_);
        vec4 x = x_ * ns.x + ns.yyyy;
        vec4 y = y_ * ns.x + ns.yyyy;
        vec4 h = 1.0 - abs(x) - abs(y);
        vec4 b0 = vec4(x.xy, y.xy);
        vec4 b1 = vec4(x.zw, y.zw);
        vec4 s0 = floor(b0)*2.0 + 1.0;
        vec4 s1 = floor(b1)*2.0 + 1.0;
        vec4 sh = -step(h, vec4(0.0));
        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
        vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
        vec3 p0 = vec3(a0.xy, h.x);
        vec3 p1 = vec3(a0.zw, h.y);
        vec3 p2 = vec3(a1.xy, h.z);
        vec3 p3 = vec3(a1.zw, h.w);
        vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
        p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
        vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
        m = m * m;
        return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
      }

      vec3 getPosSphere(float idx) {
        float phi = acos(-1.0 + (2.0 * idx) / ${CONFIG.particleCount}.0);
        float theta = sqrt(${CONFIG.particleCount}.0 * 3.1415926) * phi;
        float r = 12.0 + aRandom.x * 2.0;
        return vec3(r * sin(phi) * cos(theta), r * sin(phi) * sin(theta), r * cos(phi));
      }

      vec3 getPosTorus(float idx) {
        float t = idx * 0.1;
        float r = 10.0 + aRandom.y * 3.0;
        float tube = 3.0 + aRandom.x * 2.0;
        float angle = (idx / ${CONFIG.particleCount}.0) * 6.28 * 15.0;
        return vec3(
          (r + tube * cos(angle)) * cos(t),
          (r + tube * cos(angle)) * sin(t),
          tube * sin(angle)
        );
      }

      vec3 getPosLattice(float idx) {
        float size = 25.0;
        float step = pow(${CONFIG.particleCount}.0, 1.0/3.0);
        float x = mod(idx, step);
        float y = mod(floor(idx/step), step);
        float z = floor(idx/(step*step));
        return (vec3(x, y, z) / step - 0.5) * size;
      }

      vec3 getPosVortex(float idx) {
        float r = (idx / ${CONFIG.particleCount}.0) * 18.0;
        float ang = r * 3.0;
        float h = (aRandom.x - 0.5) * 8.0 * (1.0 - r/20.0);
        return vec3(r * cos(ang), r * sin(ang), h);
      }

      void main() {
        float t = uTime * 0.15;
        vec3 pos = vec3(0.0);
        float m = uMode;
        
        vec3 pSphere = getPosSphere(aIndex);
        vec3 pTorus = getPosTorus(aIndex);
        vec3 pLattice = getPosLattice(aIndex);
        vec3 pVortex = getPosVortex(aIndex);

        vec3 noiseBase = vec3(
          snoise(vec3(aIndex*0.01, t*0.2, 0.0)),
          snoise(vec3(aIndex*0.01, 0.0, t*0.2)),
          snoise(vec3(0.0, aIndex*0.01, t*0.2))
        );

        pSphere += noiseBase * 4.0;
        pTorus += noiseBase * 2.0;
        pLattice += noiseBase * 1.5;
        pVortex += noiseBase * 2.0;

        float c = cos(t*0.3); float s = sin(t*0.3);
        pTorus.xy = mat2(c, -s, s, c) * pTorus.xy;
        pTorus.xz = mat2(c, -s, s, c) * pTorus.xz;

        float va = t * 1.0 - length(pVortex.xy)*0.2;
        float vc = cos(va); float vs = sin(va);
        pVortex.xy = mat2(vc, -vs, vs, vc) * pVortex.xy;

        if(m <= 0.0) pos = pSphere;
        else if(m <= 1.0) pos = mix(pSphere, pTorus, m);
        else if(m <= 2.0) pos = mix(pTorus, pLattice, m - 1.0);
        else if(m <= 3.0) pos = mix(pLattice, pVortex, m - 2.0);
        else pos = pVortex;

        pos *= (1.0 + uAudio * 0.4);

        if (uHandRight.x < 90.0) {
          float d = distance(pos, uHandRight);
          float influence = smoothstep(12.0, 0.0, d);
          if (uHandRightState < 0.0) {
            pos = mix(pos, uHandRight, influence * 0.3);
          } else {
            pos += normalize(pos - uHandRight) * influence * 8.0;
          }
        }

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = (1.5 + aRandom.y * 2.0 + uAudio * 5.0) * (30.0 / -mvPosition.z) * uSizeMultiplier;
        gl_Position = projectionMatrix * mvPosition;
        
        vDist = length(pos);
        float depthFade = smoothstep(60.0, 10.0, -mvPosition.z);
        vAlpha = depthFade * (0.2 + aRandom.z * 0.6);
        vColor = pos;
      }
    `;

    const particleFragmentShader = `
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      uniform float uOpacityMultiplier;
      uniform float uColorIntensity;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vDist;

      void main() {
        vec2 center = gl_PointCoord - 0.5;
        float dist = length(center);
        if (dist > 0.5) discard;
        
        float glow = 1.0 - smoothstep(0.0, 0.5, dist);
        glow = pow(glow, 1.5);

        vec3 col = mix(uColor1, uColor2, smoothstep(-20.0, 20.0, vColor.x + vColor.y));
        col *= uColorIntensity;
        
        float alpha = vAlpha * glow * uOpacityMultiplier;
        alpha = min(alpha, 1.0);
        
        gl_FragColor = vec4(col, alpha);
      }
    `;

    const geometry = new THREE.BufferGeometry();
    const indices = new Float32Array(CONFIG.particleCount);
    const randoms = new Float32Array(CONFIG.particleCount * 3);

    for (let i = 0; i < CONFIG.particleCount; i++) {
      indices[i] = i;
      randoms[i * 3] = Math.random();
      randoms[i * 3 + 1] = Math.random();
      randoms[i * 3 + 2] = Math.random();
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(CONFIG.particleCount * 3).fill(0), 3));
    geometry.setAttribute('aIndex', new THREE.BufferAttribute(indices, 1));
    geometry.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 3));

    const palettes = [
      { c1: new THREE.Color('#818cf8'), c2: new THREE.Color('#2dd4bf') }, // Indigo / Teal
      { c1: new THREE.Color('#f472b6'), c2: new THREE.Color('#60a5fa') }, // Pink / Blue
      { c1: new THREE.Color('#fb923c'), c2: new THREE.Color('#e11d48') }, // Orange / Rose
    ];

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMode: { value: 0 },
        uHandLeft: { value: new THREE.Vector3(-100, 0, 0) },
        uHandRight: { value: new THREE.Vector3(100, 0, 0) },
        uHandLeftState: { value: 0 },
        uHandRightState: { value: 0 },
        uAudio: { value: 0 },
        uColor1: { value: palettes[0].c1.clone() },
        uColor2: { value: palettes[0].c2.clone() },
        uSizeMultiplier: { value: isMobile ? 2.4 : 1.0 },
        uOpacityMultiplier: { value: isMobile ? 2.2 : 1.0 },
        uColorIntensity: { value: isMobile ? 1.8 : 1.0 }
      },
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // --- GLOBAL FUNCTIONS FOR REACT INTEGRATION ---
    (window as any).setMode = (idx: number) => {
      STATE.targetMode = idx;
      
      // Update UI elements on Home page if present
      document.querySelectorAll('.mode-btn').forEach((btn, i) => {
        if (i === idx) {
          btn.classList.add('active', 'bg-white/10');
          btn.classList.remove('bg-transparent');
          btn.querySelector('span:first-child')?.classList.add('text-white');
        } else {
          btn.classList.remove('active', 'bg-white/10');
          btn.classList.add('bg-transparent');
          btn.querySelector('span:first-child')?.classList.remove('text-white');
        }
      });
      const names = ['NEBULA CLOUD', 'QUANTUM TORUS', 'CYBER LATTICE', 'WARP VORTEX'];
      const simModeEl = document.getElementById('sim-mode');
      if (simModeEl) simModeEl.innerText = names[idx];
    };

    (window as any).cycleColor = (idx: number) => {
      STATE.colorPalette = idx;
    };

    (window as any).toggleSimulatedAudio = () => {
      STATE.audioEnabled = !STATE.audioEnabled;
      const audioBtn = document.getElementById('btn-audio');
      if (audioBtn) {
        if (STATE.audioEnabled) {
          audioBtn.classList.add('bg-white/10', 'border-white/20');
          audioBtn.querySelector('i')?.classList.remove('text-white/60');
          audioBtn.querySelector('i')?.classList.add('text-emerald-400');
        } else {
          audioBtn.classList.remove('bg-white/10', 'border-white/20');
          audioBtn.querySelector('i')?.classList.add('text-white/60');
          audioBtn.querySelector('i')?.classList.remove('text-emerald-400');
          STATE.audioLevel = 0;
          material.uniforms.uAudio.value = 0;
        }
      }
      return STATE.audioEnabled;
    };

    (window as any).triggerCapture = () => {
      renderer.render(scene, camera);
      const link = document.createElement('a');
      link.download = `sahil-os-${Date.now()}.png`;
      link.href = renderer.domElement.toDataURL('image/png');
      link.click();
    };

    // Mouse Fallback with reduced motion check
    const onMouseMove = (e: MouseEvent) => {
      if (STATE.hands.active) return;
      const factor = prefersReducedMotion ? 0.25 : 1.0;
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      STATE.hands.right.target.set(x * 30 * factor, y * 20 * factor, 0);
    };

    // Touch support for mobile interaction
    const handleTouchMove = (e: TouchEvent) => {
      if (STATE.hands.active || e.touches.length === 0) return;
      const touch = e.touches[0];
      const factor = prefersReducedMotion ? 0.25 : 1.0;
      const x = (touch.clientX / window.innerWidth) * 2 - 1;
      const y = -(touch.clientY / window.innerHeight) * 2 + 1;
      STATE.hands.right.target.set(x * 30 * factor, y * 20 * factor, 0);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);
      composer.setSize(width, height);
      
      const newIsMobile = width < 768;
      CONFIG.cameraZ = newIsMobile ? 40 : 28;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    // --- ANIMATION LOOP ---
    const clock = new THREE.Clock();
    let animationFrameId: number;
    let useComposer = true;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta() * (prefersReducedMotion ? 0.25 : 1.0);
      STATE.time += delta;

      // Simulated Audio level pulsing
      if (STATE.audioEnabled) {
        // Create organic wave fluctuations
        const wave1 = Math.sin(STATE.time * 4) * 0.15;
        const wave2 = Math.cos(STATE.time * 8.5) * 0.08;
        const basePulse = Math.max(0, wave1 + wave2 + 0.12);
        STATE.audioLevel += (basePulse - STATE.audioLevel) * 0.15;
        material.uniforms.uAudio.value = STATE.audioLevel;
      }

      // Mode Transition
      if (Math.abs(STATE.mode - STATE.targetMode) > 0.001) {
        STATE.mode += (STATE.targetMode - STATE.mode) * 0.05;
      } else {
        STATE.mode = STATE.targetMode;
      }
      material.uniforms.uMode.value = STATE.mode;

      // Update Time
      material.uniforms.uTime.value = STATE.time;
      finalPass.uniforms.uTime.value = STATE.time;

      // Smooth Hand/Mouse Movement
      const lerpFactor = 0.1;
      STATE.hands.left.pos.lerp(STATE.hands.left.target, lerpFactor);
      STATE.hands.right.pos.lerp(STATE.hands.right.target, lerpFactor);

      material.uniforms.uHandLeft.value.copy(STATE.hands.left.pos);
      material.uniforms.uHandRight.value.copy(STATE.hands.right.pos);
      material.uniforms.uHandLeftState.value = STATE.hands.left.state;
      material.uniforms.uHandRightState.value = STATE.hands.right.state;

      // Color Smooth Transition
      const targetC1 = palettes[STATE.colorPalette].c1;
      const targetC2 = palettes[STATE.colorPalette].c2;
      material.uniforms.uColor1.value.lerp(targetC1, 0.05);
      material.uniforms.uColor2.value.lerp(targetC2, 0.05);

      // Camera Sway (Subtle idle movement)
      if (!STATE.hands.active) {
        const zTarget = CONFIG.cameraZ + Math.sin(STATE.time * 0.5) * (prefersReducedMotion ? 0.5 : 2);
        camera.position.z += (zTarget - camera.position.z) * 0.02;
        camera.position.x = Math.sin(STATE.time * 0.2) * (prefersReducedMotion ? 0.5 : 2);
        camera.position.y = Math.cos(STATE.time * 0.15) * (prefersReducedMotion ? 0.5 : 2);
        camera.lookAt(0, 0, 0);
      }

      if (useComposer) {
        try {
          composer.render();
        } catch (err) {
          console.warn("Postprocessing failed, falling back to basic rendering:", err);
          useComposer = false;
          renderer.render(scene, camera);
        }
      } else {
        renderer.render(scene, camera);
      }
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      initializedRef.current = false;
    };
  }, []);

  return (
    <>
      <div className="mobile-nebula-glow block md:hidden" />
      <div
        id="canvas-container"
        ref={containerRef}
        className="fixed inset-0 z-0 bg-[#030305] pointer-events-none select-none block overflow-hidden"
        style={{
          width: '100vw',
          height: '100dvh',
          minHeight: '100vh',
        }}
      />
    </>
  );
};
