import React, { useState } from 'react';
import { Sliders } from 'lucide-react';

const ExposureSimulator = () => {
  const [aperture, setAperture] = useState(50); // f/8 equivalent
  const [shutter, setShutter] = useState(50);   // 1/125 equivalent
  const [iso, setIso] = useState(50);           // ISO 400 equivalent

  // Calculate simulated values
  // Brightness: affected by all three. 
  // Blur (BG): affected by Aperture (low aperture = high blur).
  // Motion Blur: affected by Shutter (low shutter = high blur). 
  // Grain: affected by ISO (high ISO = high grain).

  const brightness = (aperture + shutter + iso) / 1.5; // Simple simulation
  const bgBlur = (100 - aperture) / 10; 
  const grain = iso / 100;

  return (
    <div className="glass-card p-6 rounded-2xl">
      <div className="flex items-center gap-2 mb-6 text-[#FF3B30]">
        <Sliders className="w-5 h-5" />
        <h3 className="font-bold uppercase tracking-wider text-sm">Exposure Lab</h3>
      </div>

      <div className="relative h-64 w-full bg-black rounded-lg overflow-hidden mb-6 border border-white/10">
        <img 
          src="/images/hero-new.jpg" 
          alt="Simulation" 
          className="w-full h-full object-cover transition-all duration-200"
          style={{ 
            filter: `brightness(${brightness}%) blur(0px) contrast(${100 - (grain * 20)}%)`,
          }} 
        />
        {/* Simulated Depth of Field Overlay (simple radial gradient for focus) */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backdropFilter: `blur(${bgBlur}px)`,
            maskImage: 'radial-gradient(circle at center, transparent 30%, black 100%)',
            WebkitMaskImage: 'radial-gradient(circle at center, transparent 30%, black 100%)'
          }}
        />
        {/* Grain Overlay */}
         <div 
          className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-50"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='${0.6 + (grain/10)}' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='${grain}'/%3E%3C/svg%3E")`
          }}
        />
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Aperture (f-stop)</span>
            <span className="font-mono">{aperture > 80 ? 'f/22' : aperture > 50 ? 'f/8' : aperture > 20 ? 'f/2.8' : 'f/1.4'}</span>
          </div>
          <input 
            type="range" min="0" max="100" value={aperture} 
            onChange={(e) => setAperture(parseInt(e.target.value))}
            className="w-full accent-[#FF3B30] h-1 bg-white/20 rounded-lg appearance-none cursor-pointer"
          />
        </div>
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Shutter Speed</span>
            <span className="font-mono">{shutter > 80 ? '1/1000s' : shutter > 50 ? '1/125s' : shutter > 20 ? '1/30s' : '1s'}</span>
          </div>
          <input 
            type="range" min="0" max="100" value={shutter} 
            onChange={(e) => setShutter(parseInt(e.target.value))}
            className="w-full accent-[#FF3B30] h-1 bg-white/20 rounded-lg appearance-none cursor-pointer"
          />
        </div>
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">ISO</span>
            <span className="font-mono">{iso > 80 ? '6400' : iso > 50 ? '800' : iso > 20 ? '400' : '100'}</span>
          </div>
          <input 
            type="range" min="0" max="100" value={iso} 
            onChange={(e) => setIso(parseInt(e.target.value))}
            className="w-full accent-[#FF3B30] h-1 bg-white/20 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

export default ExposureSimulator;
