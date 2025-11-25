/**
 * Sistema de partículas para efeitos visuais
 */
export class ParticleSystem {
  constructor(scene) {
    this.scene = scene;
    this.explosionEmitter = null;
    this.rocketFire = null;
  }

  init() {
    this.createExplosionParticle();
    this.createExplosionEmitter();
    this.createFireParticle();
  }

  createExplosionParticle() {
    const particleGraphics = this.scene.make.graphics({ x: 0, y: 0, add: false });
    particleGraphics.fillStyle(0xffffff, 1);
    particleGraphics.fillRect(0, 0, 4, 4);
    particleGraphics.generateTexture('softParticle', 4, 4);
    particleGraphics.destroy();
  }

  createExplosionEmitter() {
    this.explosionEmitter = this.scene.add.particles(0, 0, 'softParticle', {
      speed: { min: 80, max: 400 },
      angle: { min: 0, max: 360 },
      scale: { start: 6, end: 0 },
      alpha: { start: 1, end: 0 },
      blendMode: 'ADD',
      lifespan: { min: 600, max: 1000 },
      tint: [0xffaa00, 0xff4400, 0xff6600, 0xffffff],
      gravityY: 50,
      emitting: false,
      quantity: 1
    });
  }

  createFireParticle() {
    const fireGraphics = this.scene.make.graphics({ x: 0, y: 0, add: false });
    fireGraphics.fillStyle(0xffffff, 1);
    fireGraphics.fillRect(0, 0, 3, 3);
    fireGraphics.generateTexture('fireParticle', 3, 3);
    fireGraphics.destroy();
  }

  createRocketFire() {
    this.rocketFire = this.scene.add.particles(0, 0, 'fireParticle', {
      speed: { min: 100, max: 200 },
      angle: { min: 160, max: 200 },
      scale: { start: 4, end: 1 },
      alpha: { start: 1, end: 0.3 },
      blendMode: 'ADD',
      lifespan: 300,
      tint: [0xffaa00, 0xff4400, 0xff6600],
      frequency: 10,
      emitting: true
    });
  }

  updateRocketFirePosition(rocket) {
    if (!rocket || !this.rocketFire) return;
    
    const useDeluxe = rocket.texture.key === 'astronautaDeluxe';
    const offsetX = useDeluxe ? -44 : -54;
    const offsetY = -5;
    
    this.rocketFire.setPosition(rocket.x + offsetX, rocket.y + offsetY);
  }

  setRocketFireVisible(visible) {
    if (this.rocketFire) {
      this.rocketFire.setVisible(visible);
    }
  }

  explode(x, y, quantity = 100) {
    if (this.explosionEmitter) {
      this.explosionEmitter.explode(quantity, x, y);
    }
  }
}

