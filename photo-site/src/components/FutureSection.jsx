import React from 'react';
import { Cpu, Smartphone, Globe, Leaf } from 'lucide-react';

const FutureSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#FF3B30]/10 to-transparent pointer-events-none" />
      
      <div className="container relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#FF3B30] font-bold tracking-wider uppercase text-sm mb-2 block">Next Gen</span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">The Future of Photography</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Photography is evolving. We prepare you not just for today's cameras, but for tomorrow's technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Card 1: AI */}
          <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Cpu className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Computational Photography & AI</h3>
            <p className="text-gray-400 mb-6">
              Learn how AI denoising, upscaling, and generative fill are changing the editing workflow. 
              Master the balance between purist photography and digital art.
            </p>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-blue-500/50" />
            </div>
          </div>

          {/* Card 2: Mobile */}
          <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Smartphone className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">The Mobile Revolution</h3>
            <p className="text-gray-400 mb-6">
              The best camera is the one you have with you. Deep dive into RAW mobile shooting, 
              computational bokeh, and mobile-first editing workflows like Lightroom Mobile.
            </p>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-purple-500/50" />
            </div>
          </div>

          {/* Card 3: Immersive */}
          <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Globe className="w-6 h-6 text-green-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Immersive Media (VR/AR)</h3>
            <p className="text-gray-400 mb-6">
              Step beyond the frame. Introduction to 360° photography, photogrammetry for 3D assets, 
              and creating content for Virtual Reality headsets.
            </p>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full w-1/3 bg-green-500/50" />
            </div>
          </div>

          {/* Card 4: Ethics */}
          <div className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Leaf className="w-6 h-6 text-yellow-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Sustainability & Ethics</h3>
            <p className="text-gray-400 mb-6">
              Leave no trace. Ethical guidelines for nature photography, obtaining consent in street photography, 
              and reducing your carbon footprint as a traveling creative.
            </p>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full w-1/2 bg-yellow-500/50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FutureSection;
