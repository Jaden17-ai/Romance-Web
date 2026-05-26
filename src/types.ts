export interface RomanceTheme {
  id: string;
  name: string;
  bgClass: string;
  cardClass: string;
  accentColor: string;
  textColor: string;
  subtextColor: string;
  borderColor: string;
  emojiType: string[];
  fontFamily: string;
  particles: 'hearts' | 'stars' | 'cherry-blossoms' | 'sparkles';
  soundVibe: string;
}

export interface LoveLetter {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
  emoji: string;
}

export interface FloatingMemoryItem {
  id: string;
  imageUrl: string;
  caption: string;
  rotation: number;
}
