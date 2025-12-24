
import React from 'react';
import { ArtStyle } from './types';

export const STYLE_PRESETS: Record<ArtStyle, string> = {
  [ArtStyle.TRADITIONAL]: "Vietnamese traditional Tet holiday, wearing a luxurious Áo Dài, surrounded by apricot blossoms (hoa mai) and peach blossoms (hoa đào), warm golden lighting, elegant atmosphere.",
  [ArtStyle.MODERN]: "Contemporary Vietnamese fashion, clean studio lighting, minimalist background with abstract Tet motifs, high-end editorial style.",
  [ArtStyle.CYBERPUNK]: "Futuristic Neo-Saigon, neon red and gold lights, wearing high-tech traditional inspired armor, holographic fire horse in background, rain-slicked streets.",
  [ArtStyle.LACQUER]: "Traditional Vietnamese lacquerware style (Sơn Mài), deep reds, gold leaf textures, cracked eggshell details, masterpiece quality, cultural depth.",
  [ArtStyle.OIL_PAINTING]: "Rich textured oil painting, dramatic chiaroscuro lighting, classical portrait of a person during Tet festival, heavy brushwork.",
  [ArtStyle.RE_RENDER]: "3D stylized character render, Pixar style, extremely detailed skin and fabric textures, cute vibrant Tet accessories, cinematic 3D lighting."
};

export const VIETNAMESE_MONTHS = [
  'Tháng Một', 'Tháng Hai', 'Tháng Ba', 'Tháng Tư', 'Tháng Năm', 'Tháng Sáu',
  'Tháng Bảy', 'Tháng Tám', 'Tháng Chín', 'Tháng Mười', 'Tháng Mười Một', 'Tháng Mười Hai'
];

export const DAYS_OF_WEEK = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
