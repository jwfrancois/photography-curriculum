import React, { useState } from 'react';
import { CheckCircle, Circle, ChevronDown, ChevronUp, Clock, Lightbulb, Target } from 'lucide-react';

const LessonCard = ({ lesson, isCompleted, onToggleComplete }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`border rounded-lg mb-4 overflow-hidden transition-all duration-300 ${isCompleted ? 'border-primary/30 bg-primary/5' : 'border-white/10 bg-card'}`}>
      {/* Card Header */}
      <div 
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleComplete(lesson.id);
            }}
            className={`flex-shrink-0 transition-colors ${isCompleted ? 'text-primary' : 'text-gray-500 hover:text-gray-400'}`}
          >
            {isCompleted ? <CheckCircle className="h-6 w-6" /> : <Circle className="h-6 w-6" />}
          </button>
          
          <div>
            <h3 className={`font-semibold text-lg ${isCompleted ? 'text-gray-300 line-through' : 'text-white'}`}>
              {lesson.id}. {lesson.title}
            </h3>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>{lesson.duration}</span>
            </div>
          </div>
        </div>

        <button className="text-gray-400">
          {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </button>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-white/10 bg-black/30 p-4 md:p-6 animate-accordion-down">
          {/* Video */}
          <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-black mb-6 shadow-lg border border-white/10">
            <iframe
              width="100%"
              height="100%"
              src={lesson.video}
              title={lesson.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          {/* Objectives */}
          <div className="mb-6">
            <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary mb-3">
              <Target className="h-4 w-4" /> Learning Objectives
            </h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {lesson.objectives.map((obj, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  {obj}
                </li>
              ))}
            </ul>
          </div>

          {/* Educational Content */}
          <div 
            className="prose prose-invert prose-sm max-w-none mb-6 text-gray-300"
            dangerouslySetInnerHTML={{ __html: lesson.content }}
          />

          {/* Assignment & Pro Tip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <h4 className="font-bold text-white mb-2">Practical Assignment</h4>
              <p className="text-sm text-gray-400">{lesson.assignment}</p>
            </div>
            
            <div className="bg-primary/10 rounded-lg p-4 border border-primary/20">
              <h4 className="flex items-center gap-2 font-bold text-primary mb-2">
                <Lightbulb className="h-4 w-4" /> Pro Tip
              </h4>
              <p className="text-sm text-gray-300 italic">"{lesson.proTip}"</p>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex justify-end">
            <button
              onClick={() => onToggleComplete(lesson.id)}
              className={`px-6 py-2 rounded-md font-medium text-sm transition-all ${
                isCompleted 
                  ? 'bg-transparent border border-white/20 text-gray-400 hover:bg-white/5' 
                  : 'bg-primary text-white hover:bg-primary/90'
              }`}
            >
              {isCompleted ? 'Mark as Incomplete' : 'Mark Lesson Complete'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LessonCard;
