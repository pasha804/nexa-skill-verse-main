
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface FeatureSceneProps {
  icon: string;
  color: string;
}

const AnimatedOrb = ({ icon, color }: FeatureSceneProps) => {
  const orbRef = useRef<THREE.Mesh>(null);
  const innerOrbRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (orbRef.current) {
      orbRef.current.rotation.y = time * 0.3;
      orbRef.current.rotation.x = Math.sin(time * 0.2) * 0.1;
      
      // Pulsing effect
      const pulse = 1 + Math.sin(time * 2) * 0.1;
      orbRef.current.scale.setScalar(pulse);
    }
    
    if (innerOrbRef.current) {
      innerOrbRef.current.rotation.y = -time * 0.5;
      innerOrbRef.current.rotation.z = Math.sin(time * 0.3) * 0.2;
    }
    
    if (particlesRef.current) {
      particlesRef.current.rotation.y = time * 0.1;
      particlesRef.current.rotation.x = Math.sin(time * 0.15) * 0.05;
    }
  });

  // Create particle positions
  const particleCount = 50;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  
  for (let i = 0; i < particleCount; i++) {
    const radius = 1.5 + Math.random() * 0.5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI;
    
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
    
    // Use the color prop for particles
    const colorObj = new THREE.Color(color);
    colors[i * 3] = colorObj.r;
    colors[i * 3 + 1] = colorObj.g;
    colors[i * 3 + 2] = colorObj.b;
  }

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={1.5}>
      <group>
        {/* Outer glowing orb */}
        <mesh ref={orbRef}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.2}
            transparent
            opacity={0.7}
          />
        </mesh>
        
        {/* Inner rotating core */}
        <mesh ref={innerOrbRef} scale={0.6}>
          <dodecahedronGeometry args={[1]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive={color}
            emissiveIntensity={0.5}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
        
        {/* Floating particles */}
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particleCount}
              array={positions}
              itemSize={3}
            />
            <bufferAttribute
              attach="attributes-color"
              count={particleCount}
              array={colors}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial 
            size={0.05} 
            transparent 
            opacity={0.8}
            sizeAttenuation={true}
            vertexColors={true}
            blending={THREE.AdditiveBlending}
          />
        </points>
        
        {/* Icon text floating around */}
        <mesh position={[0, 0, 1.2]}>
          <planeGeometry args={[0.6, 0.6]} />
          <meshBasicMaterial 
            transparent 
            opacity={0}
          />
        </mesh>
        
        <Sparkles count={20} scale={2} size={3} speed={0.6} color={color} />
      </group>
    </Float>
  );
};

const FeatureScene = ({ icon, color }: FeatureSceneProps) => {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 75 }}>
      <Environment preset="night" />
      
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color={color} />
      <pointLight position={[-5, -5, -5]} intensity={1} color="#FFFFFF" />
      
      <AnimatedOrb icon={icon} color={color} />
    </Canvas>
  );
};

export default FeatureScene;
