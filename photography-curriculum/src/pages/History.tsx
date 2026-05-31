import { useEffect, useRef, useState } from 'react';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  category: 'invention' | 'movement' | 'technology' | 'figure';
}

const timelineData: TimelineEvent[] = [
  {
    year: '5th c. BCE',
    title: 'Camera Obscura Principles',
    description: 'Chinese philosopher Mozi records earliest understanding of camera obscura principles. Aristotle provides mathematical analysis around 330 BCE.',
    category: 'invention',
  },
  {
    year: '1727',
    title: 'Photochemical Discovery',
    description: 'Johann Heinrich Schulze proves silver salts darken by light exposure, establishing the photochemical foundation for all photography.',
    category: 'invention',
  },
  {
    year: '1826-27',
    title: 'First Permanent Photograph',
    description: 'Nicephore Niepce creates "View from the Window at Le Gras," the earliest surviving photograph from nature, requiring 8+ hours exposure.',
    category: 'invention',
  },
  {
    year: '1839',
    title: 'The Daguerreotype',
    description: 'Louis Daguerre publicly introduces the daguerreotype process, producing highly detailed permanent photographs on silver-plated copper.',
    category: 'invention',
  },
  {
    year: '1841',
    title: 'Calotype Process',
    description: 'William Henry Fox Talbot patents the calotype, establishing the negative-positive process that would dominate photography for 150 years.',
    category: 'technology',
  },
  {
    year: '1861',
    title: 'Color Photography Demonstrated',
    description: 'James Clerk Maxwell and Thomas Sutton demonstrate color photography using the three-color method still fundamental to color imaging today.',
    category: 'technology',
  },
  {
    year: '1885-1915',
    title: 'Pictorialism Movement',
    description: 'Photographers manipulate images to establish photography as fine art. The Photo-Secession founded by Stieglitz and Steichen in 1902.',
    category: 'movement',
  },
  {
    year: '1888',
    title: 'Kodak Revolution',
    description: 'George Eastman introduces the Kodak Number 1 box camera with "You press the button, we do the rest," making photography accessible to amateurs.',
    category: 'technology',
  },
  {
    year: '1890',
    title: 'Documentary Photography Emerges',
    description: 'Jacob Riis publishes "How the Other Half Lives," using photography for social reform and establishing documentary photography.',
    category: 'figure',
  },
  {
    year: '1925',
    title: 'The 35mm Leica',
    description: 'The Leica camera brings 35mm format to still photography, establishing the compact system that would dominate professional photography.',
    category: 'technology',
  },
  {
    year: '1932-35',
    title: 'Group f/64 Founded',
    description: 'Ansel Adams, Edward Weston, and others form Group f/64, advocating "straight photography" with maximum sharpness and clarity.',
    category: 'movement',
  },
  {
    year: '1935',
    title: 'Kodachrome Film',
    description: 'Kodachrome multi-layered color reversal film introduced, setting new standards for color photography quality and stability.',
    category: 'technology',
  },
  {
    year: '1947',
    title: 'Magnum Photos Founded',
    description: 'Robert Capa co-founds Magnum Photos cooperative, establishing a model for photographer-owned agencies that remains influential.',
    category: 'figure',
  },
  {
    year: '1952',
    title: 'The Decisive Moment',
    description: 'Henri Cartier-Bresson publishes "The Decisive Moment," one of the most influential photography texts ever published.',
    category: 'figure',
  },
  {
    year: '1975',
    title: 'First Digital Camera',
    description: 'Steven Sasson at Kodak invents the first digital camera prototype, capturing 0.01 megapixel images onto digital cassette tape.',
    category: 'technology',
  },
  {
    year: '1991',
    title: 'First Commercial DSLR',
    description: 'The Kodak DCS-100 becomes the first commercially available digital SLR camera, combining a Nikon F3 body with digital sensor.',
    category: 'technology',
  },
  {
    year: '2000',
    title: 'Camera Phone Era',
    description: 'The J-SH04 becomes the first commercially available camera phone, beginning the transformation of photography into ubiquitous practice.',
    category: 'technology',
  },
  {
    year: '2024-25',
    title: 'AI Integration',
    description: 'AI-powered tools reshape professional workflows: automated culling, smart editing, and computational photography become standard practice.',
    category: 'technology',
  },
];

const keyFigures = [
  {
    name: 'Alfred Stieglitz',
    years: '1864-1946',
    contribution: 'Championed photography as art, founded Photo-Secession and Camera Work journal.',
  },
  {
    name: 'Ansel Adams',
    years: '1902-1984',
    contribution: 'Pioneer of nature photography, developed the Zone System for exposure control.',
  },
  {
    name: 'Henri Cartier-Bresson',
    years: '1908-2004',
    contribution: 'Defined "the decisive moment," co-founded Magnum Photos.',
  },
  {
    name: 'Cindy Sherman',
    years: '1954-',
    contribution: 'Conceptual photographer exploring identity, gender, and media representation.',
  },
];

