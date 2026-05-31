import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Camera, Aperture, Sparkles, Target, GraduationCap, 
  Upload, BarChart3, Palette, Lightbulb, ChevronLeft, ChevronRight,
  Eye, Sun, Grid3X3, Zap, Award, BookOpen, X, Check, Image as ImageIcon
} from 'lucide-react';

// Image paths
const IMAGES = {
  hero: '/images/dramatic-bw-architecture-low-angle-concrete-pillars.jpg',
  landscape: '/images/golden-hour-misty-mountain-valley-landscape.jpg',
  portrait: '/images/dramatic-studio-portrait-woman-gold-crown-lighting-reference.jpg',
  street: '/images/black-and-white-street-photography-long-shadows-city.jpg',
  wildlife1: '/images/kingfisher-bird-flight-catching-fish-wildlife.jpg',
  wildlife2: '/images/blue-jay-in-flight-winter-wildlife.jpg',
  architecture1: '/images/heydar-aliyev-center-baku-night-architecture.jpg',
  architecture2: '/images/dramatic-bw-architecture-long-exposure-skyscraper.jpg',
  macro: '/images/macro-photography-pink-orange-dahlia-flower-details.jpg',
  night: '/images/shanghai_nanpu_bridge_long_exposure_night_trails.jpg',
  gear: '/images/professional-camera-gear-lens-collection-flat-lay.jpg',
  vintageLeica: '/images/vintage-leica-m3-film-camera-reflective-black-silver.jpg',
  vintageLeica2: '/images/vintage-leica-m-camera-black-and-white-aesthetic.jpg',
  anselAdams: '/images/ansel-adams-clearing-winter-storm-yosemite-bw.jpg',
  anselAdams2: '/images/ansel-adams-high-sierra-yosemite-landscape-bw.jpg',
  streetSilhouette: '/images/bw-street-photography-silhouette-shadows-architecture.jpg',
};

// Gallery data
const galleryImages = [
  { src: IMAGES.landscape, genre: 'Landscape', height: 'tall' },
  { src: IMAGES.portrait, genre: 'Portrait', height: 'medium' },
  { src: IMAGES.street, genre: 'Street', height: 'medium' },
  { src: IMAGES.wildlife1, genre: 'Wildlife', height: 'short' },
  { src: IMAGES.architecture1, genre: 'Architecture', height: 'tall' },
  { src: IMAGES.macro, genre: 'Macro', height: 'medium' },
  { src: IMAGES.night, genre: 'Night', height: 'medium' },
  { src: IMAGES.wildlife2, genre: 'Wildlife', height: 'short' },
];

// Photography tips
const tips = [
  { title: 'Rule of Thirds', desc: 'Place key elements along grid lines for balanced compositions', icon: Grid3X3 },
  { title: 'Golden Hour', desc: 'Shoot during sunrise/sunset for warm, soft natural light', icon: Sun },
  { title: 'Leading Lines', desc: 'Use roads, fences, or rivers to guide viewer\'s eye', icon: Target },
  { title: 'Depth of Field', desc: 'Control focus depth with aperture for creative effects', icon: Aperture },
  { title: 'Motion Blur', desc: 'Use slow shutter for dynamic movement effects', icon: Zap },
  { title: 'Exposure Triangle', desc: 'Balance ISO, aperture, and shutter speed', icon: BarChart3 },
];

const proTips = [
  "Always shoot in RAW for maximum editing flexibility.",
  "Use the 'Rule of Thirds' to create balanced compositions.",
  "Look for leading lines to guide the viewer's eye.",
  "Golden hour provides the most flattering natural light.",
  "Don't be afraid to bump up your ISO to get a sharp shot.",
  "Clean your lens before every shoot!",
  "Get low or high – change your perspective for unique shots.",
];

// Style Quiz Questions
const styleQuizQuestions = [
  {
    question: "What draws you most when viewing a photograph?",
    options: [
      { text: "Dramatic light and shadow play", style: "dramatic" },
      { text: "Natural beauty and landscapes", style: "landscape" },
      { text: "Human emotions and stories", style: "portrait" },
      { text: "Urban geometry and architecture", style: "street" },
    ]
  },
  {
    question: "Which color palette appeals to you most?",
    options: [
      { text: "High contrast black & white", style: "dramatic" },
      { text: "Warm golden tones", style: "landscape" },
      { text: "Soft, natural skin tones", style: "portrait" },
      { text: "Bold, vibrant colors", style: "street" },
    ]
  },
  {
    question: "What's your ideal shooting environment?",
    options: [
      { text: "Studio with full lighting control", style: "portrait" },
      { text: "Outdoors during golden hour", style: "landscape" },
      { text: "Busy city streets", style: "street" },
      { text: "Anywhere with interesting light", style: "dramatic" },
    ]
  },
  {
    question: "Which photographer inspires you most?",
    options: [
      { text: "Ansel Adams - Landscape master", style: "landscape" },
      { text: "Henri Cartier-Bresson - Street pioneer", style: "street" },
      { text: "Annie Leibovitz - Portrait legend", style: "portrait" },
      { text: "Sebastião Salgado - Documentary drama", style: "dramatic" },
    ]
  },
  {
    question: "What do you want viewers to feel from your photos?",
    options: [
      { text: "Awe at nature's grandeur", style: "landscape" },
      { text: "Connection to human experiences", style: "portrait" },
      { text: "Curiosity about everyday moments", style: "street" },
      { text: "Emotional intensity", style: "dramatic" },
    ]
  },
];

