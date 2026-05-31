import React from 'react';
import { Lock, Unlock, CheckCircle } from 'lucide-react';

const levels = [
  { id: 1, name: "Beginner", desc: "Foundation", time: "2 weeks" },
  { id: 2, name: "Intermediate", desc: "Technique", time: "3 weeks" },
  { id: 3, name: "Advanced", desc: "Artistry", time: "4 weeks" },
  { id: 4, name: "Professional", desc: "Career", time: "Ongoing" }
];

const SkillTree = ({ currentLevel = 1 }) => {
  return (
    <div className="py-12">
      <h2 className="text-3xl font-bold mb-8 text-center">Your Learning Path</h2>
      <div className="relative flex justify-between items-center max-w-4xl mx-auto px-4">
        {/* Connecting Line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -z-10 transform -translate-y-1/2 rounded-full" />
        <div 
          className="absolute top-1/2 left-0 h-1 bg-[#FF3B30] -z-10 transform -translate-y-1/2 rounded-full transition-all duration-1000"
          style={{ width: `${((currentLevel - 1) / (levels.length - 1)) * 100}%` }}
        />

        {levels.map((level) => {
          const isCompleted = level.id < currentLevel;
          const isCurrent = level.id === currentLevel;
          const isLocked = level.id > currentLevel;

          return (
            <div key={level.id} className="relative group">
              <div 
                className={`w-16 h-16 rounded-full flex items-center justify-center border-4 transition-all duration-300 z-10 bg-black ${
                  isCompleted ? 'border-[#FF3B30] text-[#FF3B30]' :
                  isCurrent ? 'border-[#FF3B30] text-white shadow-[0_0_20px_#FF3B30]' :
                  'border-white/10 text-gray-600'
                }`}
              >
                {isCompleted ? <CheckCircle className="w-8 h-8" /> : 
                 isLocked ? <Lock className="w-6 h-6" /> : 
                 <Unlock className="w-6 h-6 animate-pulse" />}
              </div>
              
              <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-center w-32">
                <h3 className={`font-bold text-sm ${isLocked ? 'text-gray-500' : 'text-white'}`}>{level.name}</h3>
                <p className="text-xs text-gray-400">{level.desc}</p>
                <span className="text-[10px] text-[#FF3B30] uppercase tracking-wider block mt-1">{level.time}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillTree;
