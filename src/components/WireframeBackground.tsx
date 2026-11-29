import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// =============================================================================
// TYPES
// =============================================================================
interface MouseState {
  x: number;
  y: number;
}

// =============================================================================
// COMPOSANT : Grille topographique infinie réactive souris (Ultra-optimisée)
// =============================================================================
function TopoGrid({ mouse, isDark }: { mouse: React.MutableRefObject<MouseState>; isDark: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const { size } = useThree();

  // Segments adaptés pour un rendu 60 FPS ultra-léger
  const isMobile = size.width < 768;
  const segments = isMobile ? 20 : 36;
  const widthSegments = isMobile ? 38 : 68;

  // Géométrie : plan large incliné pour bien voir les reliefs
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(64, 34, widthSegments, segments);
    geo.rotateX(-Math.PI / 2.3);
    return geo;
  }, [segments, widthSegments]);

  // Frame loop : mise à jour directe du Float32Array (zéro allocation, zéro appel de méthode)
  useFrame((state) => {
    if (!meshRef.current) return;

    const time = state.clock.elapsedTime * 0.35;
    const posAttr = meshRef.current.geometry.attributes.position;
    const array = posAttr.array as Float32Array;
    const count = posAttr.count;

    const mx = mouse.current.x * 2.0;
    const my = mouse.current.y * 2.0;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const x = array[idx];
      const z = array[idx + 2];

      // Ondulation topographique fluide
      const wave =
        Math.sin(x * 0.45 + time) * 0.5 +
        Math.cos(z * 0.38 + time * 0.7) * 0.4;

      // Influence souris directe
      const mouseInfluence =
        Math.sin(x * 0.3 + mx) * 0.15 +
        Math.cos(z * 0.3 + my) * 0.15;

      array[idx + 1] = wave + mouseInfluence;
    }

    posAttr.needsUpdate = true;

    // Rotation douce de la grille
    meshRef.current.rotation.z = THREE.MathUtils.lerp(
      meshRef.current.rotation.z,
      mouse.current.x * 0.04,
      0.03
    );
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, -2.2, -1]}>
      <meshBasicMaterial
        color={isDark ? "#00FF41" : "#006b3f"}
        wireframe={true}
        transparent={true}
        opacity={isMobile ? (isDark ? 0.4 : 0.35) : (isDark ? 0.55 : 0.45)}
      />
    </mesh>
  );
}

// =============================================================================
// COMPOSANT : Particules (points fixes en constellation)
// =============================================================================
function StarField({ isDark }: { isDark: boolean }) {
  const pointsRef = useRef<THREE.Points>(null!);

  const { positions } = useMemo(() => {
    const count = 150;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return { positions: pos };
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.01;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={isDark ? "#00FF41" : "#006b3f"}
        size={0.04}
        transparent
        opacity={isDark ? 0.6 : 0.45}
        sizeAttenuation
      />
    </points>
  );
}

// =============================================================================
// COMPOSANT PRINCIPAL : Scène 3D Hero Wireframe
// =============================================================================
export default function WireframeBackground() {
  const mouse = useRef<MouseState>({ x: 0, y: 0 });
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.body.classList.contains('dark') : true
  );

  // Observer la classe 'dark' sur le body pour adapter dynamiquement la couleur du wireframe
  useEffect(() => {
    const checkDark = () => setIsDark(document.body.classList.contains('dark'));
    const observer = new MutationObserver(checkDark);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth)  * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 3, 9], fov: 60 }}
        gl={{
          antialias: false, // Inutile pour du wireframe pur et booste les FPS
          powerPreference: 'low-power',
          alpha: true,
        }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
      >
        {/* Lumière ambiante légère */}
        <ambientLight intensity={0.2} />

        {/* Grille topo ondulante optimisée */}
        <TopoGrid mouse={mouse} isDark={isDark} />

        {/* Constellation de points */}
        <StarField isDark={isDark} />
      </Canvas>
    </div>
  );
}
