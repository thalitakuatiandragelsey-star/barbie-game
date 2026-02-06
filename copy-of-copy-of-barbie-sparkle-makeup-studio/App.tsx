
import React, { useState, useCallback, useEffect } from 'react';
import BarbieFace from './components/BarbieFace';
import MakeupControls from './components/MakeupControls';
import { MakeupCategory, MakeupState } from './types';
import { GoogleGenAI } from '@google/genai';
import { OUTFITS } from './constants';

const App: React.FC = () => {
  const [makeup, setMakeup] = useState<MakeupState>({
    lipstick: 'transparent',
    eyeshadow: 'transparent',
    blush: 'transparent',
    eyeColor: '#33ccff',
    accessory: null,
    outfit: OUTFITS[0].id,
  });

  const [category, setCategory] = useState<MakeupCategory>('outfit');
  const [advice, setAdvice] = useState<string>("Hi sweetie! Let's style Barbie's full look! ✨");
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  // Initialize Gemini
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const updateMakeup = (updates: Partial<MakeupState>) => {
    setMakeup(prev => ({ ...prev, ...updates }));
  };

  const resetMakeup = () => {
    setMakeup({
      lipstick: 'transparent',
      eyeshadow: 'transparent',
      blush: 'transparent',
      eyeColor: '#33ccff',
      accessory: null,
      outfit: OUTFITS[0].id,
    });
    setAdvice("Fresh start! Ready for a new fashion show? 💖");
  };

  const getGeminiCompliment = useCallback(async () => {
    if (!process.env.API_KEY) return;
    setLoadingAdvice(true);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `I am a 5 year old kid playing a Barbie full-body styling game. I just updated Barbie's look:
          Lipstick: ${makeup.lipstick},
          Eyeshadow: ${makeup.eyeshadow},
          Blush: ${makeup.blush},
          Outfit ID: ${makeup.outfit},
          Accessory: ${makeup.accessory || 'none'}.
          The character is inspired by Natasha Wilona's style.
          Give me a very short, cheerful, sweet compliment about my artistic choice. Keep it under 15 words. Use emojis!`,
      });
      if (response.text) {
        setAdvice(response.text.trim());
      }
    } catch (error) {
      console.error("Error getting compliment:", error);
    } finally {
      setLoadingAdvice(false);
    }
  }, [makeup, ai.models]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (makeup.lipstick !== 'transparent' || makeup.eyeshadow !== 'transparent' || makeup.accessory || makeup.outfit !== OUTFITS[0].id) {
        getGeminiCompliment();
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [makeup, getGeminiCompliment]);

  return (
    <div className="min-h-screen bg-[#fff5f8] pb-10">
      {/* Header */}
      <header className="p-6 text-center">
        <h1 className="text-5xl font-cursive text-pink-500 drop-shadow-md sparkle-animation mb-2">
          Barbie Sparkle Studio
        </h1>
        <p className="text-pink-400 font-bold uppercase tracking-[0.2em] text-xs">
          Style Natasha Wilona's Dream Look! ✨
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-8 items-start justify-center">
        {/* Left Side: Full Body Preview Area */}
        <div className="flex flex-col items-center w-full lg:w-1/3 lg:sticky lg:top-4">
          <div className="w-full relative bg-white/30 rounded-[40px] p-4 backdrop-blur-sm border-4 border-white/50 shadow-2xl overflow-hidden">
             <BarbieFace makeup={makeup} />
             
             {/* Speech Bubble */}
             <div className="absolute top-10 -right-4 lg:-right-8 max-w-[150px] bg-white p-4 rounded-3xl rounded-bl-none shadow-xl border-2 border-pink-100 animate-bounce z-10">
                <p className="text-xs font-bold text-pink-600 text-center leading-tight">
                  {loadingAdvice ? "Thinking... 💭" : advice}
                </p>
             </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button 
              onClick={resetMakeup}
              className="bg-white text-pink-400 border-2 border-pink-200 px-6 py-2 rounded-full font-bold shadow-md hover:bg-pink-50 transition-all text-sm"
            >
              Reset 🔄
            </button>
            <button 
              onClick={() => window.print()}
              className="bg-pink-500 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:bg-pink-600 transition-all hover:scale-105 active:scale-95 text-sm"
            >
              Take Photo 📸
            </button>
          </div>
        </div>

        {/* Right Side: Controls */}
        <div className="flex flex-col items-center w-full lg:w-1/2 pt-4 lg:pt-0">
          <MakeupControls 
            currentCategory={category}
            onCategoryChange={setCategory}
            makeup={makeup}
            onMakeupUpdate={updateMakeup}
          />

          <div className="mt-8 p-6 bg-white/40 rounded-3xl border-2 border-dashed border-pink-200 text-center max-w-md w-full">
            <p className="text-pink-500 font-semibold italic">
              "You have a great eye for fashion! 👗✨"
            </p>
          </div>
        </div>
      </main>

      {/* Decorative Elements */}
      <div className="fixed top-20 left-10 text-4xl opacity-10 pointer-events-none rotate-12">💖</div>
      <div className="fixed bottom-20 right-10 text-4xl opacity-10 pointer-events-none -rotate-12">🌟</div>
      <div className="fixed top-1/2 left-5 text-4xl opacity-10 pointer-events-none">✨</div>
      <div className="fixed top-40 right-20 text-4xl opacity-10 pointer-events-none">👗</div>
    </div>
  );
};

export default App;
