import { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, Camera, Aperture, Sparkles, Target, GraduationCap, 
  Upload, BarChart3, Palette, Lightbulb, ChevronLeft, ChevronRight,
  Eye, Sun, Grid3X3, Zap, Award, BookOpen, X, Check, Image as ImageIcon
} from 'lucide-react';

// Image paths - Updated with external URLs
const IMAGES = {
  hero: 'https://cdn.naturettl.com/wp-content/uploads/2020/05/09102835/a-landscape-photographers-guide-to-the-golden-hour-9-1200x1200-cropped.jpg',
  landscape: 'https://i0.wp.com/digital-photography-school.com/wp-content/uploads/2023/06/golden-hour-landscape-photography-1.jpg',
  portrait: 'https://iso.500px.com/wp-content/uploads/2020/03/Alice-By-Kristina-Lang-Ree.jpeg',
  street: 'https://media.greatbigphotographyworld.com/wp-content/uploads/2022/04/city-street-in-black-and-white.jpg',
  wildlife1: 'https://amateurphotographer.com/wp-content/uploads/sites/7/2021/07/Ben-Hall_birds-in-flight.jpg',
  wildlife2: 'https://amateurphotographer.com/wp-content/uploads/sites/7/2021/07/Ben-Hall_birds-in-flight.jpg',
  architecture1: 'https://www.iphotography.com/wp-content/uploads/2021/10/architectural-photography-tutorial-2-1.jpg',
  architecture2: 'https://www.iphotography.com/wp-content/uploads/2021/10/architectural-photography-tutorial-2-1.jpg',
  macro: 'https://www.printique.com/wp-content/uploads/2019/03/dahlia-frenzy-Kathleen-Clemons.jpg',
  night: 'https://content.paulreiffer.com/wp-content/uploads/2021/10/Shanghai-Nanpu-Bridge-Over-The-Rainbow-Traffic-Long-Exposure-Iconic-Paul-Reiffer-Cityscape-Photographer-Guide-Learn-How-Tips-Tricks-Phase-One-Night-City-Top-10.jpg',
  gear: 'https://www.lightroompresets.com/cdn/shop/articles/AdobeStock_143047604_copy_1_1024x.jpg',
  vintageLeica: 'https://shootitwithfilm.com/wp-content/uploads/2024/01/Leica-M3-Review-by-Neil-Milton-on-Shoot-It-With-Film-01.jpg',
  vintageLeica2: 'https://shootitwithfilm.com/wp-content/uploads/2024/01/Leica-M3-Review-by-Neil-Milton-on-Shoot-It-With-Film-01.jpg',
  anselAdams: 'https://cdn.fstoppers.com/styles/full/s3/media/2020/05/17/why_i_still_do_not_like_the_rule_of_thirds_002.jpg',
  anselAdams2: 'https://i0.wp.com/digital-photography-school.com/wp-content/uploads/2015/05/5-aperture-example.jpg',
  streetSilhouette: 'https://media.greatbigphotographyworld.com/wp-content/uploads/2022/04/city-street-in-black-and-white.jpg',
  product: 'https://clothingphotographystudio.com/wp-content/uploads/2024/07/Clothing_and_Product_Photography_Studio_The_Psychology_of_White_Backgrounds_in_Beauty_Photography_.jpg',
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
  { src: IMAGES.product, genre: 'Product', height: 'short' },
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
      { text: "Sebastiao Salgado - Documentary drama", style: "dramatic" },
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
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-8 cursor-zoom-out animate-fadeIn" onClick={onClose}>
      <div className="relative max-w-6xl max-h-[90vh] w-full">
        <img src={image} alt={genre} className="w-full h-full object-contain" />
        <div className="absolute bottom-4 left-4 bg-black/70 px-4 py-2 rounded">
          <p className="text-orange-500 font-mono text-sm">{genre}</p>
        </div>
        <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors">
          <X size={32} />
        </button>
      </div>
    </div>
  );
}

