import React, { useState } from 'react';
import { HelpCircle, RefreshCw } from 'lucide-react';

const questions = [
  {
    id: 1,
    text: "What catches your eye first?",
    options: [
      { text: "Dramatic lighting and shadows", type: "Studio" },
      { text: "A fleeting, candid moment", type: "Street" },
      { text: "Epic mountain ranges", type: "Landscape" },
      { text: "Tiny details in a flower", type: "Macro" }
    ]
  },
  {
    id: 2,
    text: "How do you prefer to work?",
    options: [
      { text: "Total control over every pixel", type: "Studio" },
      { text: "Reacting to the chaos around me", type: "Street" },
      { text: "Patiently waiting for the perfect light", type: "Landscape" },
      { text: "Methodical, precise focus", type: "Macro" }
    ]
  },
  {
    id: 3,
    text: "Pick a gear setup:",
    options: [
      { text: "Lights, stands, modifiers", type: "Studio" },
      { text: "One small camera, one lens", type: "Street" },
      { text: "Tripod, filters, wide angle", type: "Landscape" },
      { text: "Tripod, macro lens, ring light", type: "Macro" }
    ]
  },
  {
    id: 4,
    text: "What's your ideal editing session?",
    options: [
      { text: "High-end skin retouching", type: "Studio" },
      { text: "High contrast B&W conversion", type: "Street" },
      { text: "Blending exposures for dynamic range", type: "Landscape" },
      { text: "Focus stacking multiple images", type: "Macro" }
    ]
  },
  {
    id: 5,
    text: "Your dream destination?",
    options: [
      { text: "A high-tech NYC loft studio", type: "Studio" },
      { text: "Tokyo streets at midnight", type: "Street" },
      { text: "Iceland's black sand beaches", type: "Landscape" },
      { text: "The Amazon rainforest floor", type: "Macro" }
    ]
  }
];

const StyleQuiz = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState({ Studio: 0, Street: 0, Landscape: 0, Macro: 0 });
  const [result, setResult] = useState(null);

  const handleAnswer = (type) => {
    const newScores = { ...scores, [type]: scores[type] + 1 };
    setScores(newScores);
    
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      // Calculate winner
      const winner = Object.keys(newScores).reduce((a, b) => newScores[a] > newScores[b] ? a : b);
      setResult(winner);
    }
  };

  const reset = () => {
    setCurrentQ(0);
    setScores({ Studio: 0, Street: 0, Landscape: 0, Macro: 0 });
    setResult(null);
  };

  return (
    <div className="max-w-2xl mx-auto bg-card p-8 rounded-xl border border-white/10 text-center">
      <h2 className="text-2xl font-bold mb-6 flex items-center justify-center gap-2">
        <HelpCircle className="text-primary" /> Discover Your Style
      </h2>

      {!result ? (
        <div className="animate-fadeIn">
          <div className="mb-4 flex justify-between text-xs text-muted-foreground">
            <span>Question {currentQ + 1} of {questions.length}</span>
            <span>{Math.round(((currentQ) / questions.length) * 100)}%</span>
          </div>
          <div className="h-1 bg-white/10 rounded-full mb-8">
            <div className="h-full bg-primary transition-all" style={{ width: `${((currentQ) / questions.length) * 100}%` }} />
          </div>

          <h3 className="text-xl font-medium mb-8">{questions[currentQ].text}</h3>

          <div className="grid gap-4">
            {questions[currentQ].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option.type)}
                className="p-4 rounded-lg bg-white/5 hover:bg-primary/20 hover:border-primary/50 border border-transparent transition-all text-left"
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="animate-fadeInUp">
          <h3 className="text-muted-foreground mb-2">You are a</h3>
          <h1 className="text-4xl font-bold text-primary mb-6">{result} Photographer</h1>
          <p className="text-gray-300 mb-8">
            {result === "Studio" && "You love control and perfection. You shape light to your will."}
            {result === "Street" && "You are an observer of life. You find beauty in the chaos."}
            {result === "Landscape" && "You seek the sublime in nature. Patience is your virtue."}
            {result === "Macro" && "You see the world in details others miss. Small is beautiful."}
          </p>
          <button onClick={reset} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white">
            <RefreshCw className="h-4 w-4" /> Retake Quiz
          </button>
        </div>
      )}
    </div>
  );
};

export default StyleQuiz;
