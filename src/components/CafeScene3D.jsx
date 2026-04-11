import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ── Swirling coffee vortex particles ── */
const CoffeeVortex = ({ scrollProgress }) => {
  const ref = useRef(null);
  const smoothedProgress = useRef(0);
  const count = 800;

  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    const palette = [
      new THREE.Color('#5C3A1E'),
      new THREE.Color('#8B6914'),
      new THREE.Color('#D4A574'),
      new THREE.Color('#C8956C'),
      new THREE.Color('#A0522D'),
    ];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 12;
      const radius = 0.3 + (i / count) * 5;
      const y = (Math.random() - 0.5) * 6;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
      sz[i] = 2 + Math.random() * 4;
    }
    return [pos, col, sz];
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    smoothedProgress.current += (scrollProgress - smoothedProgress.current) * 0.08;
    const p = smoothedProgress.current;
    
    const t = clock.getElapsedTime();
    const posArray = ref.current.geometry.attributes.position.array;

    const expand = 1 + p * 2;
    const lift = p * 4;

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 12 + t * 0.15;
      const baseRadius = 0.3 + (i / count) * 5;
      const radius = baseRadius * expand;
      const wave = Math.sin(t * 0.5 + i * 0.02) * 0.3;
      posArray[i * 3] = Math.cos(angle) * radius;
      posArray[i * 3 + 1] = ((i / count) - 0.5) * 6 * expand + wave - lift;
      posArray[i * 3 + 2] = Math.sin(angle) * radius;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
    ref.current.rotation.y = t * 0.08;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
        <bufferAttribute attach="attributes-size" count={count} array={sizes} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial vertexColors size={0.06} transparent opacity={0.7} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
};

/* ── Glowing ring orbits ── */
const GlowingRings = ({ scrollProgress }) => {
  const group = useRef(null);
  const smoothedProgress = useRef(0);

  useFrame(({ clock }) => {
    if (!group.current) return;
    smoothedProgress.current += (scrollProgress - smoothedProgress.current) * 0.08;
    const t = clock.getElapsedTime();
    group.current.rotation.x = Math.sin(t * 0.1) * 0.3 + smoothedProgress.current * 1.5;
    group.current.rotation.z = t * 0.05;
  });

  return (
    <group ref={group}>
      {[1.8, 2.5, 3.2].map((radius, i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.3, i * 0.5, 0]}>
          <torusGeometry args={[radius, 0.008, 8, 100]} />
          <meshBasicMaterial color={i === 1 ? '#D4A574' : '#8B6914'} transparent opacity={0.3 - i * 0.05} />
        </mesh>
      ))}
    </group>
  );
};

/* ── Rising steam / embers ── */
const SteamEmbers = ({ scrollProgress }) => {
  const ref = useRef(null);
  const smoothedProgress = useRef(0);
  const count = 200;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = Math.random() * 10 - 5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    smoothedProgress.current += (scrollProgress - smoothedProgress.current) * 0.08;
    const t = clock.getElapsedTime();
    const arr = ref.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += 0.008 + smoothedProgress.current * 0.01;
      arr[i * 3] += Math.sin(t + i) * 0.002;
      if (arr[i * 3 + 1] > 5) {
        arr[i * 3 + 1] = -5;
        arr[i * 3] = (Math.random() - 0.5) * 10;
        arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#D4A574" size={0.03} transparent opacity={0.5} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
};

/* ── Mouse-reactive camera ── */
const CameraRig = ({ scrollProgress }) => {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const smoothedProgress = useRef(0);

  useMemo(() => {
    const handler = (e) => {
      const clientX = 'touches' in e ? e.touches[0]?.clientX ?? 0 : e.clientX;
      const clientY = 'touches' in e ? e.touches[0]?.clientY ?? 0 : e.clientY;
      mouse.current.x = (clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handler, { passive: true });
    window.addEventListener('touchmove', handler, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handler);
      window.removeEventListener('touchmove', handler);
    };
  }, []);

  useFrame(() => {
    smoothedProgress.current += (scrollProgress - smoothedProgress.current) * 0.08;
    const p = smoothedProgress.current;
    
    const targetX = mouse.current.x * 0.8;
    const targetY = -mouse.current.y * 0.5 + p * 3;
    const targetZ = 7 - p * 2;
    camera.position.x += (targetX - camera.position.x) * 0.03;
    camera.position.y += (targetY - camera.position.y) * 0.03;
    camera.position.z += (targetZ - camera.position.z) * 0.03;
    camera.lookAt(0, p * 1 + 1.2, 0);
  });

  return null;
};

/* ── Main Scene ── */
const CafeScene3D = ({ scrollProgress = 0 }) => (
  <div className="absolute inset-0">
    <Canvas
      camera={{ position: [0, 0, 7], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
      resize={{ scroll: false }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 3, 3]} intensity={1} color="#D4A574" distance={15} />
      <pointLight position={[-3, -2, 2]} intensity={0.5} color="#8B6914" distance={12} />

      <CoffeeVortex scrollProgress={scrollProgress} />
      <GlowingRings scrollProgress={scrollProgress} />
      <SteamEmbers scrollProgress={scrollProgress} />
      <CameraRig scrollProgress={scrollProgress} />
    </Canvas>
  </div>
);

export default CafeScene3D;
