import React, { useState, useRef } from 'react';
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Hotspot as HotspotType } from '../../types';
import { Info, Video, ArrowRightCircle } from 'lucide-react';

interface HotspotProps {
  data: HotspotType;
  onClick: (hotspot: HotspotType) => void;
}

const Hotspot: React.FC<HotspotProps> = ({ data, onClick }) => {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<THREE.Group>(null);

  // Simple animation to pulse the hotspot
  useFrame((state) => {
    if (ref.current) {
      ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.1);
    }
  });

  const getIcon = () => {
    if (data.action === 'live_stream') return <Video size={20} />;
    if (data.targetPanoramaId) return <ArrowRightCircle size={20} />;
    return <Info size={20} />;
  };

  return (
    <group position={data.position} ref={ref}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onClick(data);
        }}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <circleGeometry args={[0.5, 32]} />
        <meshBasicMaterial 
          color={hovered ? "#6366f1" : "white"} 
          transparent 
          opacity={0.8} 
          side={THREE.DoubleSide} 
        />
      </mesh>
      
      {/* HTML Overlay for Label */}
      <Html distanceFactor={15}>
        <div 
          className={`
            pointer-events-none transform -translate-x-1/2 -translate-y-full mb-2
            flex flex-col items-center
            transition-opacity duration-300
            ${hovered ? 'opacity-100' : 'opacity-70'}
          `}
        >
          <div className="bg-black/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap flex items-center gap-2 border border-white/20 shadow-xl">
             {getIcon()}
             {data.label}
          </div>
          {hovered && data.description && (
             <div className="mt-2 bg-gray-900/90 text-gray-200 p-2 rounded text-xs max-w-[200px] text-center border border-gray-700">
               {data.description}
             </div>
          )}
        </div>
      </Html>
    </group>
  );
};

export default Hotspot;
