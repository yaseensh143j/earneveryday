import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Stars } from '@react-three/drei';
import { useRef, useState, useEffect, Component, ReactNode } from 'react';
import { useTheme } from '../context/ThemeContext';

// Error Boundary to catch Canvas errors
class ErrorBoundary extends Component<{ children: ReactNode, fallback: ReactNode }, { hasError: boolean }> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("ThreeHero Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function FallbackHero({ theme }: { theme: string }) {
  return (
    <div className={`absolute inset-0 -z-10 h-full w-full transition-colors duration-300 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
      <div className={`absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] ${theme === 'dark' ? 'from-indigo-900/20 via-black to-black' : 'from-indigo-100 via-white to-white'}`} />
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px] ${theme === 'dark' ? 'bg-indigo-600/10' : 'bg-indigo-600/5'}`} />
    </div>
  );
}

function AnimatedSphere() {
  const meshRef = useRef<any>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere args={[1, 64, 64]} scale={2.5} ref={meshRef}>
        <MeshDistortMaterial
          color="#4f46e5"
          attach="material"
          distort={0.6}
          speed={1.5}
          roughness={0.1}
          metalness={0.9}
          emissive="#312e81"
          emissiveIntensity={0.2}
        />
      </Sphere>
    </Float>
  );
}

export default function ThreeHero() {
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

  if (webGLAvailable === null) {
    return <div className={`absolute inset-0 -z-10 h-full w-full transition-colors duration-300 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`} />;
  }

  if (!webGLAvailable) {
    return <FallbackHero theme={theme} />;
  }

  return (
    <div className={`absolute inset-0 -z-10 h-full w-full transition-colors duration-300 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
      <ErrorBoundary fallback={<FallbackHero theme={theme} />}>
        <Canvas 
          camera={{ position: [0, 0, 6] }} 
          gl={{ 
            preserveDrawingBuffer: true, 
            antialias: false,
            powerPreference: 'high-performance'
          }}
          onError={() => setWebGLAvailable(false)}
        >
          <ambientLight intensity={theme === 'dark' ? 0.5 : 0.8} />
          <directionalLight position={[10, 10, 5]} intensity={theme === 'dark' ? 1.5 : 2} color="#818cf8" />
          <pointLight position={[-10, -10, -5]} intensity={theme === 'dark' ? 1 : 1.5} color="#ec4899" />
          <Stars radius={100} depth={50} count={7000} factor={4} saturation={0} fade speed={1} />
          <AnimatedSphere />
          <fog attach="fog" args={[theme === 'dark' ? '#000000' : '#ffffff', 5, 20]} />
        </Canvas>
      </ErrorBoundary>
      <div className={`absolute inset-0 pointer-events-none transition-all duration-300 ${theme === 'dark' ? 'bg-gradient-to-b from-transparent via-black/20 to-black' : 'bg-gradient-to-b from-transparent via-white/20 to-white'}`} />
    </div>
  );
}
