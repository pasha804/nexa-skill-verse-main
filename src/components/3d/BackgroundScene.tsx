
import { useRef } from 'react';
import { Canvas, useFrame, extend, ThreeElements } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// Extend the JSX namespace to include Three.js elements
extend(THREE);

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

const AnimatedGrid = () => {
  const gridRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
      gridRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.05) * 0.05;
    }
  });

  return (
    <group ref={gridRef}>
      <gridHelper args={[20, 20, '#00FFFF', '#1A1A1A']} />
    </group>
  );
};

const FloatingRings = () => {
  return (
    <>
      {Array.from({ length: 5 }, (_, i) => (
        <Float key={i} speed={1 + i * 0.2} rotationIntensity={0.5} floatIntensity={1}>
          <mesh position={[Math.cos(i) * 3, Math.sin(i) * 2, -5 + i]}>
            <torusGeometry args={[1, 0.1, 16, 100]} />
            <meshStandardMaterial 
              color="#00FFFF" 
              transparent 
              opacity={0.3} 
              emissive="#00FFFF" 
              emissiveIntensity={0.1}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
};

const BackgroundScene = () => {
  return (
    <Canvas camera={{ position: [0, 2, 8], fov: 60 }}>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#00FFFF" />
      
      <AnimatedGrid />
      <FloatingRings />
    </Canvas>
  );
};

export default BackgroundScene;
