import { NavLink } from 'react-router-dom';
import { Menu, X, Aperture } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/curriculum', label: 'Curriculum' },
    { to: '/projects', label: 'Projects' },
    { to: '/history', label: 'History' },
    { to: '/resources', label: 'Resources' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-300 ${
        scrolled 
          ? 'bg-surface/95 backdrop-blur-lg border-b border-surface-border shadow-lg shadow-black/20' 
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container-swiss h-full flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-3 group">
          <Aperture 
            className={`transition-colors duration-300 ${
              scrolled ? 'text-accent' : 'text-white'
            } group-hover:text-accent`} 
            size={28} 
          />
          <span 
            className={`text-sm font-bold tracking-widest uppercase transition-colors duration-300 ${
              scrolled ? 'text-text-primary' : 'text-white'
            }`}
          >
            Photography
          </span>
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-xs uppercase tracking-widest transition-all duration-300 relative py-1 ${
                  isActive
                    ? `${scrolled ? 'text-accent' : 'text-white'} after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-accent`
                    : `${scrolled ? 'text-text-secondary hover:text-text-primary' : 'text-white/70 hover:text-white'}`
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden transition-colors duration-300 ${
            scrolled ? 'text-text-primary' : 'text-white'
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-surface-card/95 backdrop-blur-lg border-b border-surface-border">
          <div className="container-swiss py-6 flex flex-col gap-4">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `text-base py-2 transition-colors ${isActive ? 'text-accent' : 'text-text-secondary hover:text-text-primary'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