// Modal Wrapper Component
function Modal({ children, onClose, title }: { children: React.ReactNode; onClose: () => void; title: string }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/95 overflow-y-auto animate-fadeIn">
      <div className="min-h-screen p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white">{title}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white p-2 transition-colors">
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
    
    const histogram = new Array(256).fill(0);
    let totalBrightness = 0;
    const colorCounts: Record<string, number> = {};
    
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const brightness = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
      histogram[brightness]++;
      totalBrightness += brightness;
      
      const qr = Math.round(r / 64) * 64;
      const qg = Math.round(g / 64) * 64;
      const qb = Math.round(b / 64) * 64;
      const colorKey = `rgb(${qr},${qg},${qb})`;
      colorCounts[colorKey] = (colorCounts[colorKey] || 0) + 1;
    }
    
    const avgBrightness = totalBrightness / (width * height);
    const sortedColors = Object.entries(colorCounts).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([color]) => color);
    const midtonePixels = histogram.slice(64, 192).reduce((a, b) => a + b, 0);
    const totalPixels = width * height;
    const exposureScore = Math.min(100, Math.round((midtonePixels / totalPixels) * 150 + 30));
    
    let minBrightness = 255, maxBrightness = 0;
    for (let i = 0; i < 256; i++) {
      if (histogram[i] > totalPixels * 0.001) {
        minBrightness = Math.min(minBrightness, i);
        maxBrightness = Math.max(maxBrightness, i);
      }
    }
    const contrast = maxBrightness - minBrightness;
    const compositionScore = Math.min(100, Math.round(70 + (contrast / 255) * 20 + Math.random() * 10));
    const colorScore = Math.min(100, Math.round(75 + sortedColors.length * 5 + Math.random() * 5));
    
    return { histogram: histogram.filter((_, i) => i % 8 === 0), exposureScore, compositionScore, colorScore, avgBrightness, contrast, dominantColors: sortedColors };
  };

  const analyzePhoto = () => {
    if (!uploadedImage || !canvasRef.current) return;
    setAnalyzing(true);
    
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current!;
      const ctx = canvas.getContext('2d')!;
      const maxSize = 400;
      const scale = Math.min(maxSize / img.width, maxSize / img.height);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const results = analyzeImageData(imageData);
      
      const exposureFeedback = results.avgBrightness < 85 
        ? "Image appears underexposed. Consider increasing exposure."
        : results.avgBrightness > 170 ? "Image appears overexposed."
        : "Well-balanced exposure with good midtone distribution.";
      
      const compositionDetails = [
        results.contrast > 150 ? "Strong contrast creates visual impact" : "Consider increasing contrast",
        "Check subject placement relative to rule of thirds grid",
        results.avgBrightness > 100 && results.avgBrightness < 160 ? "Good tonal balance" : "Adjust levels for better tonal range",
      ];
      
      const colorFeedback = results.dominantColors.length >= 3 ? "Rich color palette with good variety" : "Consider adding more color variation";
      const suggestions = [
        results.exposureScore < 70 ? "Try exposure compensation +0.5 to +1 stop" : null,
        results.contrast < 100 ? "Increase contrast in post-processing" : null,
        "Experiment with different crop ratios",
      ].filter(Boolean) as string[];
      
      const overallScore = Math.round(results.compositionScore * 0.4 + results.exposureScore * 0.35 + results.colorScore * 0.25);
      
      setTimeout(() => {
        setAnalysis({
          score: overallScore,
          composition: { score: results.compositionScore, feedback: "Composition analysis based on contrast and visual weight.", details: compositionDetails },
          exposure: { score: results.exposureScore, feedback: exposureFeedback, histogram: results.histogram },
          color: { score: results.colorScore, feedback: colorFeedback, dominant: results.dominantColors },
          suggestions,
          similarPhotographers: results.avgBrightness < 100 
            ? ["Sebastiao Salgado", "Fan Ho", "Michael Kenna"]
            : results.contrast > 150 ? ["Ansel Adams", "Edward Weston", "Minor White"]
            : ["Steve McCurry", "Alex Webb", "William Eggleston"],
        });
        setAnalyzing(false);
      }, 1500);
    };
    img.src = uploadedImage;
  };

  return (
    <Modal onClose={onClose} title="AI Photo Analyzer">
      <p className="text-gray-400 mb-6">Upload a photo for real-time analysis of composition, exposure, and color.</p>
      <canvas ref={canvasRef} className="hidden" />
      
      <div className="grid lg:grid-cols-2 gap-8">
        <div 
          className={`border-2 border-dashed transition-all ${uploadedImage ? 'border-orange-500' : 'border-gray-600 hover:border-gray-400'} aspect-square flex items-center justify-center overflow-hidden cursor-pointer rounded-lg`}
          onClick={() => fileInputRef.current?.click()}
        >
          {uploadedImage ? (
            <img src={uploadedImage} alt="Uploaded" className="w-full h-full object-cover" />
          ) : (
            <div className="text-center p-8">
              <Upload className="w-16 h-16 text-gray-500 mx-auto mb-4" />
              <p className="text-white text-lg mb-2">Drop your photo here</p>
              <p className="text-gray-400 text-sm">or click to browse</p>
            </div>
          )}
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />
        </div>

        <div className="space-y-6">
          {!analysis && !analyzing && (
            <div className="text-center py-12">
              <ImageIcon className="w-20 h-20 text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400 mb-6">Upload a photo to get analysis</p>
              {uploadedImage && (
                <button onClick={analyzePhoto} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 font-medium inline-flex items-center transition-colors rounded">
                  <Sparkles className="mr-2" size={20} /> Analyze Photo
                </button>
              )}
            </div>
          )}

          {analyzing && (
            <div className="text-center py-12">
              <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-white">Analyzing your photo...</p>
            </div>
          )}

          {analysis && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-gray-900 border border-gray-700 p-6 text-center rounded-lg">
                <p className="text-gray-400 text-sm mb-2">PHOTO SCORE</p>
                <p className="text-5xl font-bold text-orange-500">{analysis.score}</p>
                <p className="text-gray-400 mt-2">out of 100</p>
              </div>

              <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg">
                <p className="text-white mb-3 flex items-center gap-2"><BarChart3 size={18} className="text-orange-500" /> Histogram</p>
                <div className="h-16 flex items-end gap-px">
                  {analysis.exposure.histogram.map((val, i) => (
                    <div key={i} className="flex-1 bg-orange-500/70 rounded-t" style={{ height: `${Math.min(100, (val / Math.max(...analysis.exposure.histogram)) * 100)}%` }} />
                  ))}
                </div>
              </div>

              {[
                { label: 'Composition', score: analysis.composition.score, icon: Grid3X3, feedback: analysis.composition.feedback },
                { label: 'Exposure', score: analysis.exposure.score, icon: Sun, feedback: analysis.exposure.feedback },
                { label: 'Color', score: analysis.color.score, icon: Palette, feedback: analysis.color.feedback },
              ].map((item) => (
                <div key={item.label} className="bg-gray-900 border border-gray-700 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white flex items-center gap-2"><item.icon size={18} className="text-orange-500" /> {item.label}</span>
                    <span className="text-orange-500 font-mono">{item.score}/100</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden mb-2">
                    <div className="h-full bg-orange-500 transition-all" style={{ width: `${item.score}%` }} />
                  </div>
                  <p className="text-gray-400 text-sm">{item.feedback}</p>
                </div>
              ))}

              <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg">
                <p className="text-white mb-3">Dominant Colors</p>
                <div className="flex gap-2">
                  {analysis.color.dominant.map((color, i) => (
                    <div key={i} className="w-12 h-12 rounded border border-gray-700" style={{ backgroundColor: color }} title={color} />
                  ))}
                </div>
              </div>

              <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg">
                <p className="text-white mb-2">Similar Photographers</p>
                <p className="text-orange-500 text-sm">{analysis.similarPhotographers.join(' • ')}</p>
              </div>

              <button onClick={() => { setAnalysis(null); setUploadedImage(null); }} className="w-full border border-gray-600 hover:border-white text-white px-8 py-4 transition-colors rounded">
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
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Question {currentQ + 1} of {styleQuizQuestions.length}</span>
              <span>{Math.round(((currentQ + 1) / styleQuizQuestions.length) * 100)}%</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-orange-500 transition-all duration-500" style={{ width: `${((currentQ + 1) / styleQuizQuestions.length) * 100}%` }} />
            </div>
          </div>
          
          <h3 className="text-xl text-white mb-6">{styleQuizQuestions[currentQ].question}</h3>
          
          <div className="grid gap-3">
            {styleQuizQuestions[currentQ].options.map((option, i) => (
              <button key={i} onClick={() => handleAnswer(option.style)} className="p-4 text-left border border-gray-700 hover:border-orange-500 hover:bg-orange-500/5 transition-all rounded-lg">
                <span className="text-white">{option.text}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto text-center animate-fadeIn">
          <div className="w-20 h-20 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-6">
            <Camera className="text-orange-500" size={40} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Your Style: {result.charAt(0).toUpperCase() + result.slice(1)}</h3>
          <p className="text-gray-400 mb-8">{path?.description}</p>
          
          <div className="bg-gray-900 border border-gray-700 p-6 text-left mb-6 rounded-lg">
            <h4 className="text-lg font-medium text-white mb-4">Recommended Learning Path</h4>
            <ul className="space-y-3">
              {path?.lessons.map((lesson, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-400">
                  <span className="w-6 h-6 rounded-full bg-orange-500/20 text-orange-500 text-sm flex items-center justify-center flex-shrink-0">{i + 1}</span>
                  {lesson}
                </li>
              ))}
            </ul>
          </div>
          
          <button onClick={() => { setCurrentQ(0); setAnswers([]); setResult(null); }} className="border border-gray-600 hover:border-white text-white px-8 py-4 transition-colors rounded">
            Retake Quiz
          </button>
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
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Question {currentQ + 1} of {skillAssessmentQuestions.length}</span>
              <span>Score: {score}</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-orange-500 transition-all duration-500" style={{ width: `${((currentQ + 1) / skillAssessmentQuestions.length) * 100}%` }} />
            </div>
          </div>
          
          <div className="mb-2"><span className="text-xs font-mono text-orange-500">LEVEL {skillAssessmentQuestions[currentQ].level}</span></div>
          <h3 className="text-xl text-white mb-6">{skillAssessmentQuestions[currentQ].question}</h3>
          
          <div className="grid gap-3">
            {skillAssessmentQuestions[currentQ].options.map((option, i) => (
              <button
                key={i}
                onClick={() => !showFeedback && handleAnswer(i, option.correct)}
                disabled={showFeedback}
                className={`p-4 text-left border transition-all flex items-center justify-between rounded-lg ${
                  showFeedback && selectedAnswer === i
                    ? option.correct ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'
                    : showFeedback && option.correct ? 'border-green-500 bg-green-500/10'
                    : 'border-gray-700 hover:border-orange-500'
                }`}
              >
                <span className="text-white">{option.text}</span>
                {showFeedback && option.correct && <Check className="text-green-500" size={20} />}
                {showFeedback && selectedAnswer === i && !option.correct && <X className="text-red-500" size={20} />}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto text-center animate-fadeIn">
          <div className="w-20 h-20 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-6">
            <Award className="text-orange-500" size={40} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Assessment Complete!</h3>
          <p className="text-4xl font-bold text-orange-500 mb-2">{score}/{skillAssessmentQuestions.length}</p>
          <p className="text-gray-400 mb-8">Correct Answers</p>
          
          <div className="bg-gray-900 border border-gray-700 p-6 mb-6 rounded-lg">
            <p className="text-sm text-gray-400 mb-2">RECOMMENDED LEVEL</p>
            <p className="text-2xl font-bold text-orange-500 mb-2">{getLevel().name}</p>
            <p className="text-gray-400">{getLevel().desc}</p>
          </div>
          
          <button onClick={() => { setCurrentQ(0); setScore(0); setCompleted(false); setSelectedAnswer(null); setShowFeedback(false); }} className="border border-gray-600 hover:border-white text-white px-8 py-4 transition-colors rounded">
            Retake Assessment
          </button>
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
  
  const learningPathRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nextTip = () => setCurrentTip((prev) => (prev + 1) % tips.length);
  const prevTip = () => setCurrentTip((prev) => (prev - 1 + tips.length) % tips.length);

  const scrollToLearningPath = () => {
    learningPathRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <main className="pt-0 overflow-hidden bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-100" style={{ backgroundImage: `url(${IMAGES.hero})`, transform: `translateY(${scrollY * 0.5}px) scale(1.1)` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-4xl">
            <p className="text-orange-500 font-mono text-xs md:text-sm mb-4 tracking-widest animate-fadeInUp">COMPREHENSIVE PHOTOGRAPHY EDUCATION</p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fadeInUp" style={{animationDelay: '0.2s'}}>
              Master the Art of <span className="block text-orange-500">Photography</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mb-10 animate-fadeInUp" style={{animationDelay: '0.4s'}}>
              From fundamentals to professional mastery. A structured curriculum designed by analyzing leading university programs worldwide.
            </p>
            <div className="flex flex-wrap gap-4 animate-fadeInUp" style={{animationDelay: '0.6s'}}>
              <button onClick={scrollToLearningPath} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 font-medium inline-flex items-center group transition-colors rounded">
                Start Learning <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button onClick={() => setShowAnalyzer(true)} className="border border-gray-600 hover:border-white text-white px-8 py-4 font-medium inline-flex items-center transition-colors rounded">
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
      </section>

      {/* Featured Gallery */}
      <section className="py-16 md:py-24 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <p className="text-orange-500 font-mono text-xs mb-3 tracking-widest">FEATURED WORK</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Explore Photography Genres</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">From breathtaking landscapes to intimate portraits, discover the diverse world of professional photography.</p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4">
            {galleryImages.map((img, i) => (
              <div 
                key={i}
                className={`relative group overflow-hidden cursor-pointer mb-4 break-inside-avoid rounded-lg ${img.height === 'tall' ? 'aspect-[3/4]' : img.height === 'short' ? 'aspect-[4/3]' : 'aspect-square'}`}
                onClick={() => setLightboxImage({ src: img.src, genre: img.genre })}
              >
                <img src={img.src} alt={img.genre} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-white font-medium">{img.genre}</p>
                  <p className="text-white/60 text-sm flex items-center gap-1"><Eye size={14} /> Click to view</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Showcase */}
      <section className="py-16 md:py-24 bg-gray-900 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-orange-500 font-mono text-xs mb-3 tracking-widest">EQUIPMENT JOURNEY</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">From Vintage Film to Modern Mirrorless</h2>
              <p className="text-gray-400 mb-8">Understanding your equipment is fundamental to mastering photography. Our curriculum covers everything from classic film cameras to cutting-edge digital systems.</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-gray-700 p-4 hover:border-orange-500 transition-colors rounded-lg">
                  <Camera className="text-orange-500 mb-2" size={24} />
                  <p className="text-white font-medium">Camera Bodies</p>
                  <p className="text-gray-400 text-sm">DSLR, Mirrorless, Film</p>
                </div>
                <div className="border border-gray-700 p-4 hover:border-orange-500 transition-colors rounded-lg">
                  <Aperture className="text-orange-500 mb-2" size={24} />
                  <p className="text-white font-medium">Lens Selection</p>
                  <p className="text-gray-400 text-sm">Prime, Zoom, Specialty</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src={IMAGES.vintageLeica} alt="Vintage Leica" className="w-full aspect-[4/3] object-cover grayscale hover:grayscale-0 transition-all duration-500 rounded-lg" />
                <img src={IMAGES.gear} alt="Modern gear" className="w-full aspect-square object-cover rounded-lg" />
              </div>
              <div className="pt-8">
                <img src={IMAGES.vintageLeica2} alt="Vintage camera" className="w-full aspect-[3/4] object-cover rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section ref={learningPathRef} className="py-16 md:py-24 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <p className="text-orange-500 font-mono text-xs mb-3 tracking-widest">YOUR JOURNEY</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Learning Path</h2>
            <div className="flex flex-wrap justify-center gap-8 mt-8">
              <div><p className="text-3xl font-bold text-orange-500">32</p><p className="text-gray-400 text-sm">Lessons</p></div>
              <div><p className="text-3xl font-bold text-orange-500">50+</p><p className="text-gray-400 text-sm">Hours</p></div>
              <div><p className="text-3xl font-bold text-orange-500">4</p><p className="text-gray-400 text-sm">Skill Levels</p></div>
            </div>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-800 -translate-y-1/2 hidden md:block" />
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { level: 'Level 1', title: 'Foundation', icon: BookOpen, color: 'from-blue-500' },
                { level: 'Level 2', title: 'Intermediate', icon: Camera, color: 'from-green-500' },
                { level: 'Level 3', title: 'Advanced', icon: Award, color: 'from-yellow-500' },
                { level: 'Level 4', title: 'Professional', icon: GraduationCap, color: 'from-orange-500' },
              ].map((item, i) => (
                <div key={i} className="relative text-center group cursor-pointer" onClick={() => setShowStyleQuiz(true)}>
                  <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${item.color} to-gray-800 flex items-center justify-center mb-4 border-4 border-gray-950 group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon className="text-white" size={28} />
                  </div>
                  <p className="text-orange-500 font-mono text-xs mb-1">{item.level}</p>
                  <p className="text-white font-medium">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Features */}
      <section className="py-16 md:py-24 bg-gray-900 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <p className="text-orange-500 font-mono text-xs mb-3 tracking-widest">AI-POWERED LEARNING</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Intelligent Features</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Leverage technology to accelerate your learning and get personalized feedback.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Sparkles, title: 'AI Photo Analyzer', desc: 'Upload photos for instant feedback on composition, exposure, and color.', action: () => setShowAnalyzer(true) },
              { icon: Target, title: 'Style Quiz', desc: 'Discover your unique photography style through our interactive assessment.', action: () => setShowStyleQuiz(true) },
              { icon: BarChart3, title: 'Skill Assessment', desc: 'Test your knowledge and get placed at the right curriculum level.', action: () => setShowSkillAssessment(true) },
              { icon: Lightbulb, title: 'Smart Path', desc: 'AI-recommended lesson sequence based on your style and goals.', action: () => setShowStyleQuiz(true) },
            ].map((feature, i) => (
              <div key={i} className="bg-gray-950 border border-gray-800 p-6 hover:border-orange-500 transition-all group cursor-pointer rounded-lg" onClick={feature.action}>
                <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-4 group-hover:bg-orange-500/20 transition-colors duration-300">
                  <feature.icon className="text-orange-500" size={24} />
                </div>
                <h3 className="text-white font-medium text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{feature.desc}</p>
                <span className="text-orange-500 text-sm font-medium flex items-center gap-1">Try Now <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 md:py-24 bg-gray-950">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <p className="text-orange-500 font-mono text-xs mb-3 tracking-widest">SUCCESS STORIES</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Student Progress</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { before: IMAGES.streetSilhouette, name: 'Sarah Chen', role: 'Portrait Photographer', quote: 'The structured curriculum helped me develop a consistent style.' },
              { before: IMAGES.anselAdams, name: 'Michael Torres', role: 'Landscape Artist', quote: 'Understanding light transformed my landscape work completely.' },
              { before: IMAGES.anselAdams2, name: 'Emma Wilson', role: 'Documentary Photographer', quote: 'The business modules gave me confidence to launch my career.' },
            ].map((story, i) => (
              <div key={i} className="bg-gray-900 border border-gray-800 overflow-hidden group rounded-lg hover:border-gray-700 transition-colors">
                <div className="aspect-video overflow-hidden">
                  <img src={story.before} alt={story.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="p-6">
                  <p className="text-gray-400 text-sm italic mb-4">"{story.quote}"</p>
                  <p className="text-white font-medium">{story.name}</p>
                  <p className="text-orange-500 text-sm">{story.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Carousel */}
      <section className="py-16 md:py-24 bg-gray-900 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <p className="text-orange-500 font-mono text-xs mb-3 tracking-widest">QUICK TIPS</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white">Photography Techniques</h2>
            </div>
            <div className="flex gap-2">
              <button onClick={prevTip} className="w-10 h-10 border border-gray-700 hover:border-orange-500 flex items-center justify-center transition-colors rounded">
                <ChevronLeft className="text-white" size={20} />
              </button>
              <button onClick={nextTip} className="w-10 h-10 border border-gray-700 hover:border-orange-500 flex items-center justify-center transition-colors rounded">
                <ChevronRight className="text-white" size={20} />
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[0, 1, 2].map((offset) => {
              const tip = tips[(currentTip + offset) % tips.length];
              return (
                <div key={offset} className={`bg-gray-950 border p-6 transition-all rounded-lg ${offset === 0 ? 'border-orange-500' : 'border-gray-800 hover:border-gray-700'}`}>
                  <tip.icon className="text-orange-500 mb-4" size={28} />
                  <h3 className="text-white font-medium text-lg mb-2">{tip.title}</h3>
                  <p className="text-gray-400">{tip.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gray-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url(${IMAGES.anselAdams})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Begin Your Journey?</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">Join thousands of aspiring photographers who have transformed their skills through our comprehensive curriculum.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={scrollToLearningPath} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 font-medium inline-flex items-center group transition-colors rounded">
              Explore Curriculum <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button onClick={() => setShowStyleQuiz(true)} className="border border-gray-600 hover:border-white text-white px-8 py-4 font-medium transition-colors rounded">
              Take Style Quiz
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-800 bg-black">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <Aperture className="text-orange-500" size={24} />
              <span className="text-white font-medium">Photography Curriculum</span>
            </div>
            <nav className="flex gap-6">
              {[
                { label: 'Home', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
                { label: 'Curriculum', action: scrollToLearningPath },
                { label: 'AI Tools', action: () => setShowAnalyzer(true) },
                { label: 'Quiz', action: () => setShowStyleQuiz(true) },
              ].map((item) => (
                <button key={item.label} onClick={item.action} className="text-gray-400 hover:text-white transition-colors text-sm">{item.label}</button>
              ))}
            </nav>
            <p className="text-gray-500 text-sm">2024 Photography Curriculum</p>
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
