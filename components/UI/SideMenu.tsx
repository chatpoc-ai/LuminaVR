import React from 'react';
import { X, Map, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { Panorama } from '../../types';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  panoramas: Panorama[];
  currentPanoramaId: string;
  onSelectPanorama: (id: string) => void;
}

const SideMenu: React.FC<SideMenuProps> = ({ 
  isOpen, 
  onClose, 
  panoramas, 
  currentPanoramaId,
  onSelectPanorama 
}) => {
  return (
    <>
      {/* Backdrop */}
      <div 
        className={`
          fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300
          ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        onClick={onClose}
      />

      {/* Drawer */}
      <div 
        className={`
          fixed top-0 left-0 h-full w-80 bg-gray-900/95 border-r border-gray-800 z-50 
          transform transition-transform duration-300 ease-out shadow-2xl flex flex-col
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Header */}
        <div className="p-5 border-b border-gray-800 flex justify-between items-center bg-black/20">
          <div className="flex items-center gap-2 text-indigo-400">
            <Map size={20} />
            <h2 className="font-bold text-lg tracking-wide text-white">Gallery Map</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">
            Available Rooms
          </div>
          
          {panoramas.map((pano) => {
            const isActive = pano.id === currentPanoramaId;
            return (
              <button
                key={pano.id}
                onClick={() => {
                  onSelectPanorama(pano.id);
                  onClose();
                }}
                className={`
                  w-full text-left group relative overflow-hidden rounded-xl border transition-all duration-200
                  ${isActive 
                    ? 'bg-indigo-900/40 border-indigo-500/50 shadow-lg shadow-indigo-900/20' 
                    : 'bg-gray-800/40 border-gray-700/50 hover:bg-gray-800 hover:border-gray-600'}
                `}
              >
                <div className="flex p-3 gap-3 items-start">
                  {/* Thumbnail / Icon */}
                  <div className={`
                    w-12 h-12 rounded-lg flex-shrink-0 flex items-center justify-center
                    ${isActive ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-400 group-hover:bg-gray-600 group-hover:text-gray-200'}
                  `}>
                    <ImageIcon size={20} />
                  </div>

                  {/* Text Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-medium truncate ${isActive ? 'text-white' : 'text-gray-200'}`}>
                      {pano.title}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-2 mt-0.5">
                      {pano.description}
                    </p>
                  </div>

                  {/* Active Indicator */}
                  {isActive && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <div className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]" />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-800 bg-black/20">
          <button className="w-full py-2 px-4 rounded-lg bg-gray-800 hover:bg-gray-700 text-sm text-gray-300 transition-colors flex items-center justify-center gap-2">
             <span>View Gallery Settings</span>
             <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </>
  );
};

export default SideMenu;