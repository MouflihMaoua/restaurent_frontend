import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';

function Tagine({ position = [0, 0, 0] }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh ref={meshRef}>
          <coneGeometry args={[1, 0.8, 8]} />
          <meshStandardMaterial color="#c1272d" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[1.2, 1.2, 0.3, 8]} />
          <meshStandardMaterial color="#8b4513" metalness={0.3} roughness={0.7} />
        </mesh>
      </Float>
    </group>
  );
}

function Teapot({ position = [0, 0, 0] }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group position={position}>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[0.8, 16, 16]} />
          <meshStandardMaterial color="#f4c430" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0.8, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 0.6, 8]} />
          <meshStandardMaterial color="#f4c430" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.3, 8]} />
          <meshStandardMaterial color="#f4c430" metalness={0.7} roughness={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

function Football({ position = [0, 0, 0] }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.02;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group position={position}>
      <Float speed={3} rotationIntensity={1} floatIntensity={0.8}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshStandardMaterial color="#ffffff" metalness={0.1} roughness={0.9} />
        </mesh>
        <mesh ref={meshRef}>
          <octahedronGeometry args={[0.51, 0]} />
          <meshStandardMaterial color="#000000" metalness={0.1} roughness={0.9} />
        </mesh>
      </Float>
    </group>
  );
}

function Trophy({ position = [0, 0, 0] }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <group position={position}>
      <Float speed={2.5} rotationIntensity={0.4} floatIntensity={0.4}>
        <mesh ref={meshRef}>
          <cylinderGeometry args={[0.3, 0.5, 1.2, 8]} />
          <meshStandardMaterial color="#f4c430" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0.8, 0]}>
          <sphereGeometry args={[0.4, 16, 16]} />
          <meshStandardMaterial color="#f4c430" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, -0.8, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.2, 8]} />
          <meshStandardMaterial color="#8b4513" metalness={0.5} roughness={0.5} />
        </mesh>
      </Float>
    </group>
  );
}

const MoroccanScene = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#f4c430" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#c1272d" />
        <pointLight position={[0, 5, 0]} intensity={0.8} color="#ffffff" />
        
        <Tagine position={[-3, 1, 0]} />
        <Teapot position={[3, 1, 0]} />
        <Football position={[0, -1, 2]} />
        <Trophy position={[0, 2, -2]} />
        
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
};

export default MoroccanScene;
