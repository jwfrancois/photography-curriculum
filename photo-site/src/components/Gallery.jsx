import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const images = [
  { src: '/images/gallery-portrait.jpeg', title: "Alice", category: "Portrait", author: "Kristina Lang Ree" },
  { src: '/images/gallery-street.jpg', title: "Urban Shadows", category: "Street", author: "Unknown" },
  { src: '/images/gallery-arch.jpg', title: "Modern Lines", category: "Architecture", author: "iPhotography" },
  { src: '/images/gallery-macro.jpg', title: "Dahlia Frenzy", category: "Macro", author: "Kathleen Clemons" },
  { src: '/images/gallery-longexp.jpg', title: "Shanghai Nights", category: "Long Exposure", author: "Paul Reiffer" },
  { src: '/images/gallery-wildlife.jpg', title: "Flight", category: "Wildlife", author: "Ben Hall" },
];

const categories = ["All", ...new Set(images.map(img => img.category))];

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages = filter === "All" 
    ? images 
    : images.filter(img => img.category === filter);

  return (
    <div className="space-y-8">
      {/* Filters */}
      <div className="flex flex-wrap gap-4 justify-center">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === cat 
                ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)]' 
                : 'glass-card text-gray-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      <div className="masonry-grid">
        {filteredImages.map((img, idx) => (
          <div 
            key={idx} 
            className="break-inside-avoid mb-6 group relative rounded-xl overflow-hidden cursor-pointer"
            onClick={() => setSelectedImage(img)}
          >
            <img
              src={img.src}
              alt={img.title}
              className="w-full h-auto transform transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <span className="text-[#FF3B30] text-xs font-bold uppercase tracking-wider mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                {img.category}
              </span>
              <h3 className="text-white font-bold text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                {img.title}
              </h3>
              <p className="text-gray-400 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                by {img.author}
              </p>
              <div className="absolute top-4 right-4 bg-white/10 p-2 rounded-full backdrop-blur-md translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <ZoomIn className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8 text-white" />
          </button>
          
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center" onClick={e => e.stopPropagation()}>
            <img 
              src={selectedImage.src} 
              alt={selectedImage.title} 
              className="max-h-[80vh] w-auto rounded shadow-2xl"
            />
            <div className="mt-6 text-center">
              <h2 className="text-2xl font-bold text-white mb-2">{selectedImage.title}</h2>
              <p className="text-gray-400">Captured by {selectedImage.author} • {selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
