import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Bot, User as UserIcon, Loader2, Minimize2, Maximize2 } from 'lucide-react';
import { generateCuratorResponse } from '../../services/geminiService';
import { ChatMessage, Panorama } from '../../types';
import Button from '../UI/Button';

interface CuratorChatProps {
  currentPanorama: Panorama;
  isOpen: boolean;
  onClose: () => void;
}

const CuratorChat: React.FC<CuratorChatProps> = ({ currentPanorama, isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: `Welcome to ${currentPanorama.title}. I am Lumina, your AI curator. Feel free to ask me anything about this space or the artworks here.`,
      timestamp: Date.now(),
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, minimized]);

  // Reset chat when room changes (optional, but good for context)
  useEffect(() => {
    setMessages([{
        id: `welcome-${currentPanorama.id}`,
        role: 'model',
        text: `We have moved to ${currentPanorama.title}. What would you like to know about this area?`,
        timestamp: Date.now(),
    }]);
  }, [currentPanorama.id]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const responseText = await generateCuratorResponse(userMsg.text, currentPanorama.description);

    const modelMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, modelMsg]);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed bottom-4 right-4 z-50 transition-all duration-300 ease-in-out ${minimized ? 'w-72 h-14' : 'w-80 md:w-96 h-[500px]'}`}>
      <div className="flex flex-col h-full bg-gray-900/95 backdrop-blur-md border border-gray-700 rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-3 bg-indigo-900/50 border-b border-indigo-500/30">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-indigo-500 rounded-full">
              <Bot size={16} className="text-white" />
            </div>
            <span className="font-semibold text-white text-sm">Lumina AI Curator</span>
          </div>
          <div className="flex items-center gap-1">
             <button 
              onClick={() => setMinimized(!minimized)}
              className="p-1 hover:bg-white/10 rounded text-gray-300"
            >
              {minimized ? <Maximize2 size={14}/> : <Minimize2 size={14} />}
            </button>
            <button 
              onClick={onClose}
              className="p-1 hover:bg-white/10 rounded text-gray-300"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Chat Body */}
        {!minimized && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-gray-700' : 'bg-indigo-600'}`}>
                    {msg.role === 'user' ? <UserIcon size={14} /> : <Bot size={14} />}
                  </div>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-gray-700 text-white rounded-tr-none' : 'bg-indigo-900/40 border border-indigo-500/20 text-gray-100 rounded-tl-none'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-3">
                   <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center">
                    <Bot size={14} />
                  </div>
                  <div className="bg-indigo-900/40 border border-indigo-500/20 p-3 rounded-2xl rounded-tl-none">
                    <Loader2 size={16} className="animate-spin text-indigo-400" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 bg-gray-900 border-t border-gray-800">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about the art..."
                  className="w-full bg-gray-800 border border-gray-700 text-white text-sm rounded-full py-2.5 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  disabled={loading}
                />
                <button
                  onClick={handleSend}
                  disabled={loading || !input.trim()}
                  className="absolute right-1 top-1 p-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CuratorChat;
