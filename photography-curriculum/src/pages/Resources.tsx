import { useState } from 'react';
import { Camera, Monitor, FileText, Wrench, Download, ExternalLink, BookOpen, Lightbulb, Smartphone, Check, Zap, Settings, Grid3X3, Sun, Sliders, Scissors, AlertTriangle, ChevronDown, ChevronUp, Aperture, Phone as PhoneIcon } from 'lucide-react';

const gearGuides = [
  {
    title: 'DSLR vs Mirrorless',
    description: 'Understanding the technological distinctions between mirror mechanisms, electronic viewfinders, and autofocus systems.',
  },
  {
    title: 'Lens Selection',
    description: '50mm and 85mm primes for portraits, ultra-wide angles for landscapes, telephoto lenses for wildlife.',
  },
  {
    title: 'RAW vs JPEG',
    description: 'Maximum flexibility for exposure adjustment, white balance modification, and detail recovery with RAW capture.',
  },
];

const technicalCheats = [
  {
    topic: 'Exposure Triangle',
    aperture: 'f/2.8 - f/22',
    shutter: '1/4000s - 30s',
    iso: '100 - 12800',
    notes: 'Balance all three for proper exposure. Wider aperture = more light, shallower DoF',
  },
  {
    topic: 'Portrait Settings',
    aperture: 'f/1.4 - f/2.8',
    shutter: '1/125s min',
    iso: 'Auto or 100-400',
    notes: 'Wide aperture for background blur, fast enough shutter to freeze movement',
  },
  {
    topic: 'Landscape Settings',
    aperture: 'f/8 - f/16',
    shutter: 'Varies (tripod)',
    iso: '100 (base)',
    notes: 'Small aperture for depth, lowest ISO for quality, tripod for stability',
  },
  {
    topic: 'Action/Sports',
    aperture: 'f/2.8 - f/5.6',
    shutter: '1/500s+',
    iso: 'Auto up to 6400',
    notes: 'Shutter speed priority, fast enough to freeze action',
  },
];

