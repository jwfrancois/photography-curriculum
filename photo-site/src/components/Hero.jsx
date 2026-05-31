import React, { useEffect, useState } from 'react';
import { ArrowRight, PlayCircle, Camera } from 'lucide-react';

const Hero = ({ onStart }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <img
          src="/images/hero-new.jpg"
          alt="Photographer at golden hour"
          className="h-full w-full object-cover scale-110"
        />
        {/* Grain Overlay */}
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container text-center">
        <div className="inline-flex items-center rounded-full border border-primary/50 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-md mb-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
          Master Class 2025
        </div>
        
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter mb-6 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
          CAPTURE THE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF3B30] to-[#FF9500] text-glow">
            IMPOSSIBLE
          </span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-300 mb-10 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
          Join the ultimate photography journey. From technical mastery to artistic vision, 
          learn directly from industry professionals in a cinematic experience.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
          <button 
            onClick={onStart}
            className="group relative px-8 py-4 rounded-full bg-[#FF3B30] text-white font-bold overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,59,48,0.5)]"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative flex items-center gap-2">
              Start Learning <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          
          <button 
            onClick={onStart}
            className="group px-8 py-4 rounded-full glass-card text-white font-bold transition-all hover:bg-white/10"
          >
            <span className="flex items-center gap-2">
              View Curriculum <PlayCircle className="w-5 h-5 group-hover:text-[#FF3B30] transition-colors" />
            </span>
          </button>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-10 right-10 hidden lg:block animate-float">
        <div className="glass-card p-4 rounded-2xl flex items-center gap-4">
          <div className="bg-[#FF3B30]/20 p-3 rounded-full">
            <Camera className="w-6 h-6 text-[#FF3B30]" />
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider">Current Lesson</p>
            <p className="font-bold">The Exposure Triangle</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
