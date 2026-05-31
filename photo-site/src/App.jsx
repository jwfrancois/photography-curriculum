import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import LevelSection from './components/LevelSection';
import PhotoAnalyzer from './components/PhotoAnalyzer';
import StyleQuiz from './components/StyleQuiz';
import Gallery from './components/Gallery';
import Resources from './components/Resources';
import FutureSection from './components/FutureSection';
import SkillTree from './components/SkillTree';
import PhotoOfTheDay from './components/PhotoOfTheDay';
import ExposureSimulator from './components/ExposureSimulator';
import { curriculum } from './data/curriculumData';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [completedLessons, setCompletedLessons] = useState([]);

  // Load progress from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('lensmastery_progress');
    if (saved) {
      setCompletedLessons(JSON.parse(saved));
    }
  }, []);

  // Save progress
  const toggleLessonComplete = (id) => {
    const newCompleted = completedLessons.includes(id)
      ? completedLessons.filter(l => l !== id)
      : [...completedLessons, id];
    
    setCompletedLessons(newCompleted);
    localStorage.setItem('lensmastery_progress', JSON.stringify(newCompleted));
  };

  const calculateTotalProgress = () => {
    const total = curriculum.reduce((acc, level) => acc + level.lessons.length, 0);
    return Math.round((completedLessons.length / total) * 100);
  };

  const getCurrentLevel = () => {
    // Simple logic: 25% progress = level 2, 50% = level 3, etc.
    const progress = calculateTotalProgress();
    if (progress >= 75) return 4;
    if (progress >= 50) return 3;
    if (progress >= 25) return 2;
    return 1;
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-[#FF3B30] selection:text-white">
      <Header currentView={currentView} setView={setCurrentView} />

      <main className="flex-grow">
        {/* HOME VIEW */}
        {currentView === 'home' && (
          <>
            <Hero onStart={() => setCurrentView('curriculum')} />
            
            <div className="container py-20 space-y-32">
              
              {/* Progress & Skill Tree */}
              <div className="animate-fadeIn">
                <SkillTree currentLevel={getCurrentLevel()} />
                <div className="text-center mt-4">
                  <p className="text-muted-foreground">{calculateTotalProgress()}% Course Completion</p>
                </div>
              </div>

              {/* Gallery Section */}
              <div id="gallery">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-4xl font-black">Featured Gallery</h2>
                  <button 
                    onClick={() => setCurrentView('gallery')}
                    className="text-[#FF3B30] hover:text-white transition-colors font-bold"
                  >
                    View All Works
                  </button>
                </div>
                <Gallery />
              </div>

              {/* Interactive Features Grid */}
              <div className="grid lg:grid-cols-2 gap-12">
                <div className="space-y-12">
                   <div>
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      <span className="w-2 h-8 bg-[#FF3B30] rounded-full" /> 
                      Daily Inspiration
                    </h3>
                    <PhotoOfTheDay />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      <span className="w-2 h-8 bg-[#FF3B30] rounded-full" />
                      Find Your Style
                    </h3>
                    <StyleQuiz />
                  </div>
                </div>

                <div className="space-y-12">
                  <div>
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      <span className="w-2 h-8 bg-[#FF3B30] rounded-full" />
                      AI Photo Analyzer
                    </h3>
                    <PhotoAnalyzer />
                  </div>
                  <div>
                     <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      <span className="w-2 h-8 bg-[#FF3B30] rounded-full" />
                      Exposure Simulator
                    </h3>
                    <ExposureSimulator />
                  </div>
                </div>
              </div>

              {/* Future Section */}
              <FutureSection />

            </div>
          </>
        )}

        {/* CURRICULUM VIEW */}
        {currentView === 'curriculum' && (
          <div className="container py-12 animate-fadeIn">
            <h1 className="text-5xl font-black mb-4">Curriculum</h1>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl">
              A comprehensive 32-lesson journey designed to take you from amateur to professional.
            </p>
            
            {curriculum.map((level, idx) => (
              <LevelSection
                key={idx}
                levelData={level}
                completedLessonIds={completedLessons}
                toggleLessonComplete={toggleLessonComplete}
              />
            ))}
          </div>
        )}

        {/* HISTORY VIEW */}
        {currentView === 'history' && (
          <div className="container py-12 animate-fadeIn">
            <h1 className="text-4xl font-bold mb-8">Learning History</h1>
            <div className="glass-card p-8 rounded-2xl">
              {completedLessons.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500 mb-4">No lessons completed yet.</p>
                  <button 
                    onClick={() => setCurrentView('curriculum')}
                    className="px-6 py-2 bg-[#FF3B30] rounded-full font-bold hover:bg-red-600 transition-colors"
                  >
                    Start Your Journey
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {curriculum.flatMap(l => l.lessons)
                    .filter(l => completedLessons.includes(l.id))
                    .map(lesson => (
                      <div key={lesson.id} className="p-4 bg-white/5 rounded-lg border border-white/5 flex justify-between items-center group hover:bg-white/10 transition-colors">
                        <div>
                           <span className="text-xs text-gray-500 block mb-1">Lesson {lesson.id}</span>
                           <span className="font-bold text-lg">{lesson.title}</span>
                        </div>
                        <span className="text-xs text-[#FF3B30] font-bold border border-[#FF3B30]/30 bg-[#FF3B30]/10 px-3 py-1 rounded-full">
                          COMPLETED
                        </span>
                      </div>
                    ))
                  }
                </div>
              )}
            </div>
          </div>
        )}

        {/* RESOURCES VIEW */}
        {currentView === 'resources' && (
          <Resources />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
