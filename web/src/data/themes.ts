/** Colours and fonts live in styles/themes.css, under [data-theme='id']. */
export const THEMES = [
  { id: 'void', name: 'Void', dark: true, about: 'True black for AMOLED. Geist' },
  { id: 'arc', name: 'Arc', dark: true, about: 'Deep navy and cyan. Space Grotesk' },
  { id: 'graphite', name: 'Graphite', dark: true, about: 'Neutral grey and lime. Manrope' },
  { id: 'dusk', name: 'Dusk', dark: true, about: 'Plum and rose. Outfit' },
  { id: 'dark', name: 'Lamplight', dark: true, about: 'The original, warm. Fraunces' },
  { id: 'mist', name: 'Mist', dark: false, about: 'Cool and airy. Figtree' },
  { id: 'studio', name: 'Studio', dark: false, about: 'Black on white. Geist' },
  { id: 'sage', name: 'Sage', dark: false, about: 'Soft green. Outfit' },
  { id: 'light', name: 'Paper', dark: false, about: 'The original, warm. Fraunces' },
] as const;
export type ThemeId = (typeof THEMES)[number]['id'];
export const themeOf = (id: unknown, dark: boolean) => THEMES.find((t) => t.id === id && t.dark === dark);
