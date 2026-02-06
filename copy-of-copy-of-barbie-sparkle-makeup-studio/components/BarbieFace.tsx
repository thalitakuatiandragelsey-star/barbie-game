
import React from 'react';
import { MakeupState } from '../types';
import { OUTFITS } from '../constants';

interface BarbieFaceProps {
  makeup: MakeupState;
}

const BarbieFace: React.FC<BarbieFaceProps> = ({ makeup }) => {
  const selectedOutfit = OUTFITS.find(o => o.id === makeup.outfit) || OUTFITS[0];

  return (
    <div className="relative w-full max-w-[280px] mx-auto aspect-[1/2.4] flex items-center justify-center">
      {/* Background Glow - HD Soft Bloom */}
      <div className="absolute inset-0 bg-gradient-to-tr from-pink-300 via-white to-purple-200 rounded-full blur-[100px] opacity-20 transform scale-110 animate-pulse"></div>

      {/* Main SVG Container - Symmetrical & Balanced Proportions */}
      <svg viewBox="0 0 400 850" className="w-full h-full drop-shadow-[0_15px_35px_rgba(255,182,193,0.3)]">
        <defs>
          <linearGradient id="skinGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#FFF2E5', stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: '#FFE9D6', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#FADCB9', stopOpacity: 1 }} />
          </linearGradient>
          
          <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#3D2B1F', stopOpacity: 1 }} />
            <stop offset="30%" style={{ stopColor: '#5D3A1A', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#8B4513', stopOpacity: 1 }} />
          </linearGradient>

          <filter id="softGlow">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <pattern id="pattern-stars-full" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
             <text x="10" y="20" fontSize="10" fill="white" opacity="0.4">⭐</text>
          </pattern>
          <pattern id="pattern-hearts-full" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
             <text x="10" y="20" fontSize="10" fill="white" opacity="0.4">💕</text>
          </pattern>
        </defs>

        {/* --- HAIR BACK (Symmetrical) --- */}
        <path d="M120,120 Q60,250 80,500 Q200,550 320,500 Q340,250 280,120 Z" fill="url(#hairGradient)" />

        {/* --- BODY BASE --- */}
        {/* Neck - Centered at x=200 */}
        <path d="M192,170 L192,210 Q200,220 208,210 L208,170" fill="#FFE9D6" />

        {/* Arms and Hands - Balanced */}
        {/* Left Arm */}
        <path d="M165,225 L125,380 Q120,395 135,390 L175,245" fill="url(#skinGradient)" stroke="#D4A373" strokeWidth="0.2" />
        <circle cx="130" cy="390" r="7" fill="url(#skinGradient)" /> 

        {/* Right Arm */}
        <path d="M235,225 L275,380 Q280,395 265,390 L225,245" fill="url(#skinGradient)" stroke="#D4A373" strokeWidth="0.2" />
        <circle cx="270" cy="390" r="7" fill="url(#skinGradient)" /> 

        {/* Shortened Legs and Feet - More Doll-like Proportions */}
        {/* Left Leg */}
        <path d="M175,440 L165,720 Q165,740 190,740 L200,450" fill="url(#skinGradient)" stroke="#D4A373" strokeWidth="0.2" />
        <path d="M165,720 Q155,750 190,750 Q200,740 200,720" fill={selectedOutfit.color} opacity="0.95" />

        {/* Right Leg */}
        <path d="M225,440 L235,720 Q235,740 210,740 L200,450" fill="url(#skinGradient)" stroke="#D4A373" strokeWidth="0.2" />
        <path d="M235,720 Q245,750 210,750 Q200,740 200,720" fill={selectedOutfit.color} opacity="0.95" />

        {/* --- OUTFIT --- */}
        {/* Dress Body */}
        <path 
          d="M165,220 Q200,205 235,220 L310,500 Q200,560 90,500 Z" 
          fill={selectedOutfit.color} 
          stroke="rgba(0,0,0,0.05)"
        />
        {selectedOutfit.pattern === 'stars' && (
           <path d="M165,220 Q200,205 235,220 L310,500 Q200,560 90,500 Z" fill="url(#pattern-stars-full)" />
        )}
        {selectedOutfit.pattern === 'hearts' && (
           <path d="M165,220 Q200,205 235,220 L310,500 Q200,560 90,500 Z" fill="url(#pattern-hearts-full)" />
        )}

        {/* Dress Waistband Detail */}
        <path d="M160,330 Q200,345 240,330" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="6" />

        {/* --- HEAD (Aligned perfectly over the neck) --- */}
        {/* Centering: face center is 200. Translation tx + 200*0.55 = 200 => tx = 90 */}
        <g transform="translate(90, 20) scale(0.55)">
            {/* Face Shape - Perfectly Symmetrical Natasha Wilona Elegant V-Shape */}
            <path 
              d="M100,120 
                 C100,30 300,30 300,120 
                 C300,240 260,330 200,330 
                 C140,330 100,240 100,120 Z" 
              fill="url(#skinGradient)" 
              stroke="#D4A373" 
              strokeWidth="0.5" 
            />

            {/* Blush - Symmetrical */}
            <circle cx="145" cy="225" r="28" fill={makeup.blush === 'transparent' ? 'none' : makeup.blush} fillOpacity="0.3" filter="url(#softGlow)" />
            <circle cx="255" cy="225" r="28" fill={makeup.blush === 'transparent' ? 'none' : makeup.blush} fillOpacity="0.3" filter="url(#softGlow)" />

            {/* Eyeshadow - Symmetrical */}
            <path d="M130,170 Q165,135 195,170" fill="none" stroke={makeup.eyeshadow} strokeWidth="16" strokeLinecap="round" opacity="0.4" filter="url(#softGlow)" />
            <path d="M205,170 Q235,135 270,170" fill="none" stroke={makeup.eyeshadow} strokeWidth="16" strokeLinecap="round" opacity="0.4" filter="url(#softGlow)" />

            {/* Brows - Symmetrical */}
            <path d="M130,145 Q165,125 195,145" fill="none" stroke="#2D1E12" strokeWidth="4" strokeLinecap="round" />
            <path d="M205,145 Q235,125 270,145" fill="none" stroke="#2D1E12" strokeWidth="4" strokeLinecap="round" />

            {/* Eyes - Left (HD Almond) */}
            <g transform="translate(165, 185) scale(0.8)">
                <path d="M-28,0 Q0,-18 28,0 Q0,18 -28,0 Z" fill="white" />
                <circle r="14" fill={makeup.eyeColor} />
                <circle r="7" fill="black" />
                <circle cx="5" cy="-6" r="4" fill="white" opacity="0.9" />
                <path d="M-24,-4 L-34,-16" stroke="black" strokeWidth="3" strokeLinecap="round" />
                <path d="M24,-5 L34,-14" stroke="black" strokeWidth="3" strokeLinecap="round" />
            </g>
            
            {/* Eyes - Right (HD Almond) */}
            <g transform="translate(235, 185) scale(0.8)">
                <path d="M-28,0 Q0,-18 28,0 Q0,18 -28,0 Z" fill="white" />
                <circle r="14" fill={makeup.eyeColor} />
                <circle r="7" fill="black" />
                <circle cx="5" cy="-6" r="4" fill="white" opacity="0.9" />
                <path d="M24,-4 L34,-16" stroke="black" strokeWidth="3" strokeLinecap="round" />
                <path d="M-24,-5 L-34,-14" stroke="black" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* Nose Bridge Detail - Centered */}
            <path d="M194,220 Q200,230 206,220" fill="none" stroke="#D4A373" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

            {/* Lips - Centered */}
            <g transform="translate(200, 280)">
                <path d="M-28,0 Q0,22 28,0 Q0,5 -28,0" fill={makeup.lipstick === 'transparent' ? '#FF9A9E' : makeup.lipstick} />
                <path d="M-28,0 C-10,-15 -4,-10 0,-4 C4,-10 10,-15 28,0 L-28,0" fill={makeup.lipstick === 'transparent' ? '#FF7A7E' : makeup.lipstick} opacity="0.95" filter="url(#softGlow)" />
            </g>

            {/* Hair Front Layer - Balanced Symmetrical Look */}
            <path d="M90,120 C110,30 290,30 310,120 C330,180 320,300 310,420" fill="none" stroke="url(#hairGradient)" strokeWidth="40" strokeLinecap="round" />
            <path d="M100,100 C140,40 260,40 300,100" fill="none" stroke="#5D3A1A" strokeWidth="8" strokeLinecap="round" opacity="0.4" />

            {/* Accessories Overlay - Centered logic */}
            {makeup.accessory === 'crown' && (
              <text x="135" y="40" fontSize="100" filter="drop-shadow(0 10px 10px rgba(0,0,0,0.1))">👑</text>
            )}
            {makeup.accessory === 'bow' && (
              <text x="250" y="100" fontSize="70" transform="rotate(15, 250, 100)">🎀</text>
            )}
            {makeup.accessory === 'heart' && (
              <>
                  <text x="70" y="240" fontSize="40">💕</text>
                  <text x="290" y="240" fontSize="40">💕</text>
              </>
            )}
            {makeup.accessory === 'star' && (
              <text x="110" y="105" fontSize="60">⭐</text>
            )}
        </g>
      </svg>
    </div>
  );
};

export default BarbieFace;
