import { useState } from 'react';
import { Lightbulb, Settings, Grid3X3, Sun, Sliders, PenTool, AlertTriangle, Zap, ChevronDown, ChevronUp, Camera, Scissors, Layers } from 'lucide-react';

const sections = [
  {
    title: "Camera Settings Secrets",
    icon: Settings,
    tips: [
      { title: "Back-button Focus", desc: "Separate focus from the shutter button for better control over composition and timing." },
      { title: "Exposure Compensation", desc: "In Aperture Priority, use this to quickly brighten or darken an image without changing modes." },
      { title: "Auto ISO + Min Shutter", desc: "Set a minimum shutter speed (e.g., 1/250) in Auto ISO to prevent blurry action shots." },
      { title: "Custom White Balance", desc: "Use a grey card to set custom WB for perfect skin tones and color accuracy." },
      { title: "Shoot RAW + JPEG", desc: "Get the instant shareability of JPEG with the editing power of RAW." }
    ]
  },
  {
    title: "Composition Hacks",
    icon: Grid3X3,
    tips: [
      { title: "Grid Overlay", desc: "Turn on your camera/phone grid to instantly see the Rule of Thirds." },
      { title: "Frame within a Frame", desc: "Use windows, arches, or branches to create a natural frame around your subject." },
      { title: "Leading Lines", desc: "Look for roads, fences, or shadows that point towards your subject." },
      { title: "Negative Space", desc: "Leave empty space around your subject to create a sense of scale or isolation." },
      { title: "Break the Rules", desc: "Once you know the rules, intentionally break them for creative effect." }
    ]
  },
  {
    title: "Lighting Tricks",
    icon: Sun,
    tips: [
      { title: "Golden Hour Rule", desc: "The first hour after sunrise and last before sunset offer the softest, warmest light." },
      { title: "Overcast = Softbox", desc: "Cloudy days act like a giant softbox, perfect for portraits without harsh shadows." },
      { title: "The $2 Reflector", desc: "A piece of white foam board bounces beautiful soft light into shadows." },
      { title: "Window Light Studio", desc: "A north-facing window is the best free studio light you'll ever find." },
      { title: "Rim Lighting", desc: "Place the sun behind your subject against a dark background for a glowing outline." }
    ]
  },
  {
    title: "Post-Processing Shortcuts",
    icon: Sliders,
    tips: [
      { title: "Cull First", desc: "Rate your photos quickly before editing. Only edit the 5-star winners." },
      { title: "Presets for Consistency", desc: "Create your own presets to give your portfolio a unified look." },
      { title: "Straighten First", desc: "Always fix crooked horizons before doing any other adjustments." },
      { title: "The 'S' Curve", desc: "Slightly lift lights and lower darks in the tone curve for instant pop." },
      { title: "Less is More", desc: "If you think you're done, reduce the opacity of your edits by 10%." }
    ]
  },
  {
    title: "DIY Gear Hacks",
    icon: Scissors,
    tips: [
      { title: "Shower Curtain Diffuser", desc: "A cheap white shower curtain makes an excellent large diffusion panel." },
      { title: "Tinfoil Bokeh", desc: "Crinkled tinfoil creates interesting background bokeh balls when lit." },
      { title: "Black Foam Core", desc: "Use as 'negative fill' to deepen shadows on the dark side of a face." },
      { title: "Plastic Bag Filter", desc: "Wrap a clear sandwich bag around your lens for a dreamy, soft-focus edge." },
      { title: "Vaseline Filter", desc: "Put Vaseline on a cheap UV filter (NEVER the lens) for a vintage glow." }
    ]
  },
  {
    title: "Common Mistakes",
    icon: AlertTriangle,
    tips: [
      { title: "Midday Sun", desc: "Avoid shooting portraits at noon unless you find open shade." },
      { title: "Bullseye Composition", desc: "Don't always center the subject. Move it off-center for more interest." },
      { title: "Background Clutter", desc: "Check for trees growing out of heads or distracting trash cans." },
      { title: "Over-Editing", desc: "Too much saturation and clarity makes photos look fake and amateur." },
      { title: "No Backup", desc: "Hard drives fail. Use the 3-2-1 rule: 3 copies, 2 media types, 1 offsite." }
    ]
  }
];

export default function TipsTricks() {
  const [openSection, setOpenSection] = useState<string | null>("Camera Settings Secrets");

  const toggleSection = (title: string) => {
    setOpenSection(openSection === title ? null : title);
  };

  return (
    <div className="min-h-screen bg-surface pt-24 pb-16">
      <div className="container-swiss">
        <div className="text-center mb-16">
          <p className="text-accent font-mono text-xs mb-3 tracking-widest uppercase">Level Up Your Game</p>
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">Tips, Tricks & Hacks</h1>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg">
            Professional secrets, DIY solutions, and common pitfalls to avoid on your photographic journey.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {sections.map((section) => (
            <div key={section.title} className="bg-surface-card border border-surface-border rounded-xl overflow-hidden transition-all duration-300">
              <button
                onClick={() => toggleSection(section.title)}
                className={`w-full flex items-center justify-between p-6 text-left transition-colors ${
                  openSection === section.title ? 'bg-surface-elevated' : 'hover:bg-surface-elevated/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    openSection === section.title ? 'bg-accent text-white' : 'bg-surface text-text-secondary'
                  }`}>
                    <section.icon size={20} />
                  </div>
                  <h2 className="text-xl font-bold text-text-primary">{section.title}</h2>
                </div>
                {openSection === section.title ? (
                  <ChevronUp className="text-accent" size={24} />
                ) : (
                  <ChevronDown className="text-text-secondary" size={24} />
                )}
              </button>

              <div className={`transition-all duration-300 ease-in-out overflow-hidden ${
                openSection === section.title ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <div className="p-6 pt-0 grid md:grid-cols-2 gap-4">
                  {section.tips.map((tip, i) => (
                    <div key={i} className="bg-surface border border-surface-border p-4 rounded-lg hover:border-accent/50 transition-colors">
                      <h3 className="text-accent font-medium mb-2 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {tip.title}
                      </h3>
                      <p className="text-text-secondary text-sm leading-relaxed">{tip.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Fixes Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <h2 className="text-2xl font-bold text-text-primary mb-8 text-center flex items-center justify-center gap-3">
            <Zap className="text-yellow-500" /> Quick Fixes
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { problem: "Blurry Photos?", fix: "Increase shutter speed or use a tripod." },
              { problem: "Too Dark?", fix: "Use exposure compensation +1." },
              { problem: "Harsh Shadows?", fix: "Find open shade or diffuse light." },
              { problem: "Boring Shot?", fix: "Get lower, higher, or closer." },
            ].map((fix, i) => (
              <div key={i} className="bg-surface-elevated p-6 rounded-lg text-center">
                <p className="text-red-400 font-bold mb-2">{fix.problem}</p>
                <p className="text-text-primary text-sm">{fix.fix}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
