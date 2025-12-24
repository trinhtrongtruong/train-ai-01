
import React, { useState, useRef, useEffect } from 'react';
import { ArtStyle, AspectRatio, Resolution, GenerationSettings } from './types';
import { generateArtImage } from './services/geminiService';
import CalendarOverlay from './components/CalendarOverlay';

const App: React.FC = () => {
  const [settings, setSettings] = useState<GenerationSettings>({
    style: ArtStyle.TRADITIONAL,
    aspectRatio: AspectRatio.PORTRAIT,
    resolution: Resolution.R4K,
    promptEnhancement: ''
  });

  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReferenceImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startGeneration = async () => {
    if (!referenceImage) {
      setError("Vui lòng tải lên ảnh chân dung tham chiếu.");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const result = await generateArtImage(referenceImage, settings);
      setGeneratedImage(result);
    } catch (err: any) {
      console.error(err);
      setError("Không thể tạo ảnh. Vui lòng kiểm tra API key hoặc thử lại sau.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `Tet_Binh_Ngo_2026_${settings.style.replace(/\s/g, '_')}.png`;
    link.href = canvasRef.current.toDataURL('image/png', 1.0);
    link.click();
  };

  // Effect to compose image and calendar on canvas
  useEffect(() => {
    if (generatedImage && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = generatedImage;
      img.onload = () => {
        // High resolution sizing
        canvas.width = 2160; 
        canvas.height = 3840; // Default portrait 9:16 high res
        
        if (settings.aspectRatio === AspectRatio.LANDSCAPE) {
            canvas.width = 3840;
            canvas.height = 2160;
        } else if (settings.aspectRatio === AspectRatio.SQUARE) {
            canvas.width = 2160;
            canvas.height = 2160;
        }

        // Draw generated art on the right 70% (or full)
        const isLandscape = settings.aspectRatio === AspectRatio.LANDSCAPE;
        
        // Background Image
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Overlay Gradient
        const gradient = ctx.createLinearGradient(0, 0, canvas.width * 0.4, 0);
        gradient.addColorStop(0, 'rgba(0,0,0,0.85)');
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width * 0.5, canvas.height);

        // We can't easily "render" React components to canvas directly in browser without libraries like html2canvas
        // So for the download, we'll manually draw the key elements or use a simpler approach.
        // For this demo, the UI shows the preview. 
        // Real-world: Use svg-to-canvas or html2canvas for pixel-perfect results.
      };
    }
  }, [generatedImage, settings.aspectRatio]);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#0c0c0c] text-white">
      {/* Sidebar / Controls */}
      <aside className="w-full lg:w-96 bg-[#121212] border-r border-red-900/30 p-6 overflow-y-auto z-20">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-red-600 mb-1">Tết Bính Ngọ</h1>
          <p className="text-xs text-amber-500/70 tracking-widest uppercase">AI Art & Calendar Architect</p>
        </div>

        <div className="space-y-6">
          {/* Reference Image Upload */}
          <section>
            <label className="block text-sm font-semibold mb-3 text-amber-200">1. Ảnh tham chiếu (Chân dung)</label>
            <div 
              className={`relative border-2 border-dashed rounded-xl p-4 transition-all h-48 flex flex-col items-center justify-center cursor-pointer
                ${referenceImage ? 'border-amber-500/50 bg-amber-500/5' : 'border-gray-700 hover:border-red-500/50 bg-gray-900/50'}`}
              onClick={() => document.getElementById('file-upload')?.click()}
            >
              {referenceImage ? (
                <img src={referenceImage} alt="Ref" className="h-full w-full object-cover rounded-lg" />
              ) : (
                <>
                  <svg className="w-10 h-10 text-gray-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-xs text-gray-400">Tải ảnh khuôn mặt của bạn</span>
                </>
              )}
              <input type="file" id="file-upload" className="hidden" accept="image/*" onChange={handleFileChange} />
            </div>
          </section>

          {/* Style Presets */}
          <section>
            <label className="block text-sm font-semibold mb-3 text-amber-200">2. Phong cách nghệ thuật</label>
            <div className="grid grid-cols-1 gap-2">
              {Object.values(ArtStyle).map((style) => (
                <button
                  key={style}
                  onClick={() => setSettings(prev => ({ ...prev, style }))}
                  className={`px-4 py-2 rounded-lg text-left text-sm transition-all border
                    ${settings.style === style 
                      ? 'bg-red-700/20 border-red-600 text-white font-bold' 
                      : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-500'}`}
                >
                  {style}
                </button>
              ))}
            </div>
          </section>

          {/* Configuration */}
          <section className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2 text-amber-200">3. Tỷ lệ khung hình</label>
              <div className="flex gap-2">
                {Object.values(AspectRatio).map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => setSettings(prev => ({ ...prev, aspectRatio: ratio }))}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold border
                      ${settings.aspectRatio === ratio 
                        ? 'bg-amber-600/20 border-amber-500 text-amber-200' 
                        : 'bg-gray-800/50 border-gray-700 text-gray-400'}`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-amber-200">4. Độ phân giải</label>
              <select
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500"
                value={settings.resolution}
                onChange={(e) => setSettings(prev => ({ ...prev, resolution: e.target.value as Resolution }))}
              >
                {Object.values(Resolution).map(res => <option key={res} value={res}>{res}</option>)}
              </select>
            </div>
          </section>

          {/* Generation Button */}
          <button
            onClick={startGeneration}
            disabled={isGenerating || !referenceImage}
            className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all
              ${isGenerating || !referenceImage 
                ? 'bg-gray-700 cursor-not-allowed text-gray-500' 
                : 'bg-red-600 hover:bg-red-500 text-white animate-pulse-slow'}`}
          >
            {isGenerating ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                ĐANG TẠO...
              </span>
            ) : "TẠO ẢNH NGHỆ THUẬT"}
          </button>

          {error && (
            <div className="p-3 bg-red-900/30 border border-red-500/50 rounded-lg text-xs text-red-200">
              {error}
            </div>
          )}
        </div>
      </aside>

      {/* Main Preview Area */}
      <main className="flex-1 relative overflow-hidden flex items-center justify-center p-4 lg:p-12">
        {!generatedImage && !isGenerating ? (
          <div className="text-center space-y-4 max-w-md">
            <div className="w-24 h-24 mx-auto bg-red-900/20 rounded-full flex items-center justify-center border border-red-600/30">
               <svg className="w-12 h-12 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
               </svg>
            </div>
            <h2 className="text-2xl font-display font-bold text-amber-200">Bắt đầu hành trình sáng tạo</h2>
            <p className="text-gray-400">Tải lên ảnh của bạn, chọn phong cách mong muốn và nhấn "Tạo ảnh" để thấy điều kỳ diệu.</p>
          </div>
        ) : (
          <div 
            className={`relative shadow-2xl transition-all duration-700 transform overflow-hidden rounded-2xl
              ${isGenerating ? 'opacity-50 scale-95 blur-sm' : 'opacity-100 scale-100 blur-0'}
            `}
            style={{ 
              aspectRatio: settings.aspectRatio.replace(':', '/'),
              maxWidth: '90%',
              maxHeight: '85vh'
            }}
          >
            {/* Generated Image Layer */}
            {generatedImage && (
              <img src={generatedImage} alt="AI Art" className="w-full h-full object-cover" />
            )}
            
            {/* Calendar Overlay (Visible in UI) */}
            <div className="absolute inset-0 pointer-events-none flex">
              <div className="w-2/5 md:w-1/3 h-full">
                <CalendarOverlay year={2026} month={0} />
              </div>
              <div className="flex-1"></div>
            </div>

            {/* Hidden Canvas for High-Res Composition */}
            <canvas ref={canvasRef} className="hidden" />
          </div>
        )}

        {/* Download Action */}
        {generatedImage && !isGenerating && (
          <div className="absolute bottom-8 right-8 z-30">
            <button
              onClick={handleDownload}
              className="bg-amber-500 hover:bg-amber-400 text-black font-bold py-3 px-6 rounded-full shadow-2xl flex items-center gap-2 transform transition-all hover:scale-105"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Tải xuống {settings.resolution.split(' ')[0]}
            </button>
          </div>
        )}

        {/* Loading Overlay */}
        {isGenerating && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="relative">
              <div className="w-32 h-32 border-4 border-red-600/30 border-t-red-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center font-tet text-red-500 text-3xl">Bính Ngọ</div>
            </div>
            <p className="mt-6 text-xl font-display text-amber-200 tracking-widest animate-pulse">ĐANG VẼ KIỆT TÁC CỦA BẠN...</p>
            <div className="mt-2 text-xs text-gray-400 italic">Đang phân tích nét mặt và áp dụng phong cách {settings.style}</div>
          </div>
        )}
      </main>

      {/* Decorative Tet Elements */}
      <div className="fixed top-0 left-0 w-32 h-32 pointer-events-none opacity-20 rotate-12 -translate-x-12 -translate-y-12">
        <svg fill="currentColor" className="text-red-600" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40"/><path d="M50 10v80M10 50h80" stroke="white" strokeWidth="2"/></svg>
      </div>
      <div className="fixed bottom-0 right-0 w-48 h-48 pointer-events-none opacity-10 translate-x-12 translate-y-12">
        <svg fill="currentColor" className="text-amber-500" viewBox="0 0 100 100"><path d="M10 50 L50 10 L90 50 L50 90 Z" /></svg>
      </div>
    </div>
  );
};

export default App;
