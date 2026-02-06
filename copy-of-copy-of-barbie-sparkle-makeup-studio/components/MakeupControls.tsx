
import React from 'react';
import { MakeupCategory, MakeupState, ColorOption, AccessoryOption, OutfitOption } from '../types';
import { LIP_COLORS, EYESHADOW_COLORS, BLUSH_COLORS, EYE_LENS_COLORS, ACCESSORIES, OUTFITS } from '../constants';

interface MakeupControlsProps {
  currentCategory: MakeupCategory;
  onCategoryChange: (cat: MakeupCategory) => void;
  makeup: MakeupState;
  onMakeupUpdate: (updates: Partial<MakeupState>) => void;
}

const MakeupControls: React.FC<MakeupControlsProps> = ({
  currentCategory,
  onCategoryChange,
  makeup,
  onMakeupUpdate,
}) => {
  const categories: { id: MakeupCategory; label: string; icon: string }[] = [
    { id: 'lips', label: 'Lips', icon: '💄' },
    { id: 'eyes', label: 'Eyes', icon: '👁️' },
    { id: 'face', label: 'Face', icon: '😊' },
    { id: 'outfit', label: 'Dress', icon: '👗' },
    { id: 'accessories', label: 'Styles', icon: '✨' },
  ];

  const renderColorPicker = (options: ColorOption[], current: string, key: keyof MakeupState) => (
    <div className="grid grid-cols-3 gap-4 p-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => onMakeupUpdate({ [key]: opt.value })}
          className={`
            group relative flex flex-col items-center justify-center p-3 rounded-2xl border-4 transition-all duration-300
            ${current === opt.value ? 'border-pink-400 bg-pink-50 scale-105 shadow-lg' : 'border-transparent bg-white hover:border-pink-200'}
          `}
        >
          <div 
            className="w-12 h-12 rounded-full shadow-inner mb-2 border-2 border-white"
            style={{ backgroundColor: opt.value === 'transparent' ? '#f0f0f0' : opt.value }}
          >
            {opt.value === 'transparent' && (
              <div className="w-full h-full flex items-center justify-center text-gray-400">🚫</div>
            )}
          </div>
          <span className="text-xs font-bold text-pink-600 truncate w-full text-center">{opt.label}</span>
        </button>
      ))}
    </div>
  );

  const renderOutfitPicker = () => (
    <div className="grid grid-cols-3 gap-4 p-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {OUTFITS.map((outfit) => (
        <button
          key={outfit.id}
          onClick={() => onMakeupUpdate({ outfit: outfit.id })}
          className={`
            flex flex-col items-center justify-center p-3 rounded-2xl border-4 transition-all duration-300
            ${makeup.outfit === outfit.id ? 'border-pink-400 bg-pink-50 scale-105 shadow-lg' : 'border-transparent bg-white hover:border-pink-200'}
          `}
        >
          <div 
            className="w-12 h-12 rounded-lg shadow-inner mb-2 border-2 border-white flex items-center justify-center text-2xl"
            style={{ backgroundColor: outfit.color }}
          >
            {outfit.pattern === 'stars' && '⭐'}
            {outfit.pattern === 'hearts' && '💕'}
          </div>
          <span className="text-xs font-bold text-pink-600 text-center">{outfit.label}</span>
        </button>
      ))}
    </div>
  );

  const renderAccessoryPicker = () => (
    <div className="grid grid-cols-3 gap-4 p-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {ACCESSORIES.map((acc) => (
        <button
          key={acc.id}
          onClick={() => onMakeupUpdate({ accessory: acc.id === 'none' ? null : acc.id })}
          className={`
            flex flex-col items-center justify-center p-3 rounded-2xl border-4 transition-all duration-300
            ${makeup.accessory === acc.id ? 'border-pink-400 bg-pink-50 scale-105 shadow-lg' : 'border-transparent bg-white hover:border-pink-200'}
          `}
        >
          <div className="text-4xl mb-2">{acc.icon}</div>
          <span className="text-xs font-bold text-pink-600">{acc.label}</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className="w-full max-w-md mx-auto bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border-4 border-pink-200">
      {/* Category Tabs */}
      <div className="flex bg-pink-100/50 border-b-2 border-pink-200 overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`
              flex-1 min-w-[70px] py-4 flex flex-col items-center transition-all duration-300
              ${currentCategory === cat.id ? 'bg-white text-pink-500 border-b-4 border-pink-500' : 'text-pink-300 hover:text-pink-400'}
            `}
          >
            <span className="text-2xl mb-1">{cat.icon}</span>
            <span className="text-[10px] uppercase tracking-widest font-bold">{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Options Panel */}
      <div className="min-h-[250px] bg-white/50">
        {currentCategory === 'lips' && renderColorPicker(LIP_COLORS, makeup.lipstick, 'lipstick')}
        {currentCategory === 'eyes' && (
          <div className="flex flex-col">
            <div className="px-4 pt-4 text-[10px] font-bold text-pink-400 uppercase tracking-widest">Eyeshadow</div>
            {renderColorPicker(EYESHADOW_COLORS, makeup.eyeshadow, 'eyeshadow')}
            <div className="px-4 pt-2 text-[10px] font-bold text-pink-400 uppercase tracking-widest border-t border-pink-50">Eye Color</div>
            {renderColorPicker(EYE_LENS_COLORS, makeup.eyeColor, 'eyeColor')}
          </div>
        )}
        {currentCategory === 'face' && renderColorPicker(BLUSH_COLORS, makeup.blush, 'blush')}
        {currentCategory === 'outfit' && renderOutfitPicker()}
        {currentCategory === 'accessories' && renderAccessoryPicker()}
      </div>
    </div>
  );
};

export default MakeupControls;