const tipsSections = [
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

export default function Resources() {
  const [activeTab, setActiveTab] = useState<'guides' | 'comparison' | 'tips' | 'business'>('guides');
  const [openSection, setOpenSection] = useState<string | null>("Camera Settings Secrets");

  const toggleSection = (title: string) => {
    setOpenSection(openSection === title ? null : title);
  };

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="py-xl border-b border-surface-border">
        <div className="container-swiss">
          <div className="max-w-3xl">
            <p className="text-accent font-mono text-caption mb-2">SUPPORT YOUR LEARNING</p>
            <h1 className="text-heading-l text-text-primary mb-6">Resources</h1>
            <p className="text-body-l text-text-secondary mb-8">
              Tools, guides, and reference materials to support your photography education. 
              From gear selection to business templates, find what you need to succeed.
            </p>
            
            <div className="flex flex-wrap gap-4">
              {[
                { id: 'guides', label: 'Gear & Guides' },
                { id: 'comparison', label: 'Phone vs Camera' },
                { id: 'tips', label: 'Tips & Tricks' },
                { id: 'business', label: 'Business & Tools' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-accent text-white shadow-lg shadow-accent/25'
                      : 'bg-surface-card border border-surface-border text-text-secondary hover:text-text-primary hover:border-accent'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {activeTab === 'guides' && (
        <>
          <section className="py-xl animate-fadeIn">
            <div className="container-swiss">
              <div className="flex items-center gap-4 mb-8">
                <Camera className="text-accent" size={24} />
                <h2 className="text-heading-m text-text-primary">Gear Guides</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {gearGuides.map((guide, i) => (
                  <div key={i} className="card-swiss">
                    <h3 className="text-body-l font-medium text-text-primary mb-3">{guide.title}</h3>
                    <p className="text-body-m text-text-secondary">{guide.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-xl bg-surface-card border-y border-surface-border animate-fadeIn">
            <div className="container-swiss">
              <div className="flex items-center gap-4 mb-8">
                <Wrench className="text-accent" size={24} />
                <h2 className="text-heading-m text-text-primary">Technical Reference</h2>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead>
                    <tr className="border-b border-surface-border">
                      <th className="text-left py-4 text-caption text-text-muted uppercase tracking-wide">Scenario</th>
                      <th className="text-left py-4 text-caption text-text-muted uppercase tracking-wide">Aperture</th>
                      <th className="text-left py-4 text-caption text-text-muted uppercase tracking-wide">Shutter</th>
                      <th className="text-left py-4 text-caption text-text-muted uppercase tracking-wide">ISO</th>
                      <th className="text-left py-4 text-caption text-text-muted uppercase tracking-wide">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {technicalCheats.map((item, i) => (
                      <tr key={i} className="border-b border-surface-border">
                        <td className="py-4 text-body-m text-text-primary font-medium">{item.topic}</td>
                        <td className="py-4 text-body-m text-accent font-mono">{item.aperture}</td>
                        <td className="py-4 text-body-m text-accent font-mono">{item.shutter}</td>
                        <td className="py-4 text-body-m text-accent font-mono">{item.iso}</td>
                        <td className="py-4 text-body-m text-text-secondary">{item.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Exposure Triangle Diagram */}
              <div className="mt-12 p-8 border border-surface-border">
                <h3 className="text-heading-s text-text-primary mb-6 text-center">The Exposure Triangle</h3>
                <div className="flex justify-center">
                  <svg viewBox="0 0 300 260" className="w-full max-w-md">
                    <polygon points="150,20 280,230 20,230" fill="none" stroke="#333" strokeWidth="2" />
                    <text x="150" y="15" textAnchor="middle" className="fill-accent text-sm font-medium">ISO</text>
                    <text x="150" y="45" textAnchor="middle" className="fill-text-secondary text-xs">Sensitivity</text>
                    <text x="10" y="250" textAnchor="start" className="fill-accent text-sm font-medium">APERTURE</text>
                    <text x="10" y="265" textAnchor="start" className="fill-text-secondary text-xs">Depth of Field</text>
                    <text x="290" y="250" textAnchor="end" className="fill-accent text-sm font-medium">SHUTTER</text>
                    <text x="290" y="265" textAnchor="end" className="fill-text-secondary text-xs">Motion</text>
                    <text x="150" y="150" textAnchor="middle" className="fill-text-primary text-sm">EXPOSURE</text>
                    <line x1="150" y1="40" x2="150" y2="130" stroke="#FF3B30" strokeWidth="1" strokeDasharray="4" />
                    <line x1="60" y1="210" x2="130" y2="160" stroke="#FF3B30" strokeWidth="1" strokeDasharray="4" />
                    <line x1="240" y1="210" x2="170" y2="160" stroke="#FF3B30" strokeWidth="1" strokeDasharray="4" />
                  </svg>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {activeTab === 'comparison' && (
        <section className="py-xl animate-fadeIn">
          <div className="container-swiss">
            <div className="text-center mb-12">
              <h2 className="text-heading-m text-text-primary mb-4">Smartphone vs. Professional Camera</h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Understand the strengths and limitations of your tools to make the right choice for every shot.
              </p>
            </div>

            {/* Technical Comparison Table */}
            <div className="bg-surface-card border border-surface-border overflow-hidden mb-16 rounded-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-surface-elevated text-text-secondary text-sm uppercase tracking-wider">
                      <th className="p-6 font-medium">Feature</th>
                      <th className="p-6 font-medium text-accent">Smartphone</th>
                      <th className="p-6 font-medium text-text-primary">Professional Camera</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-border">
                    {[
                      { feature: "Sensor Size", phone: "1/1.3\" - 1\"", camera: "APS-C to Full Frame (35mm)" },
                      { feature: "Megapixels", phone: "12 - 200MP", camera: "24 - 61MP" },
                      { feature: "Dynamic Range", phone: "10-12 stops", camera: "14-15 stops" },
                      { feature: "ISO Range", phone: "50 - 6400", camera: "50 - 102,400+" },
                      { feature: "Lens Options", phone: "Fixed (2-5 lenses)", camera: "Unlimited Interchangeable" },
                      { feature: "Depth of Field", phone: "Simulated (Portrait Mode)", camera: "Natural Optical Bokeh" },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-surface-elevated/50 transition-colors">
                        <td className="p-6 text-text-primary font-medium">{row.feature}</td>
                        <td className="p-6 text-text-secondary">{row.phone}</td>
                        <td className="p-6 text-text-secondary">{row.camera}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pros & Cons Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {/* Smartphone */}
              <div className="bg-surface-card border border-surface-border p-8 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Smartphone size={200} />
                </div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                    <PhoneIcon size={32} />
                  </div>
                  <h2 className="text-2xl font-bold text-text-primary">Smartphone Advantages</h2>
                </div>
                <ul className="space-y-4">
                  {[
                    "Always with you - the best camera is the one you have",
                    "Computational photography (HDR, Night Mode)",
                    "AI scene recognition and instant optimization",
                    "Instant sharing to social media",
                    "Lightweight and discreet for street photography",
                    "Video capabilities with advanced stabilization",
                    "Cost effective entry point"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-text-secondary">
                      <Check className="text-blue-500 shrink-0 mt-1" size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Camera */}
              <div className="bg-surface-card border border-surface-border p-8 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Camera size={200} />
                </div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <Aperture size={32} />
                  </div>
                  <h2 className="text-2xl font-bold text-text-primary">Professional Camera Advantages</h2>
                </div>
                <ul className="space-y-4">
                  {[
                    "Larger sensor = superior low light & natural bokeh",
                    "Interchangeable lenses for every situation",
                    "Full manual control over every setting",
                    "Superior autofocus tracking for action/sports",
                    "RAW files offer massive editing latitude",
                    "Professional build quality & weather sealing",
                    "Optical viewfinder option"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-text-secondary">
                      <Check className="text-accent shrink-0 mt-1" size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Best of 2024-2025 */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-text-primary mb-8 text-center">Top Camera Phones 2024-2025</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: "iPhone 15 Pro Max", desc: "Best overall video & ProRAW support", badge: "All-Rounder" },
                  { name: "Samsung S24 Ultra", desc: "Best zoom (100x) & 200MP sensor", badge: "Zoom King" },
                  { name: "Google Pixel 8 Pro", desc: "Best computational photography & AI", badge: "Smartest" },
                  { name: "Sony Xperia 1 V", desc: "Best manual controls for pros", badge: "Pro Choice" },
                ].map((phone, i) => (
                  <div key={i} className="bg-surface border border-surface-border p-6 rounded-lg hover:border-accent transition-colors">
                    <span className="inline-block px-2 py-1 bg-surface-elevated text-accent text-xs font-mono mb-3 rounded">{phone.badge}</span>
                    <h3 className="text-lg font-bold text-text-primary mb-2">{phone.name}</h3>
                    <p className="text-text-secondary text-sm">{phone.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* When to Use Which */}
            <div className="bg-surface-elevated rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-text-primary mb-8 text-center">When to Use Each</h2>
              <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
                <div className="flex-1 text-center md:text-right">
                  <h3 className="text-xl font-bold text-blue-400 mb-4">Use Smartphone</h3>
                  <p className="text-text-secondary">Casual snapshots • Social Media • Travel Light • Spontaneous Moments • Scaning Documents • Quick Videos</p>
                </div>
                
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <div className="absolute inset-0 bg-surface-card rounded-full border border-surface-border" />
                  <span className="relative font-bold text-text-muted">VS</span>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-bold text-accent mb-4">Use Professional Camera</h3>
                  <p className="text-text-secondary">Client Work • Low Light • Sports/Action • Wildlife • Large Prints • Studio Portraits • Artistic Control</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'tips' && (
        <section className="py-xl animate-fadeIn">
          <div className="container-swiss">
            <div className="text-center mb-16">
              <h2 className="text-heading-m text-text-primary mb-4">Tips, Tricks & Hacks</h2>
              <p className="text-text-secondary max-w-2xl mx-auto text-lg">
                Professional secrets, DIY solutions, and common pitfalls to avoid on your photographic journey.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              {tipsSections.map((section) => (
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
        </section>
      )}

      {activeTab === 'business' && (
        <section className="py-xl animate-fadeIn">
          <div className="container-swiss">
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <FileText className="text-accent" size={24} />
                  <h2 className="text-heading-m text-text-primary">Business Templates</h2>
                </div>
                <div className="space-y-4">
                  {[
                    { name: 'Model Release Template', type: 'PDF Download' },
                    { name: 'Photography Contract', type: 'PDF Download' },
                    { name: 'Pricing Calculator Guide', type: 'PDF Download' },
                    { name: 'Client Questionnaire', type: 'PDF Download' },
                  ].map((resource, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 border border-surface-border hover:border-accent transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <Download className="text-accent" size={18} />
                        <span className="text-body-m text-text-primary">{resource.name}</span>
                      </div>
                      <span className="text-caption text-text-muted">{resource.type}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-4 mb-8">
                  <Monitor className="text-accent" size={24} />
                  <h2 className="text-heading-m text-text-primary">Software Tools</h2>
                </div>
                <div className="space-y-4">
                  {[
                    { name: 'Adobe Lightroom', desc: 'Photo Management & Editing' },
                    { name: 'Adobe Photoshop', desc: 'Advanced Editing' },
                    { name: 'Capture One', desc: 'Professional RAW' },
                  ].map((tool, i) => (
                    <div key={i} className="flex gap-4 p-4 border border-surface-border">
                      <div>
                        <h3 className="text-body-m font-medium text-text-primary">{tool.name}</h3>
                        <p className="text-caption text-text-secondary">{tool.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-l border-t border-surface-border">
        <div className="container-swiss text-center">
          <p className="text-caption text-text-muted">
            Photography Curriculum - College-Level Education
          </p>
        </div>
      </footer>
    </main>
  );
}
