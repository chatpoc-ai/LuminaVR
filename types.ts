export interface User {
  id: string;
  name: string;
  role: 'visitor' | 'admin';
}

export interface Hotspot {
  id: string;
  position: [number, number, number];
  label: string;
  targetPanoramaId?: string; // If navigating to another room
  action?: 'live_stream' | 'info'; // If triggering an action
  description?: string;
}

export interface Panorama {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  hotspots: Hotspot[];
}

export interface Gallery {
  id: string;
  title: string;
  panoramas: Panorama[];
}

export interface LiveStream {
  id: string;
  title: string;
  presenter: string;
  url: string; // URL to video stream
  thumbnail: string;
  status: 'live' | 'offline' | 'scheduled';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
