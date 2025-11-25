import React from 'react';
import PixelCard from './PixelCard';
import { Terminal, Cpu, Code, Database } from 'lucide-react';

const SKILLS = [
  { name: 'React / TypeScript', level: 95, icon: <Code size={20} /> },
  { name: 'Tailwind CSS', level: 90, icon: <Terminal size={20} /> },
  { name: 'Node.js', level: 85, icon: <Database size={20} /> },
  { name: 'UI / UX Design', level: 80, icon: <Cpu size={20} /> },
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-pixel-bg relative border-t-2 border-dashed border-pixel-muted transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="font-pixel text-2xl sm:text-3xl text-pixel-secondary mb-4">
            <span className="text-pixel-text opacity-50 text-xl mr-2">01.</span>
            CHARACTER_STATS
          </h2>
          <div className="h-1 w-24 bg-pixel-secondary mx-auto mb-4" />
          <p className="font-mono-pixel text-xl text-pixel-muted max-w-2xl mx-auto">
            Equipped with a versatile tech stack to tackle any digital dungeon.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Bio Text */}
          <PixelCard className="h-full flex flex-col justify-center">
             <h3 className="font-pixel text-xl text-pixel-text mb-6 border-b-2 border-pixel-muted pb-4">
               PLAYER_BIO
             </h3>
             <p className="font-mono-pixel text-xl text-pixel-muted mb-6 leading-relaxed">
               I am a creative technologist based in the digital realm. My passion lies in bridging the gap between retro aesthetics and modern performance.
             </p>
             <p className="font-mono-pixel text-xl text-pixel-muted leading-relaxed">
               With over 5 years of experience in the server rooms, I have upgraded my class to Full Stack Senior Engineer. I obsess over micro-interactions and pixel-perfect layouts.
             </p>
             <div className="mt-8 flex gap-4">
                <div className="px-3 py-1 bg-pixel-card-inner border border-pixel-muted font-mono-pixel text-pixel-muted">LOC: Earth</div>
                <div className="px-3 py-1 bg-pixel-card-inner border border-pixel-muted font-mono-pixel text-pixel-muted">CLASS: Mage</div>
             </div>
          </PixelCard>

          {/* Skill Bars */}
          <div className="space-y-6">
            {SKILLS.map((skill) => (
              <PixelCard key={skill.name} className="p-4" hoverEffect>
                <div className="flex justify-between items-end mb-2">
                  <div className="flex items-center gap-3">
                     <span className="text-pixel-primary">{skill.icon}</span>
                     <span className="font-pixel text-xs sm:text-sm text-pixel-text">{skill.name}</span>
                  </div>
                  <span className="font-mono-pixel text-xl text-pixel-secondary">{skill.level}%</span>
                </div>
                {/* Progress Bar Container */}
                <div className="h-4 w-full bg-black border border-gray-700 relative">
                  {/* Progress Fill */}
                  <div 
                    className="h-full bg-pixel-primary relative group"
                    style={{ width: `${skill.level}%` }}
                  >
                    {/* Animated Shine Effect */}
                    <div className="absolute top-0 left-0 w-full h-full bg-white opacity-0 group-hover:opacity-20 animate-pulse transition-opacity" />
                  </div>
                  
                  {/* Grid Lines over bar */}
                  <div className="absolute inset-0 flex">
                     {Array.from({ length: 10 }).map((_, i) => (
                       <div key={i} className="flex-1 border-r border-black/30 h-full" />
                     ))}
                  </div>
                </div>
              </PixelCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;