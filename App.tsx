
import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Contact from './components/Contact';
import { ThemeContext, SoundContext } from './context';

// Sound Assets - Minecraft Inspired Palette
const SOUNDS = {
  // Calm Piano Ambience (C418 style)
  bgm: 'https://assets.mixkit.co/music/preview/mixkit-dreaming-big-31.mp3', 
  // Dry "Wood" Click (UI Click)
  click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.m4a', 
  // Subtle "Inventory" Tick
  hover: 'https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.m4a', 
  // "Portal" / Magic Swoosh
  theme: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.m4a', 
  // "XP Orb" / Level Up
  success: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.m4a',
  // "Chat" / Command Block Typing
  type: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.m4a' 
};

const App: React.FC = () => {
  // Theme State
  const [theme, setTheme] = useState<'day' | 'night'>('night');
  const [isAutoMode, setIsAutoMode] = useState(true);

  // Sound State
  const [soundEnabled, setSoundEnabled] = useState(false);
  const bgmRef = useRef<HTMLAudioElement | null>(null);

  // Initialize Background Music
  useEffect(() => {
    bgmRef.current = new Audio(SOUNDS.bgm);
    bgmRef.current.loop = true;
    bgmRef.current.volume = 0.2; // Keep background music subtle
    
    return () => {
      if (bgmRef.current) {
        bgmRef.current.pause();
        bgmRef.current = null;
      }
    };
  }, []);

  // Handle Sound Toggling
  const toggleSound = () => {
    if (!bgmRef.current) return;

    if (soundEnabled) {
      // Fade out effect
      const fadeOut = setInterval(() => {
        if (bgmRef.current && bgmRef.current.volume > 0.02) {
            bgmRef.current.volume -= 0.02;
        } else if (bgmRef.current) {
            bgmRef.current.pause();
            clearInterval(fadeOut);
        }
      }, 50);
    } else {
      bgmRef.current.volume = 0;
      bgmRef.current.play().catch(e => console.log("Audio play failed:", e));
      // Fade in effect
      const fadeIn = setInterval(() => {
        if (bgmRef.current && bgmRef.current.volume < 0.2) {
            bgmRef.current.volume += 0.02;
        } else {
            clearInterval(fadeIn);
        }
      }, 50);

      // Play a confirmation sound
      const audio = new Audio(SOUNDS.success);
      audio.volume = 0.3;
      audio.play().catch(() => {});
    }
    setSoundEnabled(!soundEnabled);
  };

  // Play Sound Effect Utility with MINECRAFT PITCH SHIFTING
  const playSound = (type: 'click' | 'hover' | 'success' | 'theme' | 'type') => {
    if (!soundEnabled) return;
    
    const src = SOUNDS[type];
    if (src) {
      const audio = new Audio(src);
      
      // Volume Balancing
      switch (type) {
        case 'hover': audio.volume = 0.05; break; // Very subtle
        case 'type': audio.volume = 0.1; break;   // Typing shouldn't be annoying
        case 'theme': audio.volume = 0.4; break;
        default: audio.volume = 0.2;
      }

      // THE MINECRAFT FEEL: Random Pitch (0.8 - 1.2)
      // This makes every click sound slightly unique, less robotic
      const pitch = 0.8 + Math.random() * 0.4;
      
      audio.playbackRate = pitch;
      // Force non-preserving pitch to get the "chipmunk" or "demon" effect
      // @ts-ignore - preservesPitch is widely supported but not in standard TS defs
      if (audio.preservesPitch !== undefined) {
         // @ts-ignore
         audio.preservesPitch = false;
      } else if ((audio as any).mozPreservesPitch !== undefined) {
         (audio as any).mozPreservesPitch = false;
      } else if ((audio as any).webkitPreservesPitch !== undefined) {
         (audio as any).webkitPreservesPitch = false;
      }

      audio.play().catch(() => {});
    }
  };

  // Auto-cycle theme
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    
    if (isAutoMode) {
      interval = setInterval(() => {
        setTheme(prev => {
          const newTheme = prev === 'night' ? 'day' : 'night';
          // Subtle ambient cue for time change
          if (soundEnabled) {
            const cue = new Audio(SOUNDS.theme);
            cue.volume = 0.1;
            cue.playbackRate = 0.5; // Deeper sound for auto-change
            cue.play().catch(() => {});
          }
          return newTheme;
        });
      }, 20000); 
    }

    return () => clearInterval(interval);
  }, [isAutoMode, soundEnabled]);

  // Manual Theme Toggle
  const toggleTheme = () => {
    playSound('theme');
    setTheme(prev => prev === 'night' ? 'day' : 'night');
    setIsAutoMode(false); 
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isAutoMode, setIsAutoMode }}>
      <SoundContext.Provider value={{ soundEnabled, toggleSound, playSound }}>
        <div className={`${theme === 'day' ? 'theme-day' : 'theme-night'} bg-pixel-bg min-h-screen text-pixel-text transition-colors duration-1000 selection:bg-pixel-primary selection:text-black`}>
          <Navbar />
          
          <main className="flex flex-col relative">
            <Hero />
            <About />
            <Work />
            <Contact />
          </main>

          <footer className="bg-black py-8 border-t-4 border-pixel-card">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <p className="font-pixel text-xs text-gray-500">
                © {new Date().getFullYear()} PIXEL_FOLIO. CRAFTED WITH BLOCKS.
              </p>
              <p className="font-mono-pixel text-lg text-gray-600 mt-2">
                Built with React & Tailwind.
              </p>
            </div>
          </footer>
        </div>
      </SoundContext.Provider>
    </ThemeContext.Provider>
  );
};

export default App;
