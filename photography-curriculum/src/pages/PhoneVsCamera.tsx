import { Smartphone, Camera, Check, X, Minus, Plus, Smartphone as PhoneIcon, Aperture } from 'lucide-react';

export default function PhoneVsCamera() {
  return (
    <div className="min-h-screen bg-surface pt-24 pb-16">
      <div className="container-swiss">
        <div className="text-center mb-16">
          <p className="text-accent font-mono text-xs mb-3 tracking-widest uppercase">Technical Comparison</p>
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">Smartphone vs. Professional Camera</h1>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg">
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
                  { feature: "File Type", phone: "JPEG / HEIC / ProRAW", camera: "14-bit Uncompressed RAW" },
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
    </div>
  );
}
