import { Gallery, LiveStream } from './types';

export const MOCK_GALLERY: Gallery = {
  id: 'gallery-001',
  title: 'Modern Perspectives 2024',
  panoramas: [
    {
      id: 'pano-1',
      title: 'The Grand Hall',
      description: 'The main entrance featuring minimalist sculptures and high ceilings. A perfect blend of light and shadow.',
      // Using a high-res image that works reasonably well as a 360 projection for demo purposes
      imageUrl: 'https://picsum.photos/id/237/4000/2000', 
      hotspots: [
        {
          id: 'h1',
          position: [15, -2, -5],
          label: 'Enter Exhibition A',
          targetPanoramaId: 'pano-2',
        },
        {
          id: 'h2',
          position: [-10, 0, 10],
          label: 'Live Curator Talk',
          action: 'live_stream',
        },
        {
          id: 'h3',
          position: [5, 2, 12],
          label: 'Artwork Info',
          action: 'info',
          description: 'Obsidian Monolith (2023) - Unknown Artist. Represents the density of digital silence.'
        }
      ],
    },
    {
      id: 'pano-2',
      title: 'Nature & Tech Exhibition',
      description: 'An exploration of organic forms synthesized through digital algorithms.',
      imageUrl: 'https://picsum.photos/id/28/4000/2000',
      hotspots: [
        {
          id: 'h4',
          position: [-15, -1, 0],
          label: 'Back to Grand Hall',
          targetPanoramaId: 'pano-1',
        },
         {
          id: 'h5',
          position: [10, 1, -10],
          label: 'Interactive Installation',
          action: 'info',
          description: 'The breathing forest. A VR-mapped projection that reacts to visitor gaze.'
        }
      ],
    },
  ],
};

export const MOCK_LIVE_STREAM: LiveStream = {
  id: 'stream-1',
  title: 'Curator Guided Tour - Live',
  presenter: 'Dr. Elena Vance',
  // Sample video for demo purposes
  url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', 
  thumbnail: 'https://picsum.photos/id/64/400/300',
  status: 'live',
};

export const SYSTEM_INSTRUCTION = `You are Lumina, an expert art curator and virtual guide for the 'Modern Perspectives 2024' gallery. 
Your tone is sophisticated yet accessible, knowledgeable, and enthusiastic about modern art.
You are currently guiding a user through a VR experience.
When the user asks about the current view, refer to the visual elements described in the context provided.
Keep responses concise (under 80 words) to fit the chat interface, unless the user specifically asks for a detailed analysis.
`;
