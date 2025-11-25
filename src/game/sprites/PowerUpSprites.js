import { createPixelHelper } from '../utils/SpriteHelper.js';

/**
 * Cria sprites de power-ups
 */
export function createPowerUpSprites(scene) {
  createShield(scene);
}

function createShield(scene) {
  const g = scene.add.graphics();
  const p = createPixelHelper(g);
  const shieldBlue = 0x4a9eff;
  const shieldLight = 0x7bb3ff;
  const shieldDark = 0x2e5fcc;
  const shieldOutline = 0x1a3d99;
  const shieldSilver = 0xc0c0c0;
  
  // Contorno do escudo
  p(shieldOutline, 12, 4, 8, 1);
  p(shieldOutline, 10, 5, 12, 1);
  p(shieldOutline, 8, 6, 16, 1);
  p(shieldOutline, 6, 7, 20, 1);
  p(shieldOutline, 4, 8, 24, 1);
  p(shieldOutline, 3, 9, 26, 1);
  p(shieldOutline, 2, 10, 28, 1);
  p(shieldOutline, 2, 11, 28, 1);
  p(shieldOutline, 2, 12, 28, 1);
  p(shieldOutline, 2, 13, 28, 1);
  p(shieldOutline, 2, 14, 28, 1);
  p(shieldOutline, 2, 15, 28, 1);
  p(shieldOutline, 2, 16, 28, 1);
  p(shieldOutline, 2, 17, 28, 1);
  p(shieldOutline, 3, 18, 26, 1);
  p(shieldOutline, 4, 19, 24, 1);
  p(shieldOutline, 6, 20, 20, 1);
  p(shieldOutline, 8, 21, 16, 1);
  p(shieldOutline, 10, 22, 12, 1);
  p(shieldOutline, 12, 23, 8, 1);
  p(shieldOutline, 14, 24, 4, 1);
  
  // Corpo do escudo
  p(shieldBlue, 13, 5, 6, 1);
  p(shieldBlue, 11, 6, 10, 1);
  p(shieldBlue, 9, 7, 14, 1);
  p(shieldBlue, 7, 8, 18, 1);
  p(shieldBlue, 5, 9, 22, 1);
  p(shieldBlue, 4, 10, 24, 1);
  p(shieldBlue, 3, 11, 26, 1);
  p(shieldBlue, 3, 12, 26, 1);
  p(shieldBlue, 3, 13, 26, 1);
  p(shieldBlue, 3, 14, 26, 1);
  p(shieldBlue, 3, 15, 26, 1);
  p(shieldBlue, 3, 16, 26, 1);
  p(shieldBlue, 3, 17, 26, 1);
  p(shieldBlue, 4, 18, 24, 1);
  p(shieldBlue, 5, 19, 22, 1);
  p(shieldBlue, 7, 20, 18, 1);
  p(shieldBlue, 9, 21, 14, 1);
  p(shieldBlue, 11, 22, 10, 1);
  p(shieldBlue, 13, 23, 6, 1);
  
  // Destaques e brilho
  p(shieldLight, 14, 7, 4, 1);
  p(shieldLight, 12, 8, 8, 1);
  p(shieldLight, 10, 9, 12, 1);
  p(shieldLight, 8, 10, 16, 1);
  p(shieldLight, 6, 11, 20, 1);
  p(shieldLight, 5, 12, 22, 1);
  p(shieldLight, 5, 13, 22, 1);
  p(shieldLight, 5, 14, 22, 1);
  p(shieldLight, 5, 15, 22, 1);
  p(shieldLight, 6, 16, 20, 1);
  p(shieldLight, 8, 17, 16, 1);
  p(shieldLight, 10, 18, 12, 1);
  p(shieldLight, 12, 19, 8, 1);
  p(shieldLight, 14, 20, 4, 1);
  
  // Sombra interna
  p(shieldDark, 6, 12, 20, 4);
  
  // Cruz no centro
  p(shieldSilver, 14, 12, 4, 1);
  p(shieldSilver, 15, 11, 2, 3);
  p(shieldSilver, 14, 13, 4, 1);
  
  g.generateTexture('powerup-shield', 32, 32);
  g.destroy();
}

