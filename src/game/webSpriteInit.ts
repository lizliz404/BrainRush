import rosterUrl from '../assets/pixel-roster.png';
import { setSpriteImageLoader, SpriteImageLike } from './characterSprites';

let initialized = false;

export const initWebSpriteAtlas = (): void => {
  if (initialized || typeof Image === 'undefined') return;
  initialized = true;
  setSpriteImageLoader((onReady) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => onReady(img as unknown as SpriteImageLike);
    img.src = rosterUrl;
    return img as unknown as SpriteImageLike;
  });
};
