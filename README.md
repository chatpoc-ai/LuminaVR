# Lumina VR Gallery

**Lumina VR Gallery** is a next-generation virtual event platform that seamlessly blends high-fidelity 360° panoramic tours with real-time video feeds and an intelligent, context-aware AI curator.

This application demonstrates the power of combining WebGL (Three.js) with Generative AI (Google Gemini) to create immersive, educational, and interactive web experiences.

## 🌟 Core Features

### 1. Immersive VR Navigation
*   **360° Panorama Viewer**: Built with `React Three Fiber`, providing smooth, high-performance rendering of equirectangular environments.
*   **Interactive Hotspots**: Spatial triggers embedded in the 3D scene allow users to navigate between rooms, view object details, or launch live streams.
*   **Orbit Controls**: Natural drag-to-look interactions tailored for both desktop and mobile.

### 2. Intelligent AI Curator
*   **Context-Aware Chat**: Powered by the **Google Gemini API**, the "Lumina" AI curator knows exactly which room you are in and can answer specific questions about the visible artwork.
*   **Dynamic Responses**: The AI system instruction allows it to adopt a sophisticated yet accessible persona suitable for art education.

### 3. Hybrid Live Events
*   **Video Overlay**: A picture-in-picture (PiP) or full-screen video player that simulates a live broadcast (e.g., a curator walking through the physical gallery).
*   **Seamless Integration**: Users can watch a live stream while simultaneously exploring the virtual space on their own.

### 4. Location Details (Updated)
*   **Info Modal**: A dedicated information panel accessible via the "DETAILS" button.
*   **Rich Metadata**: Displays the current room's title, full description, and a list of all available points of interest (hotspots) within the scene.

## 🛠 Tech Stack

*   **Frontend**: React 19, TypeScript
*   **3D Engine**: Three.js, @react-three/fiber, @react-three/drei
*   **Styling**: Tailwind CSS
*   **AI Integration**: Google GenAI SDK (`@google/genai`)
*   **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites
*   Node.js (v18+)
*   A Google Gemini API Key

### Installation

1.  **Install dependencies**
    ```bash
    npm install
    ```

2.  **Configure Environment**
    Ensure your build environment injects the `API_KEY` into `process.env`.
    *   *Note: For local development, you may need to configure your bundler (Vite/Webpack) to expose the environment variable.*

3.  **Run the application**
    ```bash
    npm start
    ```

## 🎮 User Guide

### Navigation & Interaction
*   **Look Around**: Click and drag your mouse (or touch and drag on mobile) to rotate the camera.
*   **Move**: Click on **Arrow Hotspots** within the scene to travel to adjacent rooms.
*   **Inspect**: Click on **Info (i) Hotspots** to reveal quick tooltips about specific artifacts.

### The HUD (Heads-Up Display)
*   **Live Event Button**: Toggles the simulated live stream player.
*   **AI GUIDE**: Opens the chat interface to talk to Lumina.
*   **NEXT ROOM**: A shortcut button to cycle through available panoramas.
*   **DETAILS**: Opens the Info Modal to read about the current gallery space.

## 📂 Project Structure

*   `components/VR`: Contains the `Scene`, `Hotspot`, and Three.js logic.
*   `components/AI`: Contains the `CuratorChat` interface.
*   `components/UI`: Shared UI components like `Button`, `InfoModal`.
*   `components/LiveStream`: Video player components.
*   `services`: Gemini API integration logic.
*   `constants.ts`: Mock data for the gallery structure (Rooms, Hotspots, Descriptions).

---

*Lumina VR Gallery - Bridging the physical and digital art worlds.*