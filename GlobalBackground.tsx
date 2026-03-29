import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Cloud, Float } from '@react-three/drei';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

function FloatingParticles() {
  const ref = useRef<any>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      ref.current.rotation.x = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <group ref={ref}>
      <Stars radius={50} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
    </group>
  );
}

function FloatingShape({ position, color }: { position: [number, number, number], color: string }) {
  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh position={position}>
        <icosahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color={color} wireframe transparent opacity={0.3} />
      </mesh>
    </Float>
  );
}

export default function GlobalBackground() {
  const [webGLAvailable, setWebGLAvailable] = useState<boolean | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        return !!(gl && gl instanceof WebGLRenderingContext);
      } catch (e) {
        return false;
      }
    };
    setWebGLAvailable(checkWebGL());
  }, []);

  // While checking, render nothing or a simple background
  if (webGLAvailable === null) {
    return <div className={`fixed inset-0 -z-50 transition-colors duration-300 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`} />;
  }

  if (!webGLAvailable) {
    return (
      <div className={`fixed inset-0 -z-50 transition-colors duration-300 ${theme === 'dark' ? 'bg-black' : 'bg-gray-50'}`}>
        <div className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] ${theme === 'dark' ? 'from-indigo-900/20 via-black to-black' : 'from-indigo-100 via-white to-white'}`} />
      </div>
    );
  }

  return (
    <div className={`fixed inset-0 -z-50 pointer-events-none transition-colors duration-300 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
      <Canvas 
        camera={{ position: [0, 0, 10] }} 
        gl={{ 
          preserveDrawingBuffer: true, 
          alpha: true,
          antialias: false, // Disable antialiasing for better compatibility on old hardware
          powerPreference: 'high-performance'
        }}
        onError={(e) => {
          console.warn('WebGL Error caught by Canvas:', e);
          setWebGLAvailable(false);
        }}
      >
        <ambientLight intensity={theme === 'dark' ? 0.2 : 0.5} />
        <pointLight position={[10, 10, 10]} intensity={theme === 'dark' ? 0.5 : 0.8} />
        <FloatingParticles />
        <FloatingShape position={[-4, 2, -5]} color="#4f46e5" />
        <FloatingShape position={[4, -2, -5]} color="#ec4899" />
        <FloatingShape position={[0, 4, -8]} color="#8b5cf6" />
        <fog attach="fog" args={[theme === 'dark' ? '#000000' : '#ffffff', 5, 20]} />
      </Canvas>
      <div className={`absolute inset-0 transition-all duration-300 ${theme === 'dark' ? 'bg-gradient-to-b from-black/20 via-transparent to-black/80' : 'bg-gradient-to-b from-white/20 via-transparent to-white/80'}`} />
    </div>
  );
}
