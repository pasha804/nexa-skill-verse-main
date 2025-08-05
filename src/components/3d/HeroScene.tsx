
import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text3D, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

const FloatingCube = ({ position, color, scale = 1 }: { position: [number, number, number], color: string, scale?: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.5;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={color} transparent opacity={0.8} />
      </mesh>
    </Float>
  );
};

const FloatingSphere = ({ position, color }: { position: [number, number, number], color: string }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.005;
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <MeshTransmissionMaterial
          color={color}
          transmission={0.9}
          roughness={0.1}
          thickness={0.5}
          chromaticAberration={0.1}
        />
      </mesh>
    </Float>
  );
};

const SkillNode = ({ position, label }: { position: [number, number, number], label: string }) => {
  return (
    <Float speed={1.8} rotationIntensity={0.3} floatIntensity={1.5}>
      <group position={position}>
        <mesh>
          <cylinderGeometry args={[0.3, 0.3, 0.1, 8]} />
          <meshStandardMaterial color="#00FFFF" emissive="#00FFFF" emissiveIntensity={0.2} />
        </mesh>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          size={0.1}
          height={0.02}
          position={[-0.2, 0.1, 0]}
        >
          {label}
          <meshStandardMaterial color="#FFFFFF" />
        </Text3D>
      </group>
    </Float>
  );
};

const ParticleSystem = () => {
  const pointsRef = useRef<THREE.Points>(null);
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(2000 * 3);
    for (let i = 0; i < 2000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x += 0.0005;
      pointsRef.current.rotation.y += 0.0005;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.length / 3}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#00FFFF" transparent opacity={0.6} />
    </points>
  );
};

const HeroScene = () => {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00FFFF" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#39FF14" />
      
      {/* Floating geometric shapes */}
      <FloatingCube position={[-4, 2, -2]} color="#00FFFF" scale={0.8} />
      <FloatingCube position={[4, -1, -3]} color="#39FF14" scale={0.6} />
      <FloatingSphere position={[2, 3, -1]} color="#FFD700" />
      <FloatingSphere position={[-3, -2, -4]} color="#FF3B30" />
      
      {/* Skill nodes */}
      <SkillNode position={[-2, 1, 2]} label="React" />
      <SkillNode position={[3, 0, 1]} label="Design" />
      <SkillNode position={[0, -2, 3]} label="AI" />
      
      {/* Particle system */}
      <ParticleSystem />
      
      <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 2} />
    </Canvas>
  );
};

export default HeroScene;
