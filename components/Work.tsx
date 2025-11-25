import React from 'react';
import PixelCard from './PixelCard';
import PixelButton from './PixelButton';
import { CaseStudy } from '../types';
import { ExternalLink, Github } from 'lucide-react';

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 1,
    title: "NEON_DASHBOARD",
    description: "A high-performance analytics dashboard for crypto traders featuring real-time websocket data and retro charts.",
    tags: ["React", "D3.js", "WebSockets"],
    imageUrl: "https://picsum.photos/800/600?random=1",
    link: "#"
  },
  {
    id: 2,
    title: "8-BIT_COMMERCE",
    description: "An experimental e-commerce platform styled like an RPG inventory system with drag-and-drop cart functionality.",
    tags: ["Next.js", "Tailwind", "Stripe"],
    imageUrl: "https://picsum.photos/800/600?random=2",
    link: "#"
  },
  {
    id: 3,
    title: "SYNTH_AUDIO",
    description: "Browser-based synthesizer and sequencer allowing users to create and share chiptune loops.",
    tags: ["WebAudio API", "Canvas", "Firebase"],
    imageUrl: "https://picsum.photos/800/600?random=3",
    link: "#"
  }
];

const Work: React.FC = () => {
  return (
    <section id="work" className="py-24 bg-pixel-bg border-t-2 border-dashed border-pixel-muted transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-16 flex flex-col items-center">
           <h2 className="font-pixel text-2xl sm:text-3xl text-pixel-primary mb-4 text-center">
            <span className="text-pixel-text opacity-50 text-xl mr-2">02.</span>
            QUEST_LOG
          </h2>
          <p className="font-mono-pixel text-xl text-pixel-muted">Selected Missions & Case Studies</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CASE_STUDIES.map((study) => (
            <PixelCard key={study.id} className="p-0 flex flex-col h-full group" hoverEffect>
              {/* Image Container */}
              <div className="w-full aspect-video border-b-2 border-black relative overflow-hidden bg-black">
                <img 
                  src={study.imageUrl} 
                  alt={study.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pixel-card to-transparent opacity-50" />
                
                {/* Floating Badge */}
                <div className="absolute top-2 right-2 bg-black/80 backdrop-blur border border-white/20 px-2 py-1">
                  <span className="font-pixel text-[10px] text-white">LVL.{study.id}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-pixel text-lg text-pixel-text mb-3 group-hover:text-pixel-secondary transition-colors">
                  {study.title}
                </h3>
                <p className="font-mono-pixel text-lg text-pixel-muted mb-6 flex-grow line-clamp-3">
                  {study.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {study.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-pixel-card-inner text-pixel-accent text-xs font-pixel border border-transparent hover:border-pixel-accent transition-colors cursor-default">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-auto">
                  <PixelButton variant="primary" className="flex-1 flex justify-center items-center gap-2 text-[10px] sm:text-xs">
                    DEMO <ExternalLink size={14} />
                  </PixelButton>
                  <PixelButton variant="outline" className="flex-1 flex justify-center items-center gap-2 text-[10px] sm:text-xs">
                    CODE <Github size={14} />
                  </PixelButton>
                </div>
              </div>
            </PixelCard>
          ))}
        </div>

        <div className="mt-16 text-center">
            <PixelButton variant="secondary" className="px-12">
                LOAD_MORE_PROJECTS...
            </PixelButton>
        </div>

      </div>
    </section>
  );
};

export default Work;