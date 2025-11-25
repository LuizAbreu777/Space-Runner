import { createPixelHelper } from '../utils/SpriteHelper.js';

/**
 * Cria todos os sprites de obstáculos
 */
export function createObstacleSprites(scene) {
  createAsteroid(scene);
  createBurningAsteroid(scene);
  createComet(scene);
  createMeteor(scene);
  createBrokenSatellite(scene);
  createLargeAsteroid(scene);
  createIrregularAsteroid(scene);
  createGoldenSatellite(scene);
  createUFO(scene);
  createSpaceJunk(scene);
}

function createAsteroid(scene) {
  const g = scene.add.graphics();
  const p = createPixelHelper(g);
  const rock = 0x8d6e63;
  const rockDark = 0x5d4037;
  const crater = 0x3e2723;
  const outline = 0xcccccc;
  p(outline, 4, 8, 24, 16);
  p(outline, 8, 4, 16, 24);
  p(outline, 6, 6, 20, 20);
  p(rock, 4, 8, 24, 16);
  p(rock, 8, 4, 16, 24);
  p(rock, 6, 6, 20, 20);
  p(rockDark, 20, 20, 6, 6);
  p(crater, 10, 10, 4, 4);
  p(rockDark, 10, 10, 4, 1);
  p(crater, 20, 12, 3, 3);
  g.generateTexture('obstacle-asteroid', 32, 32);
  g.destroy();
}

function createBurningAsteroid(scene) {
  const g = scene.add.graphics();
  const p = createPixelHelper(g);
  const rock = 0x6d4c35;
  const rockDark = 0x4a3423;
  const crater = 0x3e2723;
  const outline = 0xaaaaaa;
  p(outline, 4, 8, 24, 16);
  p(outline, 8, 4, 16, 24);
  p(rock, 4, 8, 24, 16);
  p(rock, 8, 4, 16, 24);
  p(rock, 6, 6, 20, 20);
  p(rockDark, 20, 20, 6, 6);
  p(crater, 10, 10, 4, 4);
  p(rockDark, 10, 10, 4, 1);
  p(crater, 20, 12, 3, 3);
  p(0xFF6600, 0, 24, 32, 6);
  p(0xFF8800, 2, 26, 28, 4);
  p(0xFFFF00, 4, 25, 24, 3);
  p(0xFFCC00, 6, 26, 20, 2);
  p(0xFFFFFF, 12, 27, 8, 1);
  p(0xFF8800, 3, 20, 3, 3);
  p(0xFF8800, 26, 20, 3, 3);
  p(0xFFAA00, 7, 18, 2, 2);
  p(0xFFAA00, 23, 18, 2, 2);
  p(0xFFFF00, 14, 19, 4, 2);
  g.generateTexture('obstacle-burning', 32, 32);
  g.destroy();
}

function createComet(scene) {
  const g = scene.add.graphics();
  const p = createPixelHelper(g);
  p(0xAAAAAA, 10, 10, 12, 12);
  p(0x888888, 12, 12, 8, 8);
  p(0xCCCCCC, 13, 13, 6, 6);
  p(0x00AAFF, 22, 8, 10, 16);
  p(0x00CCFF, 24, 6, 8, 20);
  p(0x88DDFF, 26, 4, 6, 24);
  p(0xAAEEFF, 28, 2, 4, 28);
  p(0xFFFFFF, 30, 0, 2, 32);
  p(0xFFFFFF, 24, 8, 2, 2);
  p(0xFFFFFF, 26, 12, 2, 2);
  p(0xFFFFFF, 28, 16, 2, 2);
  p(0xFFFFFF, 26, 20, 2, 2);
  p(0xFFFFFF, 24, 24, 2, 2);
  g.generateTexture('obstacle-comet', 32, 32);
  g.destroy();
}

function createMeteor(scene) {
  const g = scene.add.graphics();
  const p = createPixelHelper(g);
  const outline = 0xaaaaaa;
  const rock = 0x777777;
  const rockDark = 0x555555;
  const glow = 0xbbbbbb;
  p(outline, 10, 10, 12, 12);
  p(outline, 12, 8, 8, 16);
  p(rock, 12, 12, 8, 8);
  p(rockDark, 14, 14, 4, 4);
  p(glow, 15, 15, 2, 2);
  p(0xFFCC00, 20, 8, 12, 16);
  p(0xFFEE00, 22, 6, 10, 20);
  p(0xFFFF00, 24, 4, 8, 24);
  p(0xFFFFFF, 26, 2, 6, 28);
  p(0xFFFFFF, 22, 10, 2, 2);
  p(0xFFFFFF, 24, 14, 2, 2);
  p(0xFFFFFF, 26, 18, 2, 2);
  p(0xFFFFFF, 24, 22, 2, 2);
  g.generateTexture('obstacle-meteor', 32, 32);
  g.destroy();
}