export default function History() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return;
      const items = timelineRef.current.querySelectorAll('.timeline-item');
      items.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.5 && rect.bottom > window.innerHeight * 0.3) {
          setActiveIndex(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'invention': return 'bg-accent';
      case 'movement': return 'bg-blue-500';
      case 'technology': return 'bg-green-500';
      case 'figure': return 'bg-purple-500';
      default: return 'bg-accent';
    }
  };

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="py-xl border-b border-surface-border relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('/images/darkroom.jpg')` }}
        />
        <div className="container-swiss relative z-10">
          <div className="max-w-3xl">
            <p className="text-accent font-mono text-caption mb-2">FROM 1826 TO TODAY</p>
            <h1 className="text-heading-l text-text-primary mb-6">History of Photography</h1>
            <p className="text-body-l text-text-secondary">
              From the earliest experiments with light-sensitive chemicals to sophisticated 
              digital imaging systems, photography has evolved through countless innovations 
              in optical engineering, chemical processes, and electronic technology.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-xl" ref={timelineRef}>
        <div className="container-swiss">
          <div className="flex gap-4 mb-8 flex-wrap">
            <span className="flex items-center gap-2 text-caption text-text-muted">
              <span className="w-3 h-3 bg-accent" /> Invention
            </span>
            <span className="flex items-center gap-2 text-caption text-text-muted">
              <span className="w-3 h-3 bg-blue-500" /> Movement
            </span>
            <span className="flex items-center gap-2 text-caption text-text-muted">
              <span className="w-3 h-3 bg-green-500" /> Technology
            </span>
            <span className="flex items-center gap-2 text-caption text-text-muted">
              <span className="w-3 h-3 bg-purple-500" /> Key Figure
            </span>
          </div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-surface-border transform md:-translate-x-1/2" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {timelineData.map((event, index) => (
                <div
                  key={index}
                  className={`timeline-item relative grid md:grid-cols-2 gap-8 ${
                    index % 2 === 0 ? '' : 'md:direction-rtl'
                  }`}
                >
                  {/* Node */}
                  <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-surface border-2 border-accent transform md:-translate-x-1/2 z-10" />

                  {/* Year */}
                  <div className={`${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:order-2 md:pl-12'} pl-8 md:pl-0`}>
                    <span className={`font-mono text-heading-m ${activeIndex === index ? 'text-accent' : 'text-text-muted'} transition-colors`}>
                      {event.year}
                    </span>
                  </div>

                  {/* Content */}
                  <div className={`${index % 2 === 0 ? 'md:pl-12' : 'md:order-1 md:pr-12 md:text-right'} pl-8 md:pl-0`}>
                    <div className={`inline-block ${getCategoryColor(event.category)} w-1 h-6 mb-2`} />
                    <h3 className={`text-heading-s ${activeIndex === index ? 'text-text-primary' : 'text-text-secondary'} transition-colors mb-2`}>
                      {event.title}
                    </h3>
                    <p className="text-body-m text-text-secondary">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Figures */}
      <section className="py-xl bg-surface-card border-y border-surface-border">
        <div className="container-swiss">
          <div className="mb-12">
            <p className="text-accent font-mono text-caption mb-2">INFLUENTIAL PHOTOGRAPHERS</p>
            <h2 className="text-heading-m text-text-primary">Key Figures Who Shaped the Medium</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyFigures.map((figure, index) => (
              <div key={index} className="p-6 border border-surface-border hover:border-accent transition-colors">
                <div className="w-16 h-16 bg-surface-elevated flex items-center justify-center mb-4">
                  <span className="text-heading-m text-accent font-mono">{figure.name.charAt(0)}</span>
                </div>
                <h3 className="text-body-l font-medium text-text-primary">{figure.name}</h3>
                <p className="text-caption text-text-muted mb-3">{figure.years}</p>
                <p className="text-body-m text-text-secondary">{figure.contribution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Artistic Movements */}
      <section className="py-xl">
        <div className="container-swiss">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <p className="text-accent font-mono text-caption mb-2">1885-1915</p>
              <h2 className="text-heading-m text-text-primary mb-4">Pictorialism</h2>
              <p className="text-body-l text-text-secondary mb-4">
                Photographers manipulated images to express creativity, tell stories, and create 
                dream-like imagery that elevated the medium above mere documentation.
              </p>
              <p className="text-body-m text-text-secondary">
                The Photo-Secession, founded by Alfred Stieglitz and Edward Steichen in 1902, 
                aimed to compel recognition of photography as a distinct medium of individual 
                artistic expression. Camera Work journal featured high-quality photogravure 
                images establishing Pictorialist aesthetics as serious art.
              </p>
            </div>
            <div>
              <p className="text-accent font-mono text-caption mb-2">1932-1935</p>
              <h2 className="text-heading-m text-text-primary mb-4">Group f/64</h2>
              <p className="text-body-l text-text-secondary mb-4">
                A direct reaction against Pictorialism, advocating for photography that embraced 
                the medium's mechanical characteristics rather than imitating painting.
              </p>
              <p className="text-body-m text-text-secondary">
                Founded by Ansel Adams, Edward Weston, Imogen Cunningham, and others in San Francisco. 
                Named after the smallest aperture setting, symbolizing commitment to maximum depth 
                of field and overall sharpness. Their principles became foundational to much 
                subsequent photographic practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-xl bg-surface-card border-y border-surface-border">
        <div className="container-swiss">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="/images/landscape_master.jpg"
                alt="Landscape in the style of Ansel Adams"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-accent font-mono text-caption mb-2">THE LEGACY</p>
              <h2 className="text-heading-m text-text-primary mb-4">Photography's Impact on Society</h2>
              <p className="text-body-l text-text-secondary mb-4">
                From Jacob Riis's documentation of New York slums that spurred reform legislation 
                to photojournalistic images that shaped public understanding of conflicts, 
                photography's apparent objectivity has been leveraged for advocacy, propaganda, 
                and documentation.
              </p>
              <p className="text-body-m text-text-secondary">
                As photography enters its third century, fundamental principles established by 
                early pioneers remain relevant even as technologies continue to transform practice, 
                suggesting that photography's essential appeal will continue driving innovation 
                into an uncertain but promising future.
              </p>
            </div>
          </div>
        </div>
      </section>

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
