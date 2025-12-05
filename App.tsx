import React, { useState, useCallback } from 'react';
import Scene from './components/VR/Scene';
import CuratorChat from './components/AI/CuratorChat';
import VideoPlayer from './components/LiveStream/VideoPlayer';
import InfoModal from './components/UI/InfoModal';
import SideMenu from './components/UI/SideMenu';
import Button from './components/UI/Button';
import { MOCK_GALLERY, MOCK_LIVE_STREAM } from './constants';
import { Hotspot, Panorama } from './types';
import { Sparkles, Map, Video as VideoIcon, Menu, Info, Eye } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [currentPanoramaId, setCurrentPanoramaId] = useState<string>(MOCK_GALLERY.panoramas[0].id);
  const [isLiveOpen, setIsLiveOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showUI, setShowUI] = useState(true);

  // Derived state
  const currentPanorama = MOCK_GALLERY.panoramas.find(p => p.id === currentPanoramaId) || MOCK_GALLERY.panoramas[0];

  // Handlers
  const handleHotspotClick = useCallback((hotspot: Hotspot) => {
    if (hotspot.targetPanoramaId) {
      setCurrentPanoramaId(hotspot.targetPanoramaId);
    } else if (hotspot.action === 'live_stream') {
      setIsLiveOpen(true);
    } else if (hotspot.action === 'info') {
      // For specific artwork info, we trigger the details modal
      // In a more complex app, we might pass specific hotspot content to the modal
      setIsInfoOpen(true);
    }
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* 3D Scene Layer */}
      <div className="absolute inset-0 z-0">
        <Scene 
          panorama={currentPanorama} 
          onHotspotClick={handleHotspotClick} 
        />
      </div>

      {/* Overlay UI Layer */}
      {showUI && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 md:p-6">
          
          {/* Top Bar */}
          <div className="flex justify-between items-start pointer-events-auto">
            <div className="flex flex-col gap-1 animate-fade-in">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                {MOCK_GALLERY.title}
              </h1>
              <div className="flex items-center gap-2 text-sm text-gray-400 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full w-fit">
                <Map size={14} />
                <span>{currentPanorama.title}</span>
              </div>
            </div>

            <div className="flex gap-2">
               <Button 
                variant="secondary" 
                size="sm"
                onClick={() => setIsLiveOpen(true)}
                className="shadow-lg border border-white/10"
                icon={<VideoIcon size={16} className="text-red-500" />}
              >
                Live Event
              </Button>
               <Button 
                variant="secondary" 
                size="sm" 
                onClick={() => setIsMenuOpen(true)}
                className="hidden md:flex shadow-lg border border-white/10"
                icon={<Menu size={16} />}
              >
                Menu
              </Button>
            </div>
          </div>

          {/* Bottom Control Bar */}
          <div className="flex justify-center items-end pointer-events-auto pb-4 md:pb-8">
            <div className="flex items-center gap-4 bg-black/60 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10 shadow-2xl transform transition-transform hover:scale-105">
               <button 
                onClick={() => setIsChatOpen(!isChatOpen)}
                className={`flex flex-col items-center gap-1 group ${isChatOpen ? 'text-indigo-400' : 'text-gray-300'}`}
              >
                <div className={`p-3 rounded-xl transition-all ${isChatOpen ? 'bg-indigo-500/20' : 'bg-white/5 group-hover:bg-white/10'}`}>
                  <Sparkles size={24} />
                </div>
                <span className="text-[10px] font-medium tracking-wider">AI GUIDE</span>
              </button>

              <div className="w-px h-10 bg-white/10 mx-2"></div>

              <button 
                className="flex flex-col items-center gap-1 text-gray-300 group"
                onClick={() => {
                   // Cycle to next room
                   const ids = MOCK_GALLERY.panoramas.map(p => p.id);
                   const currentIndex = ids.indexOf(currentPanoramaId);
                   const nextIndex = (currentIndex + 1) % ids.length;
                   setCurrentPanoramaId(ids[nextIndex]);
                }}
              >
                <div className="p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors">
                  <Eye size={24} />
                </div>
                <span className="text-[10px] font-medium tracking-wider">NEXT ROOM</span>
              </button>

              <button 
                className="flex flex-col items-center gap-1 text-gray-300 group"
                 onClick={() => setIsInfoOpen(true)}
              >
                <div className="p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors">
                  <Info size={24} />
                </div>
                <span className="text-[10px] font-medium tracking-wider">DETAILS</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Visibility Toggle (Sticky) */}
      <button 
        onClick={() => setShowUI(!showUI)}
        className="absolute top-1/2 right-0 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-black/60 backdrop-blur text-white p-2 rounded-l-lg transition-colors"
        title="Toggle UI"
      >
        {showUI ? <Eye size={16} /> : <Menu size={16} />}
      </button>

      {/* Modals & Overlays */}
      {isLiveOpen && (
        <>
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 animate-fade-in" onClick={() => setIsLiveOpen(false)} />
          <VideoPlayer 
            stream={MOCK_LIVE_STREAM} 
            onClose={() => setIsLiveOpen(false)} 
          />
        </>
      )}

      <InfoModal 
        panorama={currentPanorama}
        isOpen={isInfoOpen}
        onClose={() => setIsInfoOpen(false)}
      />

      <SideMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        panoramas={MOCK_GALLERY.panoramas}
        currentPanoramaId={currentPanoramaId}
        onSelectPanorama={setCurrentPanoramaId}
      />

      <CuratorChat 
        currentPanorama={currentPanorama} 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
      />
    </div>
  );
};

export default App;