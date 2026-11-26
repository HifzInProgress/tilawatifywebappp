import heroBannerAsset from '@/src/assets/images/app_banner_1795710448321.jpg';
import { assetUrl } from '@/src/constants/assets';

export type ReciterStyle = 'Melodic' | 'Reflective' | 'Powerful';

export interface Reciter {
  id: string;
  name: string;
  shortName: string;
  country: string;
  style: ReciterStyle;
  surahCount: number;
  folder: string;
  portrait: string;
  objectPosition: string;
  isLogoFallback?: boolean;
  bio: string;
  highlight: string;
}

export interface PreviewSurah {
  number: string;
  index: number;
  name: string;
  arabicName: string;
  meaning: string;
  ayahs: number;
}

export const HERO_BANNER_IMAGE = heroBannerAsset;

export const RECITERS: Reciter[] = [
  {
    id: 'mishary',
    name: 'Mishary Rashid Alafasy',
    shortName: 'Mishary Alafasy',
    country: 'Kuwait',
    style: 'Melodic',
    surahCount: 114,
    folder: 'mishary-alafasy/r1',
    portrait: assetUrl('assets/aistudio/mishary__1__5d3fd771.webp'),
    objectPosition: 'object-[50%_18%]',
    bio: 'Imam of the Grand Mosque in Kuwait, celebrated worldwide for crystal-clear tajwid, balanced pacing, and deeply lyrical cadences.',
    highlight: 'Clear articulation ideal for daily listening and memorization.',
  },
  {
    id: 'sudais',
    name: 'Abdul Rahman Al-Sudais',
    shortName: 'Al-Sudais',
    country: 'Saudi Arabia',
    style: 'Powerful',
    surahCount: 114,
    folder: 'abdulrahman-sudais/r1',
    portrait: assetUrl('assets/aistudio/sudais_51510242.webp'),
    objectPosition: 'object-[50%_18%]',
    bio: 'Chief Imam of Masjid al-Haram in Makkah whose resonant, commanding voice has anchored Ramadan nights across generations.',
    highlight: 'Unmistakable Haramain presence with deep emotional gravity.',
  },
  {
    id: 'maher',
    name: 'Maher Al-Muaiqly',
    shortName: 'Maher Al-Muaiqly',
    country: 'Saudi Arabia',
    style: 'Reflective',
    surahCount: 114,
    folder: 'maher-muaiqly/r1',
    portrait: assetUrl('assets/aistudio/maher_e22ecdfa.webp'),
    objectPosition: 'object-[50%_18%]',
    bio: 'Imam of Masjid al-Haram known for a calm, unhurried cadence that gently invites contemplation and stillness of heart.',
    highlight: 'Measured, tranquil rhythm suited for quiet reflection.',
  },
  {
    id: 'yasser',
    name: 'Yasser Al-Dossari',
    shortName: 'Yasser Al-Dossari',
    country: 'Saudi Arabia',
    style: 'Powerful',
    surahCount: 114,
    folder: 'yasser-dosari/r1',
    portrait: assetUrl('assets/aistudio/bbd79c92c9b89eb5ea84ac1f95bf5406_2792d3d3.jpg'),
    objectPosition: 'object-[50%_32%]',
    bio: 'Imam of Masjid al-Haram whose expressive vocal shifts bring the dramatic weight and mercy of each Surah into sharp focus.',
    highlight: 'Rich vocal depth with deeply moving transitions.',
  },
  {
    id: 'saad',
    name: 'Saad Al-Ghamdi',
    shortName: 'Saad Al-Ghamdi',
    country: 'Saudi Arabia',
    style: 'Reflective',
    surahCount: 114,
    folder: 'saad-ghamdi/r1',
    portrait: assetUrl('assets/aistudio/b8751c3006139f004c4a530030598ea4_5e60aa2b.jpg'),
    objectPosition: 'object-[50%_20%]',
    bio: 'Renowned scholar and reciter whose warm, even-tempered recitation has been a steady companion for students of Hifz for decades.',
    highlight: 'Warm, steady phrasing trusted for Hifz revision.',
  },
  {
    id: 'hani',
    name: 'Hani Ar-Rifai',
    shortName: 'Hani Ar-Rifai',
    country: 'Saudi Arabia',
    style: 'Reflective',
    surahCount: 114,
    folder: 'hani-rifai/r1',
    portrait: assetUrl('assets/aistudio/tilawatify-logo-transparent_88143607.png'),
    objectPosition: 'object-center',
    isLogoFallback: true,
    bio: 'Jeddah-based imam known for a tender, heartfelt delivery that lends itself naturally to late-night prayer and quiet contemplation.',
    highlight: 'Intimate, heartfelt tone for peaceful moments.',
  },
  {
    id: 'basit',
    name: 'Abdul Basit Abdus Samad',
    shortName: 'Abdul Basit',
    country: 'Egypt',
    style: 'Melodic',
    surahCount: 114,
    folder: 'abdulbasit-abdulsamad/r3',
    portrait: assetUrl('assets/aistudio/1706b48bc7d9f15b100008898306be44_1eb41502.jpg'),
    objectPosition: 'object-[50%_24%]',
    bio: 'One of the most revered voices of the twentieth century, honored for breathtaking breath control and timeless classical Egyptian maqamat.',
    highlight: 'Timeless classical mastery preserved in full clarity.',
  },
];

export const TOP_QARI_IDS = ['sudais', 'maher', 'yasser'] as const;

export const PREVIEW_SURAHS: PreviewSurah[] = [
  {
    number: '001',
    index: 1,
    name: 'Al-Fatihah',
    arabicName: 'الفاتحة',
    meaning: 'The Opening',
    ayahs: 7,
  },
  {
    number: '055',
    index: 55,
    name: 'Ar-Rahman',
    arabicName: 'الرحمن',
    meaning: 'The Most Merciful',
    ayahs: 78,
  },
  {
    number: '067',
    index: 67,
    name: 'Al-Mulk',
    arabicName: 'الملك',
    meaning: 'The Sovereignty',
    ayahs: 30,
  },
  {
    number: '112',
    index: 112,
    name: 'Al-Ikhlas',
    arabicName: 'الإخلاص',
    meaning: 'The Sincerity',
    ayahs: 4,
  },
];

export function buildRecitationUrl(folder: string, surahNumber: string): string {
  return `https://cdn.mp3quran.net/audio/${folder}/${surahNumber}.mp3`;
}
