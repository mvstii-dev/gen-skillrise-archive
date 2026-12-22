export interface PartnerLogo {
  id: 'city-boy-movement' | 'ay' | 'apc' | 'gen-skillrise' | 'outliers-mini-factories';
  label: string;
  src: string;
  alt: string;
  /** Keep pure white blend for black-on-white logo JPEG */
  blendMultiply?: boolean;
  /** Background tint behind framed logo tile */
  frameBgClass?: string;
}

/**
 * Sponsor and supporting partner logos supplied by the user.
 * Do not invent graphical logos or substitute AI-generated marks.
 */
export const PARTNER_LOGOS: PartnerLogo[] = [
  {
    id: 'apc',
    label: 'APC',
    src: '/assets/aistudio/3515584b-dc36-4c6f-99b1-a4aaeca7f06f_a33844e2.jpeg',
    alt: 'APC logo',
    frameBgClass: 'bg-white',
  },
  {
    id: 'city-boy-movement',
    label: 'City Boy Movement',
    src: '/assets/aistudio/8fe94c6f-0240-4de4-b397-e6995d3138e0_b8c617d5.jpeg',
    alt: 'City Boy Movement logo',
    blendMultiply: true,
    frameBgClass: 'bg-white',
  },
  {
    id: 'ay',
    label: 'AY',
    src: '/assets/aistudio/c61d8080-2ba0-4983-b31b-418a5cda4231_183a3f02.jpeg',
    alt: 'AY logo',
    frameBgClass: 'bg-[#C4C4C4]/35',
  },
  {
    id: 'outliers-mini-factories',
    label: 'Outliers Institute – Mini Factories',
    src: '/assets/outliers-mini-factories-logo.png',
    alt: 'Outliers Institute Mini Factories logo',
    frameBgClass: 'bg-black',
  },
  {
    id: 'gen-skillrise',
    label: 'GEN SKILLRISE Vocational Hub',
    src: '/assets/gen-skillrise-logo.png',
    alt: 'GEN SKILLRISE Vocational Hub logo',
    blendMultiply: true,
    frameBgClass: 'bg-white',
  },
];
