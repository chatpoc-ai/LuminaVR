import React, { Suspense, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, useTexture, Preload, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Panorama, Hotspot as HotspotType } from '../../types';
import Hotspot from './Hotspot';

// Inner component to handle texture loading and sphere rendering
const PanoramaSphere: React.FC<{ 
  panorama: Panorama; 
  onHotspotClick: (h: HotspotType) => void 
}> = ({ panorama, onHotspotClick }) => {
  const { gl } = useThree();
  // Load texture. Suspense will handle the loading state.
  const texture = useTexture(panorama.imageUrl);
  
  // Configure texture encoding and mapping
  useEffect(() => {
    texture.mapping = THREE.EquirectangularReflectionMapping;
    texture.colorSpace = THREE.SRGBColorSpace;
  }, [texture]);

  return (
    <group>
      <mesh scale={[-1, 1, 1]}>
        <sphereGeometry args={[500, 60, 40]} />
        <meshBasicMaterial map={texture} side={THREE.BackSide} />
      </mesh>
      {panorama.hotspots.map((hotspot) => (
        <Hotspot 
          key={hotspot.id} 
          data={hotspot} 
          onClick={onHotspotClick} 
        />
      ))}
    </group>
  );
};

const Loader = () => (
  <Html center>
    <div className="flex flex-col items-center">
      <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-white font-mono text-sm tracking-wider">LOADING ENVIRONMENT...</p>
    </div>
  </Html>
);

interface SceneProps {
  panorama: Panorama;
  onHotspotClick: (hotspot: HotspotType) => void;
}

const Scene: React.FC<SceneProps> = ({ panorama, onHotspotClick }) => {
  return (
    <Canvas 
      camera={{ position: [0, 0, 0.1], fov: 75 }} 
      className="w-full h-full bg-black"
    >
      <Suspense fallback={<Loader />}>
        <PanoramaSphere panorama={panorama} onHotspotClick={onHotspotClick} />
        <Preload all />
      </Suspense>
      
      <OrbitControls 
        enableZoom={false} 
        enablePan={false} 
        rotateSpeed={-0.5} // Negative for natural drag direction inside sphere
        dampingFactor={0.1}
      />
    </Canvas>
  );
};

export default Scene;
