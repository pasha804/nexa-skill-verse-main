
import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Environment, Sparkles, Stars, Sphere, Box, Torus, Dodecahedron } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShape = ({ position, geometry, color, scale = 1, speed = 1 }: { 
  position: [number, number, number], 
  geometry: 'sphere' | 'box' | 'torus' | 'dodecahedron',
  color: string, 
  scale?: number,
  speed?: number
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime;
      
      // Smooth rotation
      meshRef.current.rotation.x = Math.sin(time * 0.3 * speed) * 0.3;
      meshRef.current.rotation.y = time * 0.2 * speed;
      meshRef.current.rotation.z = Math.cos(time * 0.4 * speed) * 0.2;
      
      // Floating motion
      meshRef.current.position.y = position[1] + Math.sin(time * 0.5 * speed + position[0]) * 0.5;
      
      // Gentle pulsing
      const pulse = 1 + Math.sin(time * 1.5 * speed) * 0.1;
      meshRef.current.scale.setScalar(scale * pulse);
    }
  });

  const renderGeometry = () => {
    const props = {
      ref: meshRef,
      position,
      scale,
    };

    const material = (
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.2}
        metalness={0.8}
        roughness={0.2}
        transparent
        opacity={0.8}
      />
    );

    switch (geometry) {
      case 'sphere':
        return (
          <mesh {...props}>
            <sphereGeometry args={[1, 32, 32]} />
            {material}
          </mesh>
        );
      case 'box':
        return (
          <mesh {...props}>
            <boxGeometry args={[1.5, 1.5, 1.5]} />
            {material}
          </mesh>
        );
      case 'torus':
        return (
          <mesh {...props}>
            <torusGeometry args={[1, 0.4, 16, 100]} />
            {material}
          </mesh>
        );
      case 'dodecahedron':
        return (
          <mesh {...props}>
            <dodecahedronGeometry args={[1]} />
            {material}
          </mesh>
        );
    }
  };

  return (
    <Float speed={1.5 * speed} rotationIntensity={0.5} floatIntensity={2}>
      {renderGeometry()}
      <Sparkles count={15} scale={2} size={2} speed={0.4} />
    </Float>
  );
};

const ParticleField = () => {
  const pointsRef = useRef<THREE.Points>(null);
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(2000 * 3);
    const colors = new Float32Array(2000 * 3);
    
    for (let i = 0; i < 2000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
      
      // Color palette
      const colorChoice = Math.random();
      if (colorChoice < 0.3) {
        colors[i * 3] = 0; colors[i * 3 + 1] = 1; colors[i * 3 + 2] = 1; // Cyan
      } else if (colorChoice < 0.6) {
        colors[i * 3] = 1; colors[i * 3 + 1] = 0.2; colors[i * 3 + 2] = 0.8; // Pink
      } else {
        colors[i * 3] = 1; colors[i * 3 + 1] = 1; colors[i * 3 + 2] = 0; // Yellow
      }
    }
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.001;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.positions.length / 3}
          array={particlesPosition.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particlesPosition.colors.length / 3}
          array={particlesPosition.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.015} 
        transparent 
        opacity={0.6}
        sizeAttenuation={true}
        vertexColors={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const WaveRings = () => {
  const ringsRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ringsRef.current) {
      ringsRef.current.rotation.z = state.clock.elapsedTime * 0.1;
      ringsRef.current.children.forEach((ring, index) => {
        const mesh = ring as THREE.Mesh;
        mesh.rotation.x = state.clock.elapsedTime * (0.2 + index * 0.1);
        mesh.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.1);
      });
    }
  });

  return (
    <group ref={ringsRef}>
      {[6, 8, 10].map((radius, index) => (
        <mesh key={index} position={[0, 0, 0]}>
          <torusGeometry args={[radius, 0.1, 16, 100]} />
          <meshBasicMaterial 
            color={index === 0 ? "#00FFFF" : index === 1 ? "#FF20DD" : "#FFFF00"}
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
};

const ModernHeroScene = () => {
  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 75 }}>
      <Suspense fallback={null}>
        <Environment preset="night" />
        
        {/* Atmospheric lighting */}
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00FFFF" />
        <pointLight position={[-10, -10, -10]} intensity={1.2} color="#FF20DD" />
        <pointLight position={[0, 15, 0]} intensity={1} color="#FFFF00" />
        
        <Stars radius={300} depth={60} count={1000} factor={6} saturation={0} fade speed={1} />
        
        {/* Floating geometric shapes */}
        <FloatingShape position={[-8, 3, -5]} geometry="sphere" color="#00FFFF" scale={0.8} speed={0.8} />
        <FloatingShape position={[8, -2, -5]} geometry="dodecahedron" color="#FF20DD" scale={0.6} speed={1.2} />
        <FloatingShape position={[6, 4, -3]} geometry="box" color="#FFFF00" scale={0.5} speed={1.0} />
        <FloatingShape position={[-6, -3, -3]} geometry="torus" color="#00FFFF" scale={0.4} speed={0.9} />
        <FloatingShape position={[0, 5, -7]} geometry="sphere" color="#FF20DD" scale={0.3} speed={1.3} />
        <FloatingShape position={[10, 0, -6]} geometry="dodecahedron" color="#FFFF00" scale={0.4} speed={0.7} />
        <FloatingShape position={[-10, 1, -6]} geometry="box" color="#00FFFF" scale={0.35} speed={1.1} />
        
        {/* Dynamic particle field */}
        <ParticleField />
        
        {/* Wave rings */}
        <WaveRings />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          maxPolarAngle={Math.PI / 1.8} 
          minPolarAngle={Math.PI / 2.2}
          autoRotate
          autoRotateSpeed={0.5}
          enableDamping
          dampingFactor={0.03}
        />
      </Suspense>
    </Canvas>
  );
};

export default ModernHeroScene;
