import React from 'react';
import { X, MapPin, Navigation } from 'lucide-react';
import { Panorama } from '../../types';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  panorama: Panorama;
}

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose, panorama }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-md p-6 animate-fade-in transform transition-all">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-full"
          aria-label="Close details"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-2 mb-4 text-indigo-400">
          <MapPin size={18} />
          <span className="text-xs font-bold uppercase tracking-widest">Location Details</span>
        </div>

        <h2 className="text-2xl font-bold text-white mb-3">{panorama.title}</h2>
        
        <p className="text-gray-300 leading-relaxed text-sm md:text-base border-b border-gray-800 pb-4 mb-4">
          {panorama.description}
        </p>

        <div className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
              <Navigation size={12} />
              Points of Interest
            </h3>
            <div className="flex flex-wrap gap-2">
                {panorama.hotspots.length > 0 ? (
                  panorama.hotspots.map(h => (
                      <span key={h.id} className="text-xs bg-gray-800 text-gray-300 px-2.5 py-1.5 rounded-md border border-gray-700 hover:border-indigo-500/50 transition-colors cursor-default">
                          {h.label}
                      </span>
                  ))
                ) : (
                  <span className="text-xs text-gray-600 italic">No specific hotspots in this view.</span>
                )}
            </div>
        </div>
        
        <div className="mt-6 pt-2 flex justify-end">
             <button 
               onClick={onClose}
               className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
             >
               Return to Gallery
             </button>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;