import React, { useState } from 'react';
import { Upload, Scan, Check, AlertTriangle, Info } from 'lucide-react';

const PhotoAnalyzer = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [image, setImage] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyze = () => {
    setAnalyzing(true);
    // Simulate AI processing
    setTimeout(() => {
      setAnalyzing(false);
      setResult({
        composition: { score: 85, feedback: "Strong use of leading lines detected." },
        exposure: { score: 92, feedback: "Histogram is well-balanced. No clipping." },
        focus: { score: 88, feedback: "Subject is sharp. Depth of field is appropriate." },
        color: { score: 75, feedback: "Consider warming up the white balance slightly." },
        tags: ["Landscape", "Outdoor", "High Contrast"]
      });
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-card rounded-xl border border-white/10">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">AI Photo Analyzer</h2>
        <p className="text-muted-foreground">Upload a shot to get instant technical feedback.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Upload Area */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-lg border-2 border-dashed border-white/20 flex flex-col items-center justify-center bg-black/50 overflow-hidden hover:border-primary/50 transition-colors">
            {image ? (
              <img src={image} alt="Upload" className="w-full h-full object-contain" />
            ) : (
              <div className="text-center p-6">
                <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Drag & drop or click to upload</p>
              </div>
            )}
            <input 
              type="file" 
              className="absolute inset-0 opacity-0 cursor-pointer"
              onChange={handleFile}
              accept="image/*"
            />
          </div>

          <button
            onClick={analyze}
            disabled={!image || analyzing}
            className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 ${
              !image ? 'bg-white/5 text-gray-500' : 'bg-primary text-white hover:bg-primary/90'
            }`}
          >
            {analyzing ? (
              <>
                <Scan className="animate-spin h-5 w-5" /> Analyzing...
              </>
            ) : (
              <>
                <Scan className="h-5 w-5" /> Analyze Photo
              </>
            )}
          </button>
        </div>

        {/* Results Area */}
        <div className="relative min-h-[300px] bg-black/30 rounded-lg p-6 border border-white/10">
          {!result ? (
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm">
              Results will appear here
            </div>
          ) : (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-wrap gap-2 mb-4">
                {result.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-white/10 rounded text-xs text-white">{tag}</span>
                ))}
              </div>

              {/* Metrics */}
              {[
                { label: "Composition", ...result.composition },
                { label: "Exposure", ...result.exposure },
                { label: "Focus", ...result.focus },
                { label: "Color", ...result.color },
              ].map((metric) => (
                <div key={metric.label}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">{metric.label}</span>
                    <span className={`text-sm font-bold ${metric.score > 80 ? 'text-green-500' : 'text-yellow-500'}`}>{metric.score}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full mb-2">
                    <div className={`h-full rounded-full ${metric.score > 80 ? 'bg-green-500' : 'bg-yellow-500'}`} style={{ width: `${metric.score}%` }} />
                  </div>
                  <p className="text-xs text-gray-400 flex items-start gap-1">
                    <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
                    {metric.feedback}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhotoAnalyzer;
