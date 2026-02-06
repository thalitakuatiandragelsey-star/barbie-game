
import { ColorOption, AccessoryOption, OutfitOption } from './types';

export const LIP_COLORS: ColorOption[] = [
  { id: 'lip1', value: '#ff4d94', label: 'Pink Rose' },
  { id: 'lip2', value: '#ff0055', label: 'Berry Red' },
  { id: 'lip3', value: '#ff80bf', label: 'Soft Pink' },
  { id: 'lip4', value: '#cc00cc', label: 'Purple Sparkle' },
  { id: 'lip5', value: '#ff6600', label: 'Peach' },
  { id: 'none', value: 'transparent', label: 'None' },
];

export const EYESHADOW_COLORS: ColorOption[] = [
  { id: 'eye1', value: '#80dfff', label: 'Sky Blue' },
  { id: 'eye2', value: '#b366ff', label: 'Lavender' },
  { id: 'eye3', value: '#99ff99', label: 'Mint' },
  { id: 'eye4', value: '#ffff66', label: 'Gold' },
  { id: 'eye5', value: '#ff99cc', label: 'Soft Rose' },
  { id: 'none', value: 'transparent', label: 'None' },
];

export const BLUSH_COLORS: ColorOption[] = [
  { id: 'blush1', value: '#ff9999', label: 'Rosy' },
  { id: 'blush2', value: '#ffcc99', label: 'Apricot' },
  { id: 'blush3', value: '#ffb3d9', label: 'Pinky' },
  { id: 'none', value: 'transparent', label: 'None' },
];

export const EYE_LENS_COLORS: ColorOption[] = [
  { id: 'lens1', value: '#33ccff', label: 'Blue' },
  { id: 'lens2', value: '#33ff77', label: 'Green' },
  { id: 'lens3', value: '#ffcc00', label: 'Hazel' },
  { id: 'lens4', value: '#9966ff', label: 'Violet' },
];

export const ACCESSORIES: AccessoryOption[] = [
  { id: 'crown', label: 'Princess Crown', icon: '👑' },
  { id: 'bow', label: 'Pink Bow', icon: '🎀' },
  { id: 'heart', label: 'Heart Earrings', icon: '💕' },
  { id: 'star', label: 'Star Clip', icon: '⭐' },
  { id: 'none', label: 'Clear All', icon: '❌' },
];

export const OUTFITS: OutfitOption[] = [
  { id: 'pink_star', color: '#ff66b2', label: 'Pink Stars', icon: '👗', pattern: 'stars' },
  { id: 'purple_glam', color: '#9933ff', label: 'Purple Glam', icon: '👗', pattern: 'none' },
  { id: 'blue_princess', color: '#33ccff', label: 'Sky Dress', icon: '👗', pattern: 'hearts' },
  { id: 'yellow_sunny', color: '#ffdb4d', label: 'Sunny Day', icon: '👗', pattern: 'none' },
  { id: 'white_lace', color: '#ffffff', label: 'Snow White', icon: '👗', pattern: 'stars' },
  { id: 'rainbow_magic', color: '#ff99ff', label: 'Magic Pink', icon: '👗', pattern: 'none' },
];