function createBrokenSatellite(scene) {
  const g = scene.add.graphics();
  const p = createPixelHelper(g);
  const gold = 0xffca28;
  const silver = 0xe0e0e0;
  const darkSilver = 0x9e9e9e;
  const redLight = 0xf44336;
  const broken = 0x666666;
  p(gold, 0, 10, 8, 12);
  p(gold, 24, 10, 8, 12);
  p(broken, 2, 10, 4, 6);
  p(broken, 26, 12, 4, 6);
  p(darkSilver, 8, 15, 16, 2);
  p(silver, 10, 8, 12, 16);
  p(darkSilver, 10, 20, 12, 4);
  p(redLight, 14, 10, 4, 4);
  p(broken, 12, 12, 8, 2);
  p(broken, 14, 16, 4, 1);
  p(broken, 14, 2, 4, 2);
  p(broken, 13, 28, 6, 2);
  p(broken, 2, 5, 4, 4);
  p(broken, 26, 6, 4, 4);
  p(broken, 4, 24, 3, 3);
  g.generateTexture('obstacle-satellite', 32, 32);
  g.destroy();
}

function createIrregularAsteroid(scene) {
  const g = scene.add.graphics();
  const p = createPixelHelper(g);
  const rock = 0xa67c52;
  const rockDark = 0x6d4c35;
  const crater = 0x4a3423;
  const outline = 0xcccccc;
  p(outline, 3, 7, 26, 18);
  p(outline, 7, 3, 18, 26);
  p(outline, 5, 5, 22, 22);
  p(rock, 4, 8, 24, 16);
  p(rock, 8, 4, 16, 24);
  p(rock, 6, 6, 20, 20);
  p(rockDark, 20, 20, 6, 6);
  p(crater, 10, 10, 4, 4);
  p(rockDark, 10, 10, 4, 1);
  p(crater, 20, 12, 3, 3);
  g.generateTexture('obstacle-irregular', 32, 32);
  g.destroy();
}

function createGoldenSatellite(scene) {
  const g = scene.add.graphics();
  const p = createPixelHelper(g);
  const gold = 0xffca28;
  const silver = 0xe0e0e0;
  const darkSilver = 0x9e9e9e;
  const redLight = 0xf44336;
  p(gold, 0, 10, 8, 12);
  p(gold, 24, 10, 8, 12);
  p(darkSilver, 8, 15, 16, 2);
  p(silver, 10, 8, 12, 16);
  p(darkSilver, 10, 20, 12, 4);
  p(redLight, 14, 10, 4, 4);
  g.generateTexture('obstacle-golden-satellite', 32, 32);
  g.destroy();
}

function createUFO(scene) {
  const g = scene.add.graphics();
  const p = createPixelHelper(g);
  const ufoGlass = 0xb2ebf2;
  const ufoBody = 0x9c27b0;
  const ufoDark = 0x4a148c;
  const alienSkin = 0x76ff03;
  const lights = 0xffff00;
  p(ufoGlass, 11, 4, 10, 8);
  p(alienSkin, 14, 6, 4, 4);
  p(0x000000, 15, 7, 1, 1);
  p(0x000000, 17, 7, 1, 1);
  p(ufoBody, 4, 12, 24, 8);
  p(ufoDark, 4, 18, 24, 2);
  p(lights, 6, 16, 2, 2);
  p(lights, 15, 17, 2, 2);
  p(lights, 24, 16, 2, 2);
  g.generateTexture('obstacle-ufo', 32, 32);
  g.destroy();
}

function createSpaceJunk(scene) {
  const g = scene.add.graphics();
  const p = createPixelHelper(g);
  const canRed = 0xdb0000;
  const canSilver = 0xc0c0c0;
  const canWhite = 0xffffff;
  p(canRed, 10, 6, 12, 20);
  p(canSilver, 10, 6, 12, 2);
  p(canSilver, 10, 24, 12, 2);
  p(canWhite, 10, 14, 12, 4);
  p(canRed, 14, 15, 2, 2);
  p(0x999999, 14, 4, 4, 2);
  g.generateTexture('obstacle-space-junk', 32, 32);
  g.destroy();
}

function createLargeAsteroid(scene) {
  const g = scene.add.graphics();
  const p = createPixelHelper(g);
  const rock = 0x8d6e63;
  const rockDark = 0x5d4037;
  const crater = 0x3e2723;
  const outline = 0xcccccc;
  p(outline, 2, 2, 28, 28);
  p(outline, 4, 0, 24, 32);
  p(outline, 0, 4, 32, 24);
  p(rock, 2, 2, 28, 28);
  p(rock, 4, 0, 24, 32);
  p(rock, 0, 4, 32, 24);
  p(rockDark, 4, 4, 24, 24);
  p(rockDark, 6, 6, 20, 20);
  p(rockDark, 8, 8, 16, 16);
  p(crater, 6, 6, 8, 8);
  p(crater, 20, 8, 6, 6);
  p(crater, 8, 20, 6, 6);
  p(crater, 22, 22, 4, 4);
  p(crater, 4, 18, 4, 4);
  p(0xaaaaaa, 4, 4, 6, 6);
  p(0xaaaaaa, 22, 22, 6, 6);
  p(0x999999, 10, 2, 4, 4);
  g.generateTexture('obstacle-large', 32, 32);
  g.destroy();
}

