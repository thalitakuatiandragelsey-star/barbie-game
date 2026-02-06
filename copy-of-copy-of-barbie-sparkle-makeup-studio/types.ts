
export type MakeupCategory = 'lips' | 'eyes' | 'face' | 'accessories' | 'outfit';

export interface MakeupState {
  lipstick: string;
  eyeshadow: string;
  blush: string;
  eyeColor: string;
  accessory: string | null;
  outfit: string;
}

export interface ColorOption {
  id: string;
  value: string;
  label: string;
}

export interface AccessoryOption {
  id: string;
  label: string;
  icon: string;
}

export interface OutfitOption {
  id: string;
  color: string;
  label: string;
  icon: string;
  pattern?: 'stars' | 'hearts' | 'none';
}
