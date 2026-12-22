import { PhotoRecord } from '../types/archive';

export function makePlaceholderPhotos(
  stateCode: string,
  stateName: string,
  day: number,
  date: string,
  location: string,
  slots: { title: string; caption: string; category: PhotoRecord['category'] }[]
): PhotoRecord[] {
  return slots.map((slot, idx) => {
    const seq = String(idx + 1).padStart(2, '0');
    const id = `${stateCode.toLowerCase()}-ph-d${day}-${seq}`;
    return {
      id,
      figureNumber: `Fig. ${stateCode}-D${day}-${seq}`,
      day,
      date,
      title: slot.title,
      caption: slot.caption,
      location,
      photographer: 'Pending Upload',
      cameraSpec: 'Upload slot ready (JPG / PNG / WebP)',
      category: slot.category,
      src: '',
      isPlaceholder: true,
      placeholderLabel: `${stateName} · Day ${day} Photo Slot ${seq}`,
    };
  });
}
