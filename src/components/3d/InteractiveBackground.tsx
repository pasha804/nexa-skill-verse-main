
import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import * as THREE from 'three';

const FloatingGeometry = ({ position, color, scale = 1, speed = 1 }: {
  position: [number, number, number];
  color: string;
  scale?: number;
  speed?: number;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime;
      
      meshRef.current.rotation.x = Math.sin(time * 0.2 * speed) * 0.3;
      meshRef.current.rotation.y = time * 0.1 * speed;
      meshRef.current.rotation.z = Math.cos(time * 0.15 * speed) * 0.2;
      
      // Floating motion
      meshRef.current.position.y = position[1] + Math.sin(time * 0.3 * speed + position[0]) * 2;
      
      // Gentle pulsing
      const pulse = 1 + Math.sin(time * 0.8 * speed) * 0.15;
      meshRef.current.scale.setScalar(scale * pulse);
    }
  });

  return (
    <Float speed={1 * speed} rotationIntensity={0.3} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <octahedronGeometry args={[1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.2}
          metalness={0.8}
          roughness={0.3}
          transparent
          opacity={0.6}
        />
      </mesh>
    </Float>
  );
};

const MovingParticles = () => {
  const pointsRef = useRef<THREE.Points>(null);
  
  const { positions, colors } = useMemo(() => {
    const count = 800;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    const colorPalette = [
      new THREE.Color('#00FFFF'), // Cyan
      new THREE.Color('#39FF14'), // Neon Green  
      new THREE.Color('#FFD700'), // Gold
      new THREE.Color('#FF1493'), // Deep Pink
      new THREE.Color('#9370DB'), // Medium Purple
    ];
    
    for (let i = 0; i < count; i++) {
      // Spread particles in a larger area
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
      
      // Random color from palette
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      const time = state.clock.elapsedTime;
      pointsRef.current.rotation.y = time * 0.05;
      pointsRef.current.rotation.x = Math.sin(time * 0.1) * 0.02;
      pointsRef.current.rotation.z = Math.cos(time * 0.08) * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.02} 
        transparent 
        opacity={0.7}
        sizeAttenuation={true}
        vertexColors={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const EnergyRings = () => {
  const ringsRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ringsRef.current) {
      const time = state.clock.elapsedTime;
      ringsRef.current.rotation.z = time * 0.05;
      
      ringsRef.current.children.forEach((ring, index) => {
        const mesh = ring as THREE.Mesh;
        mesh.rotation.x = time * (0.1 + index * 0.05);
        mesh.rotation.y = time * (0.08 + index * 0.03);
        
        const scale = 1 + Math.sin(time * 0.3 + index * 0.5) * 0.1;
        mesh.scale.setScalar(scale);
      });
    }
  });

  const ringColors = ['#00FFFF', '#39FF14', '#FFD700', '#FF1493'];

  return (
    <group ref={ringsRef}>
      {[8, 12, 16, 20].map((radius, index) => (
        <mesh key={index} position={[0, 0, 0]}>
          <torusGeometry args={[radius, 0.15, 8, 64]} />
          <meshBasicMaterial 
            color={ringColors[index]}
            transparent
            opacity={0.2}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
};

const InteractiveBackground = () => {
  return (
    <Canvas camera={{ position: [0, 0, 20], fov: 60 }}>
      {/* Enhanced lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[15, 15, 15]} intensity={1.2} color="#00FFFF" />
      <pointLight position={[-15, -15, -15]} intensity={1} color="#39FF14" />
      <pointLight position={[0, 20, 0]} intensity={0.8} color="#FFD700" />
      
      <Stars radius={400} depth={80} count={1500} factor={8} saturation={0} fade speed={0.5} />
      
      {/* Floating geometric shapes */}
      <FloatingGeometry position={[-15, 5, -10]} color="#00FFFF" scale={0.8} speed={0.7} />
      <FloatingGeometry position={[15, -3, -8]} color="#39FF14" scale={0.6} speed={1.1} />
      <FloatingGeometry position={[12, 8, -12]} color="#FFD700" scale={0.5} speed={0.9} />
      <FloatingGeometry position={[-12, -6, -6]} color="#FF1493" scale={0.4} speed={1.3} />
      <FloatingGeometry position={[0, 10, -15]} color="#9370DB" scale={0.7} speed={0.6} />
      <FloatingGeometry position={[-8, 2, -9]} color="#00FFFF" scale={0.3} speed={1.2} />
      <FloatingGeometry position={[8, -8, -11]} color="#39FF14" scale={0.45} speed={0.8} />
      
      {/* Moving particle field */}
      <MovingParticles />
      
      {/* Energy rings */}
      <EnergyRings />
    </Canvas>
  );
};

export default InteractiveBackground;
