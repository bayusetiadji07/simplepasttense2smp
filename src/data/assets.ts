import type { AvatarId } from '../types/app';

export const APP_ASSETS = {
  hero: '/src/assets/images/hero_time_adventure_1798164615050.jpg',
  map: '/src/assets/images/map_past_world_1798164619824.jpg',
  beachHoliday: '/src/assets/images/story_beach_holiday_1798164620423.jpg',
  avatarBoy: '/src/assets/images/avatar_explorer_boy_1798164616712.jpg',
  avatarGirl: '/src/assets/images/avatar_explorer_girl_1798164616119.jpg',
} as const;

export interface AvatarOption {
  id: AvatarId;
  label: string;
  image?: string;
  monogram?: string;
  bgClass: string;
  textClass: string;
}

export const AVATAR_OPTIONS: AvatarOption[] = [
  {
    id: 'explorer_boy',
    label: 'Raka Explorer',
    image: APP_ASSETS.avatarBoy,
    bgClass: 'bg-[#FFFDF5]',
    textClass: 'text-[#1E3A8A]',
  },
  {
    id: 'explorer_girl',
    label: 'Nadia Explorer',
    image: APP_ASSETS.avatarGirl,
    bgClass: 'bg-[#FFFDF5]',
    textClass: 'text-[#1E3A8A]',
  },
  {
    id: 'compass_cadet',
    label: 'Time Cadet',
    monogram: 'TC',
    bgClass: 'bg-[#1E3A8A]',
    textClass: 'text-[#FBBF24]',
  },
  {
    id: 'journal_scout',
    label: 'Story Scout',
    monogram: 'SS',
    bgClass: 'bg-[#0D9488]',
    textClass: 'text-white',
  },
];
