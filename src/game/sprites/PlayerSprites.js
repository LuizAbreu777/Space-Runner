import { createPixelHelper } from '../utils/SpriteHelper.js';

/**
 * Cria sprites do jogador (astronauta e foguete)
 */
export function createPlayerSprites(scene) {
  createHighResAstronaut(scene);
  createStarSprite(scene);
}

function createHighResAstronaut(scene) {
  const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
  const p = createPixelHelper(graphics);
  
  // Paleta de Cores Estendida
  const C = {
    rocketWhite: 0xeaeaea,
    rocketGrey: 0xbdc3c7,
    rocketDark: 0x7f8c8d,
    rocketShadow: 0x2c3e50,
    redLight: 0xff6b6b,
    redBase: 0xee5253,
    redDark: 0xc0392b,
    redShadow: 0x802020,
    glassLight: 0x48dbfb,
    glassBase: 0x0abde3,
    glassDark: 0x0a7d9e,
    astroWhite: 0xffffff,
    astroGrey: 0xdff9fb,
    astroShadow: 0xc7ecee,
    visorBase: 0x30336b,
    visorDark: 0x130f40,
    visorGlint: 0xff7979
  };

  // FOGUETE
  p(C.redDark, 30, 10, 8, 8); 
  p(C.redShadow, 30, 18, 8, 2);
  p(C.rocketShadow, 8, 20, 34, 14);
  p(C.rocketDark, 8, 19, 32, 12);
  p(C.rocketGrey, 8, 18, 30, 10);
  p(C.rocketWhite, 8, 18, 26, 6);
  p(C.redBase, 0, 18, 8, 12);
  p(C.redLight, 2, 19, 4, 4);
  p(C.redDark, 0, 26, 8, 4);
  p(C.redShadow, 2, 28, 4, 2);
  p(C.redBase, 26, 22, 12, 4);
  p(C.redDark, 26, 26, 12, 1);
  p(C.rocketShadow, 14, 21, 8, 8);
  p(C.glassBase, 15, 22, 6, 6);
  p(C.glassLight, 16, 23, 2, 2);
  p(C.glassDark, 18, 25, 3, 3);
  p(C.rocketDark, 38, 21, 4, 8);
  p(C.rocketShadow, 40, 22, 4, 6);

  // ASTRONAUTA
  p(C.astroShadow, 20, 16, 4, 4);
  p(C.astroGrey, 24, 17, 3, 3);
  p(C.astroGrey, 26, 6, 6, 10);
  p(C.astroShadow, 30, 6, 2, 10);
  p(C.astroWhite, 16, 8, 10, 10);
  p(C.astroGrey, 16, 14, 10, 4);
  p(C.astroShadow, 19, 10, 4, 3);
  p(C.redBase, 20, 11, 1, 1);
  p(C.glassBase, 22, 11, 1, 1);
  p(C.astroWhite, 18, 17, 5, 5);
  p(C.astroGrey, 21, 19, 4, 4);
  p(C.astroShadow, 21, 22, 4, 1);
  p(C.astroWhite, 14, 0, 14, 12); 
  p(C.astroGrey, 14, 9, 14, 3);
  p(C.visorDark, 16, 2, 10, 7);
  p(C.visorBase, 17, 3, 8, 5);
  p(C.redLight, 17, 3, 3, 2);
  p(C.visorGlint, 23, 6, 1, 1);
  p(C.astroWhite, 12, 8, 4, 4);
  p(C.astroWhite, 10, 4, 4, 5);
  p(C.astroGrey, 9, 1, 5, 4); 
  p(C.astroWhite, 10, 2, 3, 2);

  graphics.generateTexture('astronautaDeluxe', 48, 48);
  graphics.destroy();
}

function createStarSprite(scene) {
  const starGraphics = scene.add.graphics();
  starGraphics.fillStyle(0xFFFFFF);
  starGraphics.fillRect(2, 0, 2, 6);
  starGraphics.fillRect(0, 2, 6, 2);
  starGraphics.fillRect(2, 2, 2, 2);
  starGraphics.generateTexture('star', 6, 6);
  starGraphics.destroy();
}