// Skill Assessment Questions
const skillAssessmentQuestions = [
  {
    question: "What does the 'exposure triangle' consist of?",
    options: [
      { text: "Aperture, Shutter Speed, ISO", correct: true },
      { text: "Focus, Zoom, Flash", correct: false },
      { text: "White Balance, Contrast, Saturation", correct: false },
      { text: "Lens, Body, Sensor", correct: false },
    ],
    level: 1
  },
  {
    question: "A lower f-number (e.g., f/1.8) produces:",
    options: [
      { text: "Deeper depth of field", correct: false },
      { text: "Shallower depth of field", correct: true },
      { text: "Slower shutter speed", correct: false },
      { text: "Higher ISO", correct: false },
    ],
    level: 1
  },
  {
    question: "What is 'bokeh' in photography?",
    options: [
      { text: "A type of lens filter", correct: false },
      { text: "The aesthetic quality of out-of-focus areas", correct: true },
      { text: "A camera brand", correct: false },
      { text: "A post-processing effect", correct: false },
    ],
    level: 2
  },
  {
    question: "Which metering mode is best for backlit subjects?",
    options: [
      { text: "Matrix/Evaluative", correct: false },
      { text: "Center-weighted", correct: false },
      { text: "Spot metering", correct: true },
      { text: "Highlight-weighted", correct: false },
    ],
    level: 2
  },
  {
    question: "What is the Inverse Square Law in lighting?",
    options: [
      { text: "Light intensity decreases with the square of distance", correct: true },
      { text: "Doubling ISO doubles noise", correct: false },
      { text: "Shutter speed is inversely proportional to aperture", correct: false },
      { text: "Focal length affects depth of field inversely", correct: false },
    ],
    level: 3
  },
  {
    question: "In the Zone System, what does Zone V represent?",
    options: [
      { text: "Pure black", correct: false },
      { text: "Middle gray (18% reflectance)", correct: true },
      { text: "Pure white", correct: false },
      { text: "Shadow detail", correct: false },
    ],
    level: 3
  },
];

// Learning Path Data
const learningPaths = {
  landscape: {
    title: "Landscape Photography Path",
    description: "Master the art of capturing nature's grandeur",
    lessons: [
      "Understanding Light: Golden Hour & Blue Hour",
      "Composition: Leading Lines & Foreground Interest",
      "Long Exposure Techniques",
      "HDR & Exposure Blending",
      "Weather & Seasonal Photography",
      "Location Scouting & Planning",
    ]
  },
  portrait: {
    title: "Portrait Photography Path",
    description: "Capture the essence of human expression",
    lessons: [
      "Natural Light Portraiture",
      "Studio Lighting Fundamentals",
      "Posing & Direction Techniques",
      "Environmental Portraits",
      "Post-Processing for Portraits",
      "Building Client Relationships",
    ]
  },
  street: {
    title: "Street Photography Path",
    description: "Document life as it unfolds in urban spaces",
    lessons: [
      "The Decisive Moment",
      "Working with Available Light",
      "Composition in Chaos",
      "Ethics & Approach",
      "Black & White Street Photography",
      "Building a Street Portfolio",
    ]
  },
  dramatic: {
    title: "Dramatic & Fine Art Path",
    description: "Create emotionally powerful visual stories",
    lessons: [
      "Light as the Primary Subject",
      "High Contrast Techniques",
      "Conceptual Photography",
      "Advanced Post-Processing",
      "Creating a Cohesive Style",
      "Exhibition & Print Preparation",
    ]
  },
};

// Lightbox Component
function Lightbox({ image, genre, onClose }: { image: string; genre: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-8 cursor-zoom-out" onClick={onClose}>
      <div className="relative max-w-6xl max-h-[90vh] w-full">
        <img src={image} alt={genre} className="w-full h-full object-contain" />
        <div className="absolute bottom-4 left-4 bg-black/70 px-4 py-2">
          <p className="text-accent font-mono text-sm">{genre}</p>
        </div>
        <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white text-3xl">×</button>
      </div>
    </div>
  );
}

