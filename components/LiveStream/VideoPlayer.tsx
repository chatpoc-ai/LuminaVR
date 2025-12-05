import React from 'react';
import { X, Users, Activity } from 'lucide-react';
import { LiveStream } from '../../types';

interface VideoPlayerProps {
  stream: LiveStream;
  onClose: () => void;
  isOverlay?: boolean;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ stream, onClose, isOverlay = true }) => {
  return (
    <div className={`
      bg-black border border-gray-800 shadow-2xl overflow-hidden
      ${isOverlay 
        ? 'fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-4xl z-50 rounded-xl' 
        : 'w-full h-full'}
    `}>
      {/* Header */}
      <div className="bg-gradient-to-r from-red-900 to-black p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-2 py-0.5 bg-red-600 rounded text-xs font-bold text-white uppercase tracking-wider animate-pulse">
            <Activity size={12} /> Live
          </div>
          <div>
            <h3 className="text-white font-bold text-lg leading-none">{stream.title}</h3>
            <p className="text-gray-300 text-xs mt-1">Presented by {stream.presenter}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-gray-300 text-sm">
            <Users size={16} />
            <span>1.2k watching</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-full transition-colors text-white"
          >
            <X size={24} />
          </button>
        </div>
      </div>

      {/* Video Content */}
      <div className="relative aspect-video bg-gray-900">
        <video 
          src={stream.url}
          className="w-full h-full object-cover"
          autoPlay
          controls
          loop
          muted={false} // Start unmuted if possible, but browsers might block
        />
      </div>

      {/* Chat/Interaction Placeholder */}
      <div className="p-4 bg-gray-900 text-gray-400 text-sm flex justify-between items-center border-t border-gray-800">
         <p>Interactive stream enabled via WebRTC (Simulated).</p>
         <button className="text-indigo-400 hover:text-indigo-300 text-xs uppercase font-bold tracking-widest">
            Join Discussion &rarr;
         </button>
      </div>
    </div>
  );
};

export default VideoPlayer;
