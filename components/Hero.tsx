
import React, { useContext, useEffect, useState, useRef } from 'react';
import PixelButton from './PixelButton';
import PixelCard from './PixelCard';
import { ThemeContext, SoundContext } from '../context';

const Hero: React.FC = () => {
  const { theme, isAutoMode } = useContext(ThemeContext);
  const { playSound } = useContext(SoundContext);
  const [text, setText] = useState('');
  const fullText = "BUILDING DIGITAL WORLDS_";
  
  // Use a ref to track if we should play sound to avoid dependency loop effects
  const indexRef = useRef(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      const currentIndex = indexRef.current;
      
      if (currentIndex < fullText.length) {
         setText(fullText.slice(0, currentIndex + 1));
         // Play typing sound every character or every other character
         if (Math.random() > 0.3) { // Randomize rhythm slightly
             playSound('type');
         }
         indexRef.current++;
      } else {
         // Reset loop
         indexRef.current = 0;
         setText('');
      }
    }, 150);
    return () => clearInterval(timer);
  }, [playSound]);

  // Generate particles based on theme
  const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    duration: `${5 + Math.random() * 5}s`
  }));

  return (
    <section className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden transition-all duration-1000"
             style={{
               background: `linear-gradient(to bottom, var(--sky-gradient-start), var(--sky-gradient-end))`
             }}>
      
      {/* --- REALISTIC SHADER SKY --- */}
      
      {/* Sun / Moon Container */}
      <div className={`absolute top-0 w-full h-full pointer-events-none transition-transform duration-[20000ms] linear ${isAutoMode ? '' : 'transition-transform duration-1000'}`}
           style={{
             transform: theme === 'day' ? 'rotate(0deg)' : 'rotate(180deg)',
             transformOrigin: '50% 150%' 
           }}>
           
           {/* Realistic Sun with Bloom */}
           <div className="absolute top-[15%] left-1/2 -translate-x-1/2">
             <div className="w-32 h-32 bg-[#fff7ed] shadow-[0_0_60px_#fbbf24] animate-pulse rounded-full opacity-20 blur-xl absolute inset-0"></div>
             <div className="w-24 h-24 bg-[#fbbf24] border-0 shadow-[0_0_20px_#f59e0b] relative z-10 animate-float"
                  style={{ borderRadius: '4px' }}> {/* Minecraft Sun is square-ish */}
             </div>
           </div>

           {/* Realistic Moon with Glow */}
           <div className="absolute bottom-[-15%] left-1/2 -translate-x-1/2 rotate-180">
              <div className="w-28 h-28 bg-white/10 shadow-[0_0_50px_#818cf8] rounded-full opacity-30 blur-xl absolute -inset-4"></div>
              <div className="w-20 h-20 bg-[#f1f5f9] shadow-[0_0_15px_rgba(255,255,255,0.5)] relative z-10 animate-float"
                   style={{ borderRadius: '4px' }}>
                  <div className="absolute top-4 left-6 w-4 h-2 bg-slate-300/50"></div>
                  <div className="absolute bottom-6 right-4 w-3 h-3 bg-slate-300/50"></div>
              </div>
           </div>
      </div>

      {/* Dynamic Particles (Petals for Day, Fireflies for Night) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className={`absolute rounded-full transition-colors duration-1000 ${
              theme === 'day' 
                ? 'w-3 h-3 bg-pink-300/80 shadow-[0_0_5px_pink] rounded-sm' // Petal
                : 'w-1 h-1 bg-yellow-300 shadow-[0_0_8px_yellow] rounded-full' // Firefly
            }`}
            style={{
              left: p.left,
              top: theme === 'day' ? '-10px' : 'auto',
              bottom: theme === 'day' ? 'auto' : '-10px',
              animation: `${theme === 'day' ? 'fall' : 'rise'} ${p.duration} linear infinite`,
              animationDelay: p.delay
            }}
          />
        ))}
      </div>

      {/* Cloud Layers (Parallax-ish) */}
      <div className={`absolute inset-0 transition-opacity duration-1000 pointer-events-none ${theme === 'day' ? 'opacity-80' : 'opacity-10'}`}>
          <div className="absolute top-24 left-10 w-48 h-16 bg-white/40 blur-md rounded-full animate-float"></div>
          <div className="absolute top-10 right-20 w-64 h-20 bg-white/30 blur-lg rounded-full animate-float delay-700"></div>
      </div>

      {/* --- VOXEL SCENE CONTENT --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-8 order-2 lg:order-1 relative z-20">
            
            <div className="inline-block bg-pixel-card border border-white/20 backdrop-blur-md px-4 py-1 rounded-sm shadow-voxel">
              <span className="font-mono-pixel text-xl font-bold text-pixel-primary animate-pulse">
                XP LEVEL: SENIOR DEV
              </span>
            </div>
            
            <h1 className="font-pixel text-4xl sm:text-5xl md:text-6xl leading-tight text-pixel-text drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
              CREATIVE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pixel-primary to-pixel-accent animate-gradient">
                ENGINEER
              </span>
            </h1>

            <div className="h-16 flex items-center">
              <div className="w-2 h-8 bg-pixel-secondary mr-4 animate-pulse"></div>
              <p className="font-mono-pixel text-2xl sm:text-3xl text-pixel-text/90">
                {text}<span className="animate-pulse">_</span>
              </p>
            </div>

            <p className="font-mono-pixel text-xl text-pixel-muted max-w-lg leading-relaxed bg-black/20 backdrop-blur-sm p-4 rounded border-l-4 border-pixel-secondary">
              Crafting immersive web experiences with realistic physics, pixel-perfect design, and a touch of magic.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <PixelButton onClick={() => document.getElementById('work')?.scrollIntoView()}>
                START_ADVENTURE
              </PixelButton>
              <PixelButton variant="outline" onClick={() => document.getElementById('contact')?.scrollIntoView()}>
                OPEN_INVENTORY
              </PixelButton>
            </div>
          </div>

          {/* 3D Voxel Decoration Area */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative h-[400px]">
             
             {/* THE VOXEL SAKURA TREE */}
             <div className="absolute right-10 bottom-0 z-10 w-64 h-80 transition-transform duration-500 hover:scale-105">
                 
                 {/* Trunk */}
                 <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-40 bg-[#5d4037] shadow-voxel"></div>
                 <div className="absolute bottom-10 left-1/2 -translate-x-[150%] w-6 h-20 bg-[#5d4037] shadow-voxel rotate-[-15deg]"></div>
                 
                 {/* Leaves (Pink Voxel Clouds) */}
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-32 animate-sway origin-bottom">
                     {/* Layer 1 */}
                     <div className="absolute top-0 left-10 w-24 h-24 bg-[#f9a8d4] shadow-voxel opacity-90"></div>
                     {/* Layer 2 */}
                     <div className="absolute top-10 left-0 w-20 h-20 bg-[#fbcfe8] shadow-voxel opacity-95"></div>
                     {/* Layer 3 */}
                     <div className="absolute top-5 right-0 w-24 h-24 bg-[#f472b6] shadow-voxel opacity-90"></div>
                     {/* Layer 4 - Top */}
                     <div className="absolute -top-10 left-12 w-20 h-20 bg-[#fce7f3] shadow-voxel"></div>
                     
                     {/* Hanging Lantern */}
                     <div className="absolute bottom-0 right-10 animate-float" style={{ animationDuration: '3s' }}>
                        <div className="w-1 h-12 bg-black/50 mx-auto"></div>
                        <div className={`w-8 h-10 bg-yellow-400/20 border-2 border-yellow-400 flex items-center justify-center transition-all duration-1000 ${theme === 'night' ? 'shadow-[0_0_20px_#facc15] bg-yellow-400/60' : ''}`}>
                            <div className="w-2 h-4 bg-yellow-200 animate-pulse"></div>
                        </div>
                     </div>

                     {/* Second Lantern */}
                      <div className="absolute bottom-5 left-4 animate-float" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                        <div className="w-1 h-8 bg-black/50 mx-auto"></div>
                        <div className={`w-6 h-8 bg-yellow-400/20 border-2 border-yellow-400 flex items-center justify-center transition-all duration-1000 ${theme === 'night' ? 'shadow-[0_0_15px_#facc15] bg-yellow-400/60' : ''}`}>
                            <div className="w-2 h-3 bg-yellow-200 animate-pulse"></div>
                        </div>
                     </div>
                 </div>
             </div>

            {/* Profile Card Floating Near Tree */}
            <PixelCard className="absolute bottom-10 left-0 lg:-left-20 p-2 bg-white/10 rotate-[-5deg] hover:rotate-0 transition-transform duration-300 w-64 backdrop-blur-xl border-white/30 z-20">
              <div className="relative aspect-square w-full bg-black/50 overflow-hidden shadow-inner">
                <img 
                  src="https://picsum.photos/600/600?grayscale" 
                  alt="Profile" 
                  className="w-full h-full object-cover mix-blend-overlay hover:mix-blend-normal transition-all duration-500"
                />
                
                {/* Minecraft Item Frame Effect */}
                <div className="absolute inset-0 border-[6px] border-[#5d4037] opacity-80 pointer-events-none"></div>

                {/* Overlay UI Elements */}
                <div className="absolute bottom-2 left-2 right-2 bg-black/60 p-2 backdrop-blur-sm border border-white/10">
                   <div className="flex justify-between items-center text-[10px]">
                      <span className="font-mono-pixel text-white">SKIN: ALEX.PNG</span>
                      <span className="font-pixel text-green-400 animate-pulse">ONLINE</span>
                   </div>
                </div>
              </div>
            </PixelCard>
          </div>

        </div>
      </div>
      
      {/* 3D Terrain Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-16 flex items-end overflow-hidden z-10">
         {/* Grass Blocks Top Layer */}
         <div className="w-full h-8 bg-gradient-to-b from-[#4ade80] to-[#22c55e] relative shadow-lg">
            {/* Random Grass Blades */}
            {Array.from({ length: 100 }).map((_, i) => (
               <div 
                key={i} 
                className="absolute bottom-full w-1 bg-[#4ade80] opacity-80" 
                style={{ 
                    left: `${Math.random() * 100}%`, 
                    height: `${Math.random() * 8 + 4}px`,
                    transform: `rotate(${Math.random() * 20 - 10}deg)`
                }} 
               />
            ))}
         </div>
      </div>
      {/* Dirt Block Layer */}
      <div className="absolute bottom-0 w-full h-8 bg-[#78350f] opacity-90 translate-y-full"></div>

    </section>
  );
};

export default Hero;
