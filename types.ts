
export enum ArtStyle {
  TRADITIONAL = 'Traditional Tet (Áo Dài, Flowers)',
  MODERN = 'Modern Minimalist',
  CYBERPUNK = 'Neo-Saigon Cyberpunk',
  LACQUER = 'Sơn Mài (Vietnamese Lacquer)',
  OIL_PAINTING = 'Classic Oil Painting',
  RE_RENDER = '3D Pixar-Style Render'
}

export enum AspectRatio {
  LANDSCAPE = '16:9',
  PORTRAIT = '9:16',
  SQUARE = '1:1'
}

export enum Resolution {
  R4K = '4K (3840x2160)',
  R8K = '8K (7680x4320)'
}

export interface GenerationSettings {
  style: ArtStyle;
  aspectRatio: AspectRatio;
  resolution: Resolution;
  promptEnhancement: string;
}
