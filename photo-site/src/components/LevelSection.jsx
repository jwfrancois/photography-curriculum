import React from 'react';
import LessonCard from './LessonCard';
import { Trophy } from 'lucide-react';

const LevelSection = ({ levelData, completedLessonIds, toggleLessonComplete }) => {
  const totalLessons = levelData.lessons.length;
  const completedCount = levelData.lessons.filter(l => completedLessonIds.includes(l.id)).length;
  const progress = Math.round((completedCount / totalLessons) * 100);

  return (
    <div className="mb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">{levelData.level} Level</h2>
          <p className="text-gray-400 max-w-xl">{levelData.description}</p>
        </div>
        
        <div className="w-full md:w-64">
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>{progress}% Complete</span>
            <span>{completedCount}/{totalLessons} Lessons</span>
          </div>
          <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {levelData.lessons.map(lesson => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            isCompleted={completedLessonIds.includes(lesson.id)}
            onToggleComplete={toggleLessonComplete}
          />
        ))}
      </div>

      {progress === 100 && (
        <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-center gap-4 animate-fadeIn">
          <div className="bg-yellow-500/20 p-2 rounded-full">
            <Trophy className="h-6 w-6 text-yellow-500" />
          </div>
          <div>
            <h3 className="font-bold text-yellow-500">Level Mastered!</h3>
            <p className="text-sm text-yellow-200/70">You've completed all lessons in the {levelData.level} curriculum.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LevelSection;