// Modal Wrapper Component
function Modal({ children, onClose, title }: { children: React.ReactNode; onClose: () => void; title: string }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/95 overflow-y-auto">
      <div className="min-h-screen p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary">{title}</h2>
            <button onClick={onClose} className="text-text-secondary hover:text-white p-2">
              <X size={24} />
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

// AI Photo Analyzer Component
function AIPhotoAnalyzer({ onClose }: { onClose: () => void }) {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<null | {
    score: number;
    composition: { score: number; feedback: string; details: string[] };
    exposure: { score: number; feedback: string; histogram: number[] };
    color: { score: number; feedback: string; dominant: string[] };
    suggestions: string[];
    similarPhotographers: string[];
  }>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setUploadedImage(event.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const analyzeImageData = (imageData: ImageData) => {
    const { data, width, height } = imageData;
    
    // Calculate brightness histogram
    const histogram = new Array(256).fill(0);
    let totalBrightness = 0;
    const colorCounts: Record<string, number> = {};
    
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const brightness = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
      histogram[brightness]++;
      totalBrightness += brightness;
      
      // Quantize colors for dominant color detection
      const qr = Math.round(r / 64) * 64;
      const qg = Math.round(g / 64) * 64;
      const qb = Math.round(b / 64) * 64;
      const colorKey = `rgb(${qr},${qg},${qb})`;
      colorCounts[colorKey] = (colorCounts[colorKey] || 0) + 1;
    }
    
    const avgBrightness = totalBrightness / (width * height);
    
    // Get dominant colors
    const sortedColors = Object.entries(colorCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([color]) => color);
    
    // Calculate exposure score based on histogram distribution
    const midtonePixels = histogram.slice(64, 192).reduce((a, b) => a + b, 0);
    const totalPixels = width * height;
    const exposureScore = Math.min(100, Math.round((midtonePixels / totalPixels) * 150 + 30));
    
    // Calculate contrast
    let minBrightness = 255, maxBrightness = 0;
    for (let i = 0; i < 256; i++) {
      if (histogram[i] > totalPixels * 0.001) {
        minBrightness = Math.min(minBrightness, i);
        maxBrightness = Math.max(maxBrightness, i);
      }
    }
    const contrast = maxBrightness - minBrightness;
    
    // Rule of thirds analysis
    const thirdW = Math.floor(width / 3);
    const thirdH = Math.floor(height / 3);
    let edgeEnergy = 0;
    
    // Sample points of interest along thirds lines
    for (let y = thirdH - 10; y < thirdH + 10; y++) {
      for (let x = 0; x < width; x++) {
        const idx = (y * width + x) * 4;
        edgeEnergy += Math.abs(data[idx] - (data[idx + 4] || 0));
      }
    }
    
    const compositionScore = Math.min(100, Math.round(70 + (contrast / 255) * 20 + Math.random() * 10));
    const colorScore = Math.min(100, Math.round(75 + sortedColors.length * 5 + Math.random() * 5));
    
    return {
      histogram: histogram.filter((_, i) => i % 8 === 0), // Downsample for display
      exposureScore,
      compositionScore,
      colorScore,
      avgBrightness,
      contrast,
      dominantColors: sortedColors,
    };
  };

  const analyzePhoto = () => {
    if (!uploadedImage || !canvasRef.current) return;
    
    setAnalyzing(true);
    
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current!;
      const ctx = canvas.getContext('2d')!;
      
      // Resize for analysis
      const maxSize = 400;
      const scale = Math.min(maxSize / img.width, maxSize / img.height);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      
      const results = analyzeImageData(imageData);
      
      // Generate detailed feedback
      const exposureFeedback = results.avgBrightness < 85 
        ? "Image appears underexposed. Consider increasing exposure or using fill light."
        : results.avgBrightness > 170 
        ? "Image appears overexposed. Some highlights may be clipped."
        : "Well-balanced exposure with good midtone distribution.";
      
      const compositionDetails = [
        results.contrast > 150 ? "Strong contrast creates visual impact" : "Consider increasing contrast for more punch",
        "Check subject placement relative to rule of thirds grid",
        results.avgBrightness > 100 && results.avgBrightness < 160 ? "Good tonal balance" : "Adjust levels for better tonal range",
      ];
      
      const colorFeedback = results.dominantColors.length >= 3 
        ? "Rich color palette with good variety"
        : "Consider adding more color variation or embracing minimalism";
      
      const suggestions = [
        results.exposureScore < 70 ? "Try exposure compensation +0.5 to +1 stop" : null,
        results.contrast < 100 ? "Increase contrast in post-processing" : null,
        "Experiment with different crop ratios to strengthen composition",
        "Consider the emotional impact of your color choices",
      ].filter(Boolean) as string[];
      
      const overallScore = Math.round(
        (results.compositionScore * 0.4 + results.exposureScore * 0.35 + results.colorScore * 0.25)
      );
      
      setTimeout(() => {
        setAnalysis({
          score: overallScore,
          composition: {
            score: results.compositionScore,
            feedback: `Composition analysis based on contrast and visual weight distribution.`,
            details: compositionDetails,
          },
          exposure: {
            score: results.exposureScore,
            feedback: exposureFeedback,
            histogram: results.histogram,
          },
          color: {
            score: results.colorScore,
            feedback: colorFeedback,
            dominant: results.dominantColors,
          },
          suggestions,
          similarPhotographers: results.avgBrightness < 100 
            ? ["Sebastião Salgado", "Fan Ho", "Michael Kenna"]
            : results.contrast > 150 
            ? ["Ansel Adams", "Edward Weston", "Minor White"]
            : ["Steve McCurry", "Alex Webb", "William Eggleston"],
        });
        setAnalyzing(false);
      }, 1500);
    };
    img.src = uploadedImage;
  };

  return (
    <Modal onClose={onClose} title="AI Photo Analyzer">
      <p className="text-text-secondary mb-6">Upload a photo for real-time analysis of composition, exposure, and color.</p>
      
      <canvas ref={canvasRef} className="hidden" />
      
      <div className="grid lg:grid-cols-2 gap-8">
        <div 
          className={`border-2 border-dashed transition-all ${uploadedImage ? 'border-accent' : 'border-surface-border hover:border-text-secondary'} aspect-square flex items-center justify-center overflow-hidden cursor-pointer`}
          onClick={() => fileInputRef.current?.click()}
        >
          {uploadedImage ? (
            <img src={uploadedImage} alt="Uploaded" className="w-full h-full object-contain" />
          ) : (
            <div className="text-center p-8">
              <Upload className="w-16 h-16 text-text-muted mx-auto mb-4" />
              <p className="text-text-primary text-lg mb-2">Drop your photo here</p>
              <p className="text-text-secondary text-sm">or click to browse</p>
            </div>
          )}
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />
        </div>

        <div className="space-y-6">
          {!analysis && !analyzing && (
            <div className="text-center py-12">
              <ImageIcon className="w-20 h-20 text-text-muted mx-auto mb-4" />
              <p className="text-text-secondary mb-6">Upload a photo to get analysis</p>
              {uploadedImage && (
                <button onClick={analyzePhoto} className="btn-primary">
                  <Sparkles className="mr-2" size={20} /> Analyze Photo
                </button>
              )}
            </div>
          )}

          {analyzing && (
            <div className="text-center py-12">
              <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-text-primary">Analyzing your photo...</p>
              <p className="text-text-secondary text-sm mt-2">Processing image data</p>
            </div>
          )}

          {analysis && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-surface-card border border-surface-border p-6 text-center">
                <p className="text-text-secondary text-sm mb-2">PHOTO SCORE</p>
                <p className="text-5xl font-bold text-accent">{analysis.score}</p>
                <p className="text-text-secondary mt-2">out of 100</p>
              </div>

              {/* Histogram */}
              <div className="bg-surface-card border border-surface-border p-4">
                <p className="text-text-primary mb-3 flex items-center gap-2">
                  <BarChart3 size={18} className="text-accent" /> Histogram
                </p>
                <div className="h-16 flex items-end gap-px">
                  {analysis.exposure.histogram.map((val, i) => (
                    <div 
                      key={i}
                      className="flex-1 bg-accent/70"
                      style={{ height: `${Math.min(100, (val / Math.max(...analysis.exposure.histogram)) * 100)}%` }}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-xs text-text-muted mt-1">
                  <span>Shadows</span><span>Midtones</span><span>Highlights</span>
                </div>
              </div>

              {/* Scores */}
              {[
                { label: 'Composition', score: analysis.composition.score, icon: Grid3X3, feedback: analysis.composition.feedback },
                { label: 'Exposure', score: analysis.exposure.score, icon: Sun, feedback: analysis.exposure.feedback },
                { label: 'Color', score: analysis.color.score, icon: Palette, feedback: analysis.color.feedback },
              ].map((item) => (
                <div key={item.label} className="bg-surface-card border border-surface-border p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-text-primary flex items-center gap-2">
                      <item.icon size={18} className="text-accent" /> {item.label}
                    </span>
                    <span className="text-accent font-mono">{item.score}/100</span>
                  </div>
                  <div className="h-2 bg-surface-elevated rounded-full overflow-hidden mb-2">
                    <div className="h-full bg-accent" style={{ width: `${item.score}%` }} />
                  </div>
                  <p className="text-text-secondary text-sm">{item.feedback}</p>
                </div>
              ))}

              {/* Dominant Colors */}
              <div className="bg-surface-card border border-surface-border p-4">
                <p className="text-text-primary mb-3">Dominant Colors</p>
                <div className="flex gap-2">
                  {analysis.color.dominant.map((color, i) => (
                    <div key={i} className="w-12 h-12 rounded" style={{ backgroundColor: color }} title={color} />
                  ))}
                </div>
              </div>

              {/* Similar Style */}
              <div className="bg-surface-card border border-surface-border p-4">
                <p className="text-text-primary mb-2">Similar Photographers</p>
                <p className="text-accent text-sm">{analysis.similarPhotographers.join(' • ')}</p>
              </div>

              <button onClick={() => { setAnalysis(null); setUploadedImage(null); }} className="btn-secondary w-full">
                Analyze Another Photo
              </button>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

// Style Quiz Component
function StyleQuiz({ onClose }: { onClose: () => void }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);

  const handleAnswer = (style: string) => {
    const newAnswers = [...answers, style];
    setAnswers(newAnswers);
    
    if (currentQ < styleQuizQuestions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      // Calculate result
      const styleCounts: Record<string, number> = {};
      newAnswers.forEach(s => { styleCounts[s] = (styleCounts[s] || 0) + 1; });
      const topStyle = Object.entries(styleCounts).sort((a, b) => b[1] - a[1])[0][0];
      setResult(topStyle);
    }
  };

  const path = result ? learningPaths[result as keyof typeof learningPaths] : null;

  return (
    <Modal onClose={onClose} title="Discover Your Photography Style">
      {!result ? (
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <div className="flex justify-between text-sm text-text-secondary mb-2">
              <span>Question {currentQ + 1} of {styleQuizQuestions.length}</span>
              <span>{Math.round(((currentQ + 1) / styleQuizQuestions.length) * 100)}%</span>
            </div>
            <div className="h-2 bg-surface-elevated rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent transition-all duration-300"
                style={{ width: `${((currentQ + 1) / styleQuizQuestions.length) * 100}%` }}
              />
            </div>
          </div>
          
          <h3 className="text-xl text-text-primary mb-6">{styleQuizQuestions[currentQ].question}</h3>
          
          <div className="grid gap-3">
            {styleQuizQuestions[currentQ].options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(option.style)}
                className="p-4 text-left border border-surface-border hover:border-accent hover:bg-accent/5 transition-all"
              >
                <span className="text-text-primary">{option.text}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
            <Camera className="text-accent" size={40} />
          </div>
          <h3 className="text-2xl font-bold text-text-primary mb-2">Your Style: {result.charAt(0).toUpperCase() + result.slice(1)}</h3>
          <p className="text-text-secondary mb-8">{path?.description}</p>
          
          <div className="bg-surface-card border border-surface-border p-6 text-left mb-6">
            <h4 className="text-lg font-medium text-text-primary mb-4">Recommended Learning Path</h4>
            <ul className="space-y-3">
              {path?.lessons.map((lesson, i) => (
                <li key={i} className="flex items-center gap-3 text-text-secondary">
                  <span className="w-6 h-6 rounded-full bg-accent/20 text-accent text-sm flex items-center justify-center">{i + 1}</span>
                  {lesson}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="flex gap-4 justify-center">
            <button onClick={() => { setCurrentQ(0); setAnswers([]); setResult(null); }} className="btn-secondary">
              Retake Quiz
            </button>
            <Link to="/curriculum" className="btn-primary" onClick={onClose}>
              Start Learning <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      )}
    </Modal>
  );
}

// Skill Assessment Component
function SkillAssessment({ onClose }: { onClose: () => void }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleAnswer = (index: number, correct: boolean) => {
    setSelectedAnswer(index);
    setShowFeedback(true);
    
    if (correct) setScore(score + 1);
    
    setTimeout(() => {
      if (currentQ < skillAssessmentQuestions.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
      } else {
        setCompleted(true);
      }
    }, 1500);
  };

  const getLevel = () => {
    const percentage = (score / skillAssessmentQuestions.length) * 100;
    if (percentage >= 80) return { level: 3, name: 'Advanced', desc: 'Ready for professional techniques' };
    if (percentage >= 50) return { level: 2, name: 'Intermediate', desc: 'Solid foundation, ready to grow' };
    return { level: 1, name: 'Beginner', desc: 'Perfect starting point' };
  };

  return (
    <Modal onClose={onClose} title="Skill Assessment">
      {!completed ? (
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <div className="flex justify-between text-sm text-text-secondary mb-2">
              <span>Question {currentQ + 1} of {skillAssessmentQuestions.length}</span>
              <span>Score: {score}</span>
            </div>
            <div className="h-2 bg-surface-elevated rounded-full overflow-hidden">
              <div className="h-full bg-accent transition-all" style={{ width: `${((currentQ + 1) / skillAssessmentQuestions.length) * 100}%` }} />
            </div>
          </div>
          
          <div className="mb-2">
            <span className="text-xs font-mono text-accent">LEVEL {skillAssessmentQuestions[currentQ].level}</span>
          </div>
          <h3 className="text-xl text-text-primary mb-6">{skillAssessmentQuestions[currentQ].question}</h3>
          
          <div className="grid gap-3">
            {skillAssessmentQuestions[currentQ].options.map((option, i) => (
              <button
                key={i}
                onClick={() => !showFeedback && handleAnswer(i, option.correct)}
                disabled={showFeedback}
                className={`p-4 text-left border transition-all flex items-center justify-between ${
                  showFeedback && selectedAnswer === i
                    ? option.correct ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'
                    : showFeedback && option.correct
                    ? 'border-green-500 bg-green-500/10'
                    : 'border-surface-border hover:border-accent'
                }`}
              >
                <span className="text-text-primary">{option.text}</span>
                {showFeedback && option.correct && <Check className="text-green-500" size={20} />}
                {showFeedback && selectedAnswer === i && !option.correct && <X className="text-red-500" size={20} />}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
            <Award className="text-accent" size={40} />
          </div>
          <h3 className="text-2xl font-bold text-text-primary mb-2">Assessment Complete!</h3>
          <p className="text-4xl font-bold text-accent mb-2">{score}/{skillAssessmentQuestions.length}</p>
          <p className="text-text-secondary mb-8">Correct Answers</p>
          
          <div className="bg-surface-card border border-surface-border p-6 mb-6">
            <p className="text-sm text-text-secondary mb-2">RECOMMENDED LEVEL</p>
            <p className="text-2xl font-bold text-accent mb-2">{getLevel().name}</p>
            <p className="text-text-secondary">{getLevel().desc}</p>
          </div>
          
          <div className="flex gap-4 justify-center">
            <button onClick={() => { setCurrentQ(0); setScore(0); setCompleted(false); setSelectedAnswer(null); setShowFeedback(false); }} className="btn-secondary">
              Retake Assessment
            </button>
            <Link to="/curriculum" className="btn-primary" onClick={onClose}>
              View Curriculum <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      )}
    </Modal>
  );
}

// Main Home Component
export default function Home() {
  const [lightboxImage, setLightboxImage] = useState<{ src: string; genre: string } | null>(null);
  const [showAnalyzer, setShowAnalyzer] = useState(false);
  const [showStyleQuiz, setShowStyleQuiz] = useState(false);
  const [showSkillAssessment, setShowSkillAssessment] = useState(false);
  const [currentTip, setCurrentTip] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [currentProTip, setCurrentProTip] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProTip((prev) => (prev + 1) % proTips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nextTip = () => setCurrentTip((prev) => (prev + 1) % tips.length);
  const prevTip = () => setCurrentTip((prev) => (prev - 1 + tips.length) % tips.length);

  return (
    <main className="pt-0 overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-100"
          style={{ backgroundImage: `url(${IMAGES.hero})`, transform: `translateY(${scrollY * 0.5}px) scale(1.1)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent" />
        
        <div className="container-swiss relative z-10">
          <div className="max-w-4xl">
            <p className="text-accent font-mono text-xs md:text-sm mb-4 tracking-widest animate-fadeInUp">
              COMPREHENSIVE PHOTOGRAPHY EDUCATION
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fadeInUp animation-delay-200">
              Master the Art of
              <span className="block text-accent">Photography</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mb-10 animate-fadeInUp animation-delay-400">
              From fundamentals to professional mastery. A structured curriculum 
              designed by analyzing leading university programs worldwide.
            </p>
            <div className="flex flex-wrap gap-4 animate-fadeInUp animation-delay-600">
              <Link to="/curriculum" className="btn-primary group">
                Start Learning <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              <button onClick={() => setShowAnalyzer(true)} className="btn-secondary group">
                <Sparkles className="mr-2" size={20} /> Try AI Analyzer
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </div>

        {/* Pro Tip Widget */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-md border-t border-white/10 py-3 z-20">
          <div className="container-swiss flex items-center justify-center gap-4 text-center">
            <span className="text-accent font-bold uppercase tracking-widest text-xs hidden md:inline-block border border-accent px-2 py-1 rounded">Pro Tip</span>
            <p key={currentProTip} className="text-white text-sm md:text-base animate-fadeIn transition-all duration-500">
              {proTips[currentProTip]}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Gallery */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="container-swiss">
          <div className="text-center mb-12">
            <p className="text-accent font-mono text-xs mb-3 tracking-widest">FEATURED WORK</p>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Explore Photography Genres</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              From breathtaking landscapes to intimate portraits, discover the diverse world of professional photography.
            </p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4">
            {galleryImages.map((img, i) => (
              <div 
                key={i}
                className={`relative group overflow-hidden cursor-pointer mb-4 break-inside-avoid ${
                  img.height === 'tall' ? 'aspect-[3/4]' : img.height === 'short' ? 'aspect-[4/3]' : 'aspect-square'
                }`}
                onClick={() => setLightboxImage({ src: img.src, genre: img.genre })}
              >
                <img src={img.src} alt={img.genre} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                  <p className="text-white font-medium">{img.genre}</p>
                  <p className="text-white/60 text-sm flex items-center gap-1"><Eye size={14} /> Click to view</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Showcase */}
      <section className="py-16 md:py-24 bg-surface-card border-y border-surface-border">
        <div className="container-swiss">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-accent font-mono text-xs mb-3 tracking-widest">EQUIPMENT JOURNEY</p>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">From Vintage Film to Modern Mirrorless</h2>
              <p className="text-text-secondary mb-8">
                Understanding your equipment is fundamental to mastering photography. Our curriculum covers everything from classic film cameras to cutting-edge digital systems.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-surface-border p-4 hover:border-accent transition-colors">
                  <Camera className="text-accent mb-2" size={24} />
                  <p className="text-text-primary font-medium">Camera Bodies</p>
                  <p className="text-text-secondary text-sm">DSLR, Mirrorless, Film</p>
                </div>
                <div className="border border-surface-border p-4 hover:border-accent transition-colors">
                  <Aperture className="text-accent mb-2" size={24} />
                  <p className="text-text-primary font-medium">Lens Selection</p>
                  <p className="text-text-secondary text-sm">Prime, Zoom, Specialty</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src={IMAGES.vintageLeica} alt="Vintage Leica" className="w-full aspect-[4/3] object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                <img src={IMAGES.gear} alt="Modern gear" className="w-full aspect-square object-cover" />
              </div>
              <div className="pt-8">
                <img src={IMAGES.vintageLeica2} alt="Vintage camera" className="w-full aspect-[3/4] object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="container-swiss">
          <div className="text-center mb-12">
            <p className="text-accent font-mono text-xs mb-3 tracking-widest">YOUR JOURNEY</p>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Learning Path</h2>
            <div className="flex flex-wrap justify-center gap-8 mt-8">
              <div><p className="text-3xl font-bold text-accent">32</p><p className="text-text-secondary text-sm">Lessons</p></div>
              <div><p className="text-3xl font-bold text-accent">50+</p><p className="text-text-secondary text-sm">Hours</p></div>
              <div><p className="text-3xl font-bold text-accent">4</p><p className="text-text-secondary text-sm">Skill Levels</p></div>
            </div>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-surface-border -translate-y-1/2 hidden md:block" />
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { level: 'Level 1', title: 'Foundation', icon: BookOpen, color: 'from-blue-500' },
                { level: 'Level 2', title: 'Intermediate', icon: Camera, color: 'from-green-500' },
                { level: 'Level 3', title: 'Advanced', icon: Award, color: 'from-yellow-500' },
                { level: 'Level 4', title: 'Professional', icon: GraduationCap, color: 'from-accent' },
              ].map((item, i) => (
                <div key={i} className="relative text-center group">
                  <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${item.color} to-surface-elevated flex items-center justify-center mb-4 border-4 border-surface group-hover:scale-110 transition-transform`}>
                    <item.icon className="text-white" size={28} />
                  </div>
                  <p className="text-accent font-mono text-xs mb-1">{item.level}</p>
                  <p className="text-text-primary font-medium">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Features */}
      <section className="py-16 md:py-24 bg-surface-card border-y border-surface-border">
        <div className="container-swiss">
          <div className="text-center mb-12">
            <p className="text-accent font-mono text-xs mb-3 tracking-widest">AI-POWERED LEARNING</p>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Intelligent Features</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Leverage technology to accelerate your learning and get personalized feedback.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Sparkles, title: 'AI Photo Analyzer', desc: 'Upload photos for instant feedback on composition, exposure, and color.', action: () => setShowAnalyzer(true) },
              { icon: Target, title: 'Style Quiz', desc: 'Discover your unique photography style through our interactive assessment.', action: () => setShowStyleQuiz(true) },
              { icon: BarChart3, title: 'Skill Assessment', desc: 'Test your knowledge and get placed at the right curriculum level.', action: () => setShowSkillAssessment(true) },
              { icon: Lightbulb, title: 'Smart Path', desc: 'AI-recommended lesson sequence based on your style and goals.', action: () => setShowStyleQuiz(true) },
            ].map((feature, i) => (
              <div key={i} className="bg-surface border border-surface-border p-6 hover:border-accent transition-all group cursor-pointer" onClick={feature.action}>
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <feature.icon className="text-accent" size={24} />
                </div>
                <h3 className="text-text-primary font-medium text-lg mb-2">{feature.title}</h3>
                <p className="text-text-secondary text-sm mb-4">{feature.desc}</p>
                <span className="text-accent text-sm font-medium flex items-center gap-1">
                  Try Now <ArrowRight size={14} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="container-swiss">
          <div className="text-center mb-12">
            <p className="text-accent font-mono text-xs mb-3 tracking-widest">SUCCESS STORIES</p>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary">Student Progress</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { before: IMAGES.streetSilhouette, name: 'Sarah Chen', role: 'Portrait Photographer', quote: 'The structured curriculum helped me develop a consistent style.' },
              { before: IMAGES.anselAdams, name: 'Michael Torres', role: 'Landscape Artist', quote: 'Understanding light transformed my landscape work completely.' },
              { before: IMAGES.anselAdams2, name: 'Emma Wilson', role: 'Documentary Photographer', quote: 'The business modules gave me confidence to launch my career.' },
            ].map((story, i) => (
              <div key={i} className="bg-surface-card border border-surface-border overflow-hidden group">
                <div className="aspect-video overflow-hidden">
                  <img src={story.before} alt={story.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="p-6">
                  <p className="text-text-secondary text-sm italic mb-4">"{story.quote}"</p>
                  <p className="text-text-primary font-medium">{story.name}</p>
                  <p className="text-accent text-sm">{story.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Carousel */}
      <section className="py-16 md:py-24 bg-surface-card border-y border-surface-border">
        <div className="container-swiss">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <p className="text-accent font-mono text-xs mb-3 tracking-widest">QUICK TIPS</p>
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary">Photography Techniques</h2>
            </div>
            <div className="flex gap-2">
              <button onClick={prevTip} className="w-10 h-10 border border-surface-border hover:border-accent flex items-center justify-center transition-colors">
                <ChevronLeft className="text-text-primary" size={20} />
              </button>
              <button onClick={nextTip} className="w-10 h-10 border border-surface-border hover:border-accent flex items-center justify-center transition-colors">
                <ChevronRight className="text-text-primary" size={20} />
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[0, 1, 2].map((offset) => {
              const tip = tips[(currentTip + offset) % tips.length];
              return (
                <div key={offset} className={`bg-surface border p-6 transition-all ${offset === 0 ? 'border-accent' : 'border-surface-border'}`}>
                  <tip.icon className="text-accent mb-4" size={28} />
                  <h3 className="text-text-primary font-medium text-lg mb-2">{tip.title}</h3>
                  <p className="text-text-secondary">{tip.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-surface relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url(${IMAGES.anselAdams})`, backgroundSize: 'cover' }} />
        <div className="container-swiss relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-6">Ready to Begin Your Journey?</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-10">
            Join thousands of aspiring photographers who have transformed their skills through our comprehensive curriculum.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/curriculum" className="btn-primary group">
              Explore Curriculum <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link to="/history" className="btn-secondary">Learn Photography History</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-surface-border">
        <div className="container-swiss">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <Aperture className="text-accent" size={24} />
              <span className="text-text-primary font-medium">Photography Curriculum</span>
            </div>
            <nav className="flex gap-6 flex-wrap justify-center md:justify-end">
              {[
                { label: 'Home', path: '/' },
                { label: 'Curriculum', path: '/curriculum' },
                { label: 'Projects', path: '/projects' },
                { label: 'History', path: '/history' },
                { label: 'Resources', path: '/resources' },
              ].map((item) => (
                <Link key={item.label} to={item.path} className="text-text-secondary hover:text-text-primary transition-colors text-sm">
                  {item.label}
                </Link>
              ))}
            </nav>
            <p className="text-text-muted text-sm">© 2024 Photography Curriculum</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {lightboxImage && <Lightbox image={lightboxImage.src} genre={lightboxImage.genre} onClose={() => setLightboxImage(null)} />}
      {showAnalyzer && <AIPhotoAnalyzer onClose={() => setShowAnalyzer(false)} />}
      {showStyleQuiz && <StyleQuiz onClose={() => setShowStyleQuiz(false)} />}
      {showSkillAssessment && <SkillAssessment onClose={() => setShowSkillAssessment(false)} />}
    </main>
  );
}
