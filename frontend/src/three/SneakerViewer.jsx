import { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls, useProgress } from '@react-three/drei';
import { RotateCw } from 'lucide-react';
import SneakerModel from './SneakerModel.jsx';
import SneakerLighting from './SneakerLighting.jsx';

class ViewerErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

function LoadingOverlay() {
  const { active } = useProgress();
  if (!active) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-3">
      <span className="h-9 w-9 animate-spin rounded-full border-2 border-black/15 border-t-ink" />
      <span className="whitespace-nowrap rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-600 backdrop-blur">
        Loading 3D
      </span>
    </div>
  );
}

function ModelFallback({ sneaker }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center">
      {sneaker?.thumbnail ? (
        <img src={sneaker.thumbnail} alt={`${sneaker.name} catalogue image`} className="max-h-[70%] w-auto object-contain" />
      ) : null}
      <p className="max-w-xs text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
        3D preview unavailable — showing catalogue image
      </p>
    </div>
  );
}

export default function SneakerViewer({
  sneaker,
  colors,
  autoRotate = false,
  className = '',
  interactive = true,
  showHint = false,
  turntable = false,
  selectedPart = null,
  onSelectPart,
}) {
  if (!sneaker?.modelPath) return <ModelFallback sneaker={sneaker} />;

  return (
    <div className={`relative h-full w-full ${className}`}>
      <ViewerErrorBoundary key={sneaker.modelPath} fallback={<ModelFallback sneaker={sneaker} />}>
        <Canvas
          shadows
          dpr={[1, 1.8]}
          camera={{ fov: 32, position: [5.2, 3.2, 6.4], near: 0.1, far: 100 }}
          gl={{ antialias: true, alpha: true }}
          aria-label={`Interactive 3D model of ${sneaker.name}`}
        >
          <Suspense fallback={null}>
            <SneakerLighting />
            <group position={[0, 0, 0]} rotation={[0, -0.38, 0]} scale={0.92}>
              <SneakerModel
                modelPath={sneaker.modelPath}
                colors={colors}
                selectedPart={selectedPart}
                onSelectPart={onSelectPart}
              />
            </group>
            {turntable ? (
              <mesh position={[0, -0.62, 0]} receiveShadow>
                <cylinderGeometry args={[2.35, 2.45, 1.24, 64]} />
                <meshStandardMaterial color="#18191c" roughness={0.55} metalness={0.15} />
              </mesh>
            ) : null}
            <ContactShadows
              position={[0, 0.015, 0]}
              opacity={turntable ? 0.55 : 0.32}
              scale={9}
              blur={2.6}
              far={4}
              resolution={512}
              color={turntable ? '#000000' : '#1a1a1a'}
            />
          </Suspense>
          <OrbitControls
            makeDefault
            enablePan={false}
            enableZoom={interactive}
            enableRotate={interactive}
            autoRotate={autoRotate}
            autoRotateSpeed={1.1}
            minDistance={5.6}
            maxDistance={11}
            minPolarAngle={0.5}
            maxPolarAngle={1.48}
            target={[0, 0.95, 0]}
            enableDamping
            dampingFactor={0.08}
          />
        </Canvas>
      </ViewerErrorBoundary>
      <LoadingOverlay />
      {showHint && (
        <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/40 bg-white/70 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-700 backdrop-blur">
          <RotateCw className="h-3 w-3" />
          {onSelectPart ? 'Drag to rotate · click a part to select' : 'Drag to rotate · scroll to zoom'}
        </div>
      )}
    </div>
  );
}
