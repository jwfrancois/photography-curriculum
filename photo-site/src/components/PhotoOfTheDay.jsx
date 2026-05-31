import React from 'react';
import { Camera, RefreshCw } from 'lucide-react';

const images = [
  '/images/gallery-portrait.jpeg',
  '/images/gallery-street.jpg',
  '/images/gallery-arch.jpg',
  '/images/gallery-macro.jpg',
  '/images/gallery-longexp.jpg',
  '/images/gallery-wildlife.jpg'
];

const PhotoOfTheDay = () => {
  const [currentImg, setCurrentImg] = React.useState(images[0]);

  const refresh = () => {
    const random = images[Math.floor(Math.random() * images.length)];
    setCurrentImg(random);
  };

  return (
    <div className="glass-card p-0 rounded-2xl overflow-hidden relative group h-[400px]">
      <img 
        src={currentImg} 
        alt="Photo of the Day" 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
      
      <div className="absolute top-4 left-4">
        <span className="px-3 py-1 bg-[#FF3B30] text-white text-xs font-bold uppercase rounded-full shadow-lg">
          Photo of the Day
        </span>
      </div>

      <div className="absolute bottom-6 left-6 right-6">
        <h3 className="text-2xl font-bold mb-2">Daily Inspiration</h3>
        <p className="text-gray-300 text-sm mb-4">Analyze the light, composition, and emotion in this shot.</p>
        <button 
          onClick={refresh}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Load New Image
        </button>
      </div>
    </div>
  );
};

export default PhotoOfTheDay;
