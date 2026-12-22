import { StateId } from '../types/archive';

/**
 * Official supplied state map assets.
 */
export const STATE_MAP_IMAGES: Record<StateId, string> = {
  sokoto: '/assets/aistudio/IMG_2076_46edff45.jpeg',
  kebbi: '/assets/aistudio/IMG_2078_77589e02.jpeg',
  zamfara: '/assets/aistudio/IMG_2077_e3828576.jpeg',
};

export const STATE_MAP_SLOT_IDS: Record<StateId, string> = {
  sokoto: 'state-map-sokoto',
  kebbi: 'state-map-kebbi',
  zamfara: 'state-map-zamfara',
};
