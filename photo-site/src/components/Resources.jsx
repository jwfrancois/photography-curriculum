import React, { useState } from 'react';
import { Camera, Monitor, Users, FileText, ExternalLink, Download } from 'lucide-react';

const GearSection = ({ level, items, lenses }) => (
  <div className="glass-card p-6 rounded-xl animate-fadeIn">
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-xl font-bold text-white">{level}</h3>
      <span className="text-xs px-2 py-1 rounded bg-white/10 text-gray-400">Recommended</span>
    </div>
    <div className="space-y-4">
      <div>
        <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider">Bodies</p>
        <div className="flex flex-wrap gap-2">
          {items.map((item, i) => (
            <span key={i} className="px-3 py-1 bg-[#FF3B30]/10 border border-[#FF3B30]/20 rounded-full text-sm text-[#FF3B30]">
              {item}
            </span>
          ))}
        </div>
      </div>
      {lenses && (
        <div>
          <p className="text-sm text-gray-400 mb-2 uppercase tracking-wider">Essential Lenses</p>
          <div className="flex flex-wrap gap-2">
            {lenses.map((lens, i) => (
              <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300">
                {lens}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);

const LinkCard = ({ title, links, icon: Icon }) => (
  <div className="glass-card p-6 rounded-xl h-full">
    <div className="flex items-center gap-3 mb-6">
      <div className="p-3 rounded-lg bg-white/5">
        <Icon className="w-6 h-6 text-[#FF3B30]" />
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
    </div>
    <ul className="space-y-3">
      {links.map((link, i) => (
        <li key={i}>
          <a 
            href={link.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-between group p-3 rounded-lg hover:bg-white/5 transition-colors"
          >
            <span className="font-medium group-hover:text-[#FF3B30] transition-colors">{link.name}</span>
            <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const Resources = () => {
  const [activeTab, setActiveTab] = useState('gear');

  return (
    <div className="container py-12">
      <h1 className="text-5xl font-black mb-8 animate-fadeInUp">Resources</h1>
      
      {/* Tabs */}
      <div className="flex gap-4 mb-12 overflow-x-auto pb-4">
        {[
          { id: 'gear', label: 'Gear Guide', icon: Camera },
          { id: 'learning', label: 'Learning & Software', icon: Monitor },
          { id: 'community', label: 'Communities', icon: Users },
          { id: 'cheatsheets', label: 'Cheat Sheets', icon: FileText },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all whitespace-nowrap ${
              activeTab === tab.id 
                ? 'bg-[#FF3B30] text-white shadow-[0_0_20px_rgba(255,59,48,0.4)]' 
                : 'glass-card text-gray-400 hover:text-white hover:bg-white/10'
            }`}
          >
            <tab.icon className="w-5 h-5" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="min-h-[500px]">
        {activeTab === 'gear' && (
          <div className="grid md:grid-cols-2 gap-6 animate-fadeIn">
             {/* Background Image for Context */}
             <div className="md:col-span-2 mb-8 relative h-64 rounded-2xl overflow-hidden group">
                <img src="/images/equipment-bg.jpg" alt="Camera Gear" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent flex items-center p-8">
                  <h2 className="text-3xl font-bold max-w-md">Find the right tool for your vision.</h2>
                </div>
             </div>

            <GearSection 
              level="Beginner" 
              items={["Canon EOS Rebel T8i", "Nikon D3500", "Sony a6400"]} 
              lenses={["18-55mm Kit Lens", "50mm f/1.8"]}
            />
            <GearSection 
              level="Intermediate" 
              items={["Canon EOS R10", "Nikon Z50", "Sony a6700"]} 
              lenses={["24-70mm f/4", "35mm f/1.8", "85mm f/1.8"]}
            />
            <GearSection 
              level="Advanced" 
              items={["Canon EOS R6 II", "Nikon Z6 III", "Sony a7 IV"]} 
              lenses={["24-70mm f/2.8", "70-200mm f/2.8", "16-35mm f/2.8"]}
            />
            <GearSection 
              level="Professional" 
              items={["Canon EOS R5", "Nikon Z8", "Sony a1"]} 
              lenses={["Any L-series/G-Master prime"]}
            />
          </div>
        )}

        {activeTab === 'learning' && (
          <div className="grid md:grid-cols-2 gap-8 animate-fadeIn">
            <LinkCard 
              title="YouTube Channels" 
              icon={Monitor}
              links={[
                { name: "Peter McKinnon", url: "https://www.youtube.com/@PeterMcKinnon" },
                { name: "Mango Street", url: "https://www.youtube.com/@MangoStreet" },
                { name: "Tony & Chelsea Northrup", url: "https://www.youtube.com/@TonyAndChelsea" },
                { name: "James Popsys", url: "https://www.youtube.com/@JamesPopsys" }
              ]} 
            />
            <LinkCard 
              title="Websites & Blogs" 
              icon={Globe} // Using Globe from Monitor import if available or separate
              links={[
                { name: "Digital Photography School", url: "https://digital-photography-school.com/" },
                { name: "PetaPixel", url: "https://petapixel.com/" },
                { name: "Fstoppers", url: "https://fstoppers.com/" },
                { name: "DPReview", url: "https://www.dpreview.com/" }
              ]} 
            />
            <div className="md:col-span-2 glass-card p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Download className="text-[#FF3B30]" /> Recommended Software
              </h3>
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "DaVinci Resolve", type: "Video (Free)", url: "https://www.blackmagicdesign.com/products/davinciresolve" },
                  { name: "RawTherapee", type: "Photo (Free)", url: "https://www.rawtherapee.com/" },
                  { name: "GIMP", type: "Editor (Free)", url: "https://www.gimp.org/" },
                  { name: "Darktable", type: "RAW (Free)", url: "https://www.darktable.org/" }
                ].map((soft, i) => (
                  <a key={i} href={soft.url} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[#FF3B30]/30 transition-all">
                    <div className="font-bold text-lg mb-1">{soft.name}</div>
                    <div className="text-xs text-gray-400">{soft.type}</div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'community' && (
          <div className="grid md:grid-cols-3 gap-6 animate-fadeIn">
             <LinkCard 
              title="Reddit" 
              icon={Users}
              links={[
                { name: "r/photography", url: "https://reddit.com/r/photography" },
                { name: "r/photocritique", url: "https://reddit.com/r/photocritique" },
                { name: "r/postprocessing", url: "https://reddit.com/r/postprocessing" }
              ]} 
            />
             <LinkCard 
              title="Portfolios" 
              icon={Users}
              links={[
                { name: "500px", url: "https://500px.com/" },
                { name: "Flickr Groups", url: "https://flickr.com/groups" },
                { name: "Behance", url: "https://www.behance.net/" }
              ]} 
            />
            <LinkCard 
              title="Competitions" 
              icon={Users}
              links={[
                { name: "ViewBug", url: "https://www.viewbug.com/" },
                { name: "GuruShots", url: "https://gurushots.com/" },
                { name: "LensCulture", url: "https://www.lensculture.com/" }
              ]} 
            />
          </div>
        )}

        {activeTab === 'cheatsheets' && (
          <div className="grid gap-6 animate-fadeIn">
            <div className="glass-card p-8 rounded-xl border-l-4 border-[#FF3B30]">
              <h3 className="text-2xl font-bold mb-4">The Exposure Triangle</h3>
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="p-4 bg-black/30 rounded-lg">
                  <div className="text-[#FF3B30] font-black text-4xl mb-2">ISO</div>
                  <p className="text-sm font-bold mb-2">Sensitivity</p>
                  <p className="text-xs text-gray-400">Low (100) = Clean</p>
                  <p className="text-xs text-gray-400">High (6400) = Noisy</p>
                </div>
                <div className="p-4 bg-black/30 rounded-lg">
                  <div className="text-[#FF3B30] font-black text-4xl mb-2">f/</div>
                  <p className="text-sm font-bold mb-2">Aperture</p>
                  <p className="text-xs text-gray-400">Low (f/1.8) = Blur BG</p>
                  <p className="text-xs text-gray-400">High (f/16) = Sharp</p>
                </div>
                <div className="p-4 bg-black/30 rounded-lg">
                  <div className="text-[#FF3B30] font-black text-4xl mb-2">1/x</div>
                  <p className="text-sm font-bold mb-2">Shutter</p>
                  <p className="text-xs text-gray-400">Fast (1/1000) = Freeze</p>
                  <p className="text-xs text-gray-400">Slow (1/30) = Blur</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 rounded-xl border-l-4 border-blue-500">
              <h3 className="text-2xl font-bold mb-4">Composition Checklist</h3>
              <ul className="grid md:grid-cols-2 gap-4">
                {["Rule of Thirds", "Leading Lines", "Framing", "Negative Space", "Symmetry", "Patterns", "Depth (Foreground)", "Golden Hour"].map((rule, i) => (
                  <li key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold">{i+1}</span>
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper for Globe icon
const Globe = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
  </svg>
);

export default Resources;
