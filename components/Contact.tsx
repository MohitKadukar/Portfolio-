import React, { useState } from 'react';
import PixelCard from './PixelCard';
import PixelButton from './PixelButton';
import { Send, Mail, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Message sent by ${formData.name}! (Simulation)`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-pixel-bg border-t-2 border-dashed border-pixel-muted mb-20 transition-colors duration-500">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="font-pixel text-2xl sm:text-3xl text-pixel-alert mb-4">
            <span className="text-pixel-text opacity-50 text-xl mr-2">03.</span>
            START_GAME
          </h2>
          <p className="font-mono-pixel text-xl text-pixel-muted">
            Ready to collaborate? Send a transmission.
          </p>
        </div>

        <PixelCard className="relative overflow-hidden">
          {/* Decor element */}
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <Mail size={120} className="text-pixel-text" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            {/* Contact Info */}
            <div className="md:col-span-1 space-y-8 border-b md:border-b-0 md:border-r border-pixel-muted pb-8 md:pb-0 md:pr-8">
              <div>
                <h3 className="font-pixel text-sm text-pixel-text mb-2">STATUS</h3>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="font-mono-pixel text-lg text-green-500">Available for Hire</span>
                </div>
              </div>
              
              <div>
                <h3 className="font-pixel text-sm text-pixel-text mb-2">BASE_COMMS</h3>
                <a href="mailto:hello@pixel.dev" className="flex items-center gap-2 font-mono-pixel text-lg text-pixel-muted hover:text-pixel-primary transition-colors">
                  <Mail size={16} /> hello@pixel.dev
                </a>
              </div>

              <div>
                <h3 className="font-pixel text-sm text-pixel-text mb-2">COORDINATES</h3>
                <div className="flex items-center gap-2 font-mono-pixel text-lg text-pixel-muted">
                   <MapPin size={16} /> Remote / Worldwide
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-pixel text-xs text-pixel-text mb-2">PLAYER_NAME</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-pixel-card-inner border-2 border-pixel-muted p-3 font-mono-pixel text-pixel-text focus:border-pixel-primary focus:outline-none focus:shadow-[4px_4px_0_0_var(--pixel-primary)] transition-all placeholder-gray-500"
                    placeholder="Enter your name..."
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-pixel text-xs text-pixel-text mb-2">EMAIL_ADDRESS</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-pixel-card-inner border-2 border-pixel-muted p-3 font-mono-pixel text-pixel-text focus:border-pixel-primary focus:outline-none focus:shadow-[4px_4px_0_0_var(--pixel-primary)] transition-all placeholder-gray-500"
                    placeholder="Enter your email..."
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block font-pixel text-xs text-pixel-text mb-2">TRANSMISSION</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full bg-pixel-card-inner border-2 border-pixel-muted p-3 font-mono-pixel text-pixel-text focus:border-pixel-primary focus:outline-none focus:shadow-[4px_4px_0_0_var(--pixel-primary)] transition-all placeholder-gray-500"
                    placeholder="Type your message here..."
                    required
                  />
                </div>
                <PixelButton type="submit" variant="primary" className="w-full flex justify-center items-center gap-2">
                   SEND_MESSAGE <Send size={16} />
                </PixelButton>
              </form>
            </div>
          </div>
        </PixelCard>

      </div>
    </section>
  );
};

export default Contact;