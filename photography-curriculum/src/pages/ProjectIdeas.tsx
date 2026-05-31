import { useState } from 'react';
import { Camera, Sun, User, Image as ImageIcon, Briefcase, Zap, Search, Clock, Award, Star, ArrowRight } from 'lucide-react';

const projects = {
  beginner: [
    { title: "30-Day Photo Challenge", desc: "Daily themes: texture, shadow, color, reflection, etc.", duration: "30 Days", difficulty: "Easy", icon: Calendar },
    { title: "Photo-a-Day for a Month", desc: "Consistency is key. Take one photo every day.", duration: "1 Month", difficulty: "Easy", icon: Clock },
    { title: "Single Color Series", desc: "Focus on one color (e.g., Red) and find it everywhere.", duration: "1 Week", difficulty: "Easy", icon: Palette },
    { title: "Alphabet Hunt", desc: "Find objects that look like letters A-Z.", duration: "Flexible", difficulty: "Easy", icon: Type },
    { title: "Self-Portrait Series", desc: "Express yourself through creative self-portraits.", duration: "1 Week", difficulty: "Medium", icon: User },
  ],
  intermediate: [
    { title: "52-Week Themed Project", desc: "A new theme every week for a year.", duration: "1 Year", difficulty: "Medium", icon: Calendar },
    { title: "Golden Hour Collection", desc: "Capture the same location at sunrise and sunset.", duration: "1 Week", difficulty: "Medium", icon: Sun },
    { title: "Street Photography Documentary", desc: "Tell a story of your city streets.", duration: "Ongoing", difficulty: "Medium", icon: Camera },
    { title: "Portrait Lighting Mastery", desc: "Master 5 different lighting setups (Rembrandt, Butterfly, etc.).", duration: "2 Weeks", difficulty: "Hard", icon: Zap },
    { title: "Before & After Editing Series", desc: "Showcase your editing skills with raw vs processed.", duration: "Flexible", difficulty: "Medium", icon: Sliders },
  ],
  advanced: [
    { title: "Conceptual Photo Series", desc: "Tell a complex story using 10 related images.", duration: "1 Month", difficulty: "Hard", icon: Brain },
    { title: "Long-Term Documentary", desc: "Follow a subject or community for several months.", duration: "3-6 Months", difficulty: "Expert", icon: Users },
    { title: "Fine Art Abstract Series", desc: "Create art where the subject is not immediately recognizable.", duration: "Flexible", difficulty: "Hard", icon: Image },
    { title: "Environmental Portrait Project", desc: "Portraits that tell a story about the subject's life/work.", duration: "1 Month", difficulty: "Hard", icon: MapPin },
    { title: "Night Photography Portfolio", desc: "Master long exposure and low light techniques.", duration: "Flexible", difficulty: "Hard", icon: Moon },
  ],
  professional: [
    { title: "Client Mock Shoot", desc: "Simulate a real job: Wedding, Product, or Headshots.", duration: "1 Week", difficulty: "Expert", icon: Briefcase },
    { title: "Editorial Fashion Series", desc: "Plan and execute a fashion shoot with a team.", duration: "2 Weeks", difficulty: "Expert", icon: Shirt },
    { title: "Commercial Product Campaign", desc: "Create high-end product images for a brand.", duration: "1 Week", difficulty: "Expert", icon: ShoppingBag },
    { title: "Photo Essay for Publication", desc: "Create a cohesive story suitable for a magazine.", duration: "1 Month", difficulty: "Expert", icon: Newspaper },
    { title: "Personal Branding Portfolio", desc: "Curate your best work into a professional portfolio.", duration: "2 Weeks", difficulty: "Expert", icon: Globe },
  ],
  genre: [
    { title: "Portrait: 10 Strangers", desc: "Ask 10 strangers for a portrait. Builds confidence.", duration: "Flexible", difficulty: "Hard", icon: User },
    { title: "Landscape: Four Seasons", desc: "Capture the same scene in all four seasons.", duration: "1 Year", difficulty: "Medium", icon: Mountain },
    { title: "Street: Humans of [City]", desc: "Document the people of your city with stories.", duration: "Ongoing", difficulty: "Medium", icon: Users },
    { title: "Macro: Hidden Worlds", desc: "Explore the tiny details in your backyard.", duration: "1 Day", difficulty: "Medium", icon: Search },
    { title: "Architecture: Light & Shadow", desc: "Study how light interacts with buildings.", duration: "1 Week", difficulty: "Medium", icon: Building },
  ]
};

import { Calendar, Palette, Type, Sliders, Brain, Users, Image, MapPin, Moon, Shirt, ShoppingBag, Newspaper, Globe, Mountain, Building } from 'lucide-react';

export default function ProjectIdeas() {
  const [activeTab, setActiveTab] = useState<'beginner' | 'intermediate' | 'advanced' | 'professional' | 'genre'>('beginner');

  const getDifficultyColor = (diff: string) => {
    switch(diff) {
      case 'Easy': return 'text-green-500 bg-green-500/10';
      case 'Medium': return 'text-yellow-500 bg-yellow-500/10';
      case 'Hard': return 'text-orange-500 bg-orange-500/10';
      case 'Expert': return 'text-red-500 bg-red-500/10';
      default: return 'text-blue-500 bg-blue-500/10';
    }
  };

  return (
    <div className="min-h-screen bg-surface pt-24 pb-16">
      <div className="container-swiss">
        <div className="text-center mb-16">
          <p className="text-accent font-mono text-xs mb-3 tracking-widest uppercase">Challenge Yourself</p>
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">Photography Projects</h1>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg">
            Grow your skills with structured projects designed for every skill level. From daily challenges to professional portfolio building.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.keys(projects).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all uppercase tracking-wide ${
                activeTab === key
                  ? 'bg-accent text-white shadow-lg shadow-accent/25'
                  : 'bg-surface-card border border-surface-border text-text-secondary hover:text-text-primary hover:border-accent'
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects[activeTab].map((project, index) => (
            <div key={index} className="bg-surface-card border border-surface-border p-8 hover:border-accent transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <project.icon size={100} />
              </div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-surface-elevated flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <project.icon className="text-accent" size={24} />
                </div>
                
                <h3 className="text-xl font-bold text-text-primary mb-3">{project.title}</h3>
                <p className="text-text-secondary mb-6 min-h-[3rem]">{project.desc}</p>
                
                <div className="flex items-center gap-4 text-sm">
                  <span className={`px-3 py-1 rounded-full font-medium ${getDifficultyColor(project.difficulty)}`}>
                    {project.difficulty}
                  </span>
                  <span className="flex items-center gap-1 text-text-muted">
                    <Clock size={14} /> {project.duration}
                  </span>
                </div>

                <div className="mt-8 pt-6 border-t border-surface-border flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  <span className="text-text-primary font-medium text-sm">Start Project</span>
                  <ArrowRight className="text-accent" size={18} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
