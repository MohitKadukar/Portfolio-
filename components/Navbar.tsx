
import React, { useState, useContext } from 'react';
import { NavItem } from '../types';
import PixelButton from './PixelButton';
import { Menu, X, Sun, Moon, Volume2, VolumeX } from 'lucide-react';
import { ThemeContext, SoundContext } from '../context';

const NAV_ITEMS: NavItem[] = [
  { label: 'ABOUT', href: '#about' },
  { label: 'WORK', href: '#work' },
  { label: 'CONTACT', href: '#contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { soundEnabled, toggleSound, playSound } = useContext(SoundContext);

  const toggleMenu = () => {
    playSound('click');
    setIsOpen(!isOpen);
  };

  const handleNavClick = () => {
    playSound('click');
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <div className="bg-pixel-bg/60 backdrop-blur-md border border-pixel-border shadow-lg rounded-xl pointer-events-auto transition-all duration-500 max-w-7xl w-[95%] sm:w-[90%] md:w-auto px-6 py-3 mc-ui-bevel">
        <div className="flex justify-between items-center gap-8">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer group" onClick={() => playSound('success')}>
            <div className="w-10 h-10 bg-pixel-primary shadow-inner rounded-sm overflow-hidden border-2 border-black/20 group-hover:scale-110 transition-transform">
               <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=Alex&backgroundColor=${theme === 'day' ? 'b6e3f4' : 'c0aede'}`} alt="avatar" />
            </div>
            <span className="font-pixel text-sm sm:text-base text-pixel-text tracking-tight hidden sm:block">
              DEV<span className="text-pixel-secondary">.LOG</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onMouseEnter={() => playSound('hover')}
                onClick={() => playSound('click')}
                className="w-24 h-10 flex items-center justify-center font-pixel text-[10px] text-pixel-muted hover:text-pixel-text hover:bg-white/10 border border-transparent hover:border-white/20 rounded transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>
            
          <div className="hidden md:flex items-center gap-4">
            {/* Sound Toggle */}
            <button 
              onClick={toggleSound}
              onMouseEnter={() => playSound('hover')}
              className={`p-2 rounded transition-colors border border-white/5 ${soundEnabled ? 'bg-pixel-primary/20 text-pixel-primary' : 'bg-black/20 text-pixel-muted'}`}
              title={soundEnabled ? "Mute Audio" : "Enable Audio"}
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              onMouseEnter={() => playSound('hover')}
              className="p-2 bg-black/20 rounded hover:bg-pixel-primary/20 transition-colors border border-white/5"
              title="Toggle Time"
            >
              {theme === 'night' ? <Moon size={18} className="text-yellow-200 drop-shadow-[0_0_5px_rgba(253,224,71,0.5)]" /> : <Sun size={18} className="text-orange-400 drop-shadow-[0_0_5px_rgba(251,146,60,0.5)]" />}
            </button>

            <PixelButton onClick={() => { playSound('click'); document.getElementById('work')?.scrollIntoView(); }}>
              QUESTS
            </PixelButton>
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-4">
            <button 
                onClick={toggleSound}
                className={`p-2 rounded border border-white/5 ${soundEnabled ? 'text-pixel-primary' : 'text-pixel-muted'}`}
              >
               {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

             <button 
                onClick={toggleTheme}
                className="p-2 bg-black/20 rounded border border-white/5"
              >
                {theme === 'night' ? <Moon size={16} className="text-yellow-200" /> : <Sun size={16} className="text-orange-400" />}
            </button>

            <button
              onClick={toggleMenu}
              className="p-2 rounded bg-pixel-primary/10 text-pixel-text"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="md:hidden mt-4 border-t border-white/10 pt-4">
            <div className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={handleNavClick}
                  className="block px-4 py-3 font-pixel text-xs text-pixel-text hover:bg-white/10 rounded border border-transparent hover:border-white/10 transition-colors text-center"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
