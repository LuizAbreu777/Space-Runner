import Phaser from 'phaser';
import { createPlayerSprites } from '../sprites/PlayerSprites.js';
import { createObstacleSprites } from '../sprites/ObstacleSprites.js';
import { createPowerUpSprites } from '../sprites/PowerUpSprites.js';
import { ParticleSystem } from '../systems/ParticleSystem.js';
import { AudioSystem } from '../systems/AudioSystem.js';
import { createPixelHelper } from '../utils/SpriteHelper.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
    this.score = 0;
    this.gameSpeed = 200;
    this.isGameOver = false;
    this.isPaused = false;
    this.level = 1;
    this.scoreForNextLevel = 500;
    this.baseObstacleDelay = 1000;
    this.combo = 0;
    this.comboMultiplier = 1;
    this.lastObstaclePassed = 0;
    this.highScore = parseInt(localStorage.getItem('astroRunnerHighScore') || '0');
    this.hasShield = false;
    this.shieldEndTime = 0;
  }

  preload() {
    this.load.image('astronaut-img', '/assets/astronaut.png').on('loaderror', () => {});
    this.load.image('rocket-img', '/assets/rocket.png').on('loaderror', () => {});
    this.createPixelArtAssets();
  }

  createPixelArtAssets() {
    createPlayerSprites(this);
    createObstacleSprites(this);
    createPowerUpSprites(this);
  }

  create() {
    this.cameras.main.setBounds(0, 0, 800, 600);
    
    this.stars = this.add.group();
    this.obstacles = this.add.group();
    this.powerUps = this.add.group();
    
    this.particles = new ParticleSystem(this);
    this.particles.init();
    this.particles.createRocketFire();
    
    this.audio = new AudioSystem();
    this.audio.startBackgroundMusic();
    
    this.createStarfield();
    
    const useDeluxe = this.textures.exists('astronautaDeluxe');
    const rocketKey = useDeluxe ? 'astronautaDeluxe' : (this.textures.exists('rocket-img') ? 'rocket-img' : 'rocket');
    const astronautKey = useDeluxe ? 'astronautaDeluxe' : (this.textures.exists('astronaut-img') ? 'astronaut-img' : 'astronaut');
    
    this.rocket = this.physics.add.sprite(150, 300, rocketKey);
    this.rocket.setCollideWorldBounds(true);
    
    this.astronaut = this.physics.add.sprite(150, 280, astronautKey);
    this.astronaut.setCollideWorldBounds(true);
    
    if (useDeluxe) {
      this.rocket.setScale(1.5);
      this.rocket.body.setSize(28, 28);
      this.astronaut.setScale(1.5);
      this.astronaut.body.setSize(28, 28);
      this.astronaut.setX(this.rocket.x);
      this.astronaut.setY(this.rocket.y - 5);
    } else {
      this.rocket.setScale(2.5);
      this.rocket.body.setSize(8, 11);
      this.astronaut.setScale(2.5);
      this.astronaut.body.setSize(10, 15);
      this.astronaut.setX(this.rocket.x);
      this.astronaut.setY(this.rocket.y - 20);
    }
    
    this.obstacleSpawnTimer = this.time.addEvent({
      delay: this.baseObstacleDelay,
      callback: this.spawnObstacle,
      callbackScope: this,
      loop: true
    });
    
    this.powerUpSpawnTimer = this.time.addEvent({
      delay: Phaser.Math.Between(15000, 20000),
      callback: this.spawnPowerUp,
      callbackScope: this,
      loop: true
    });
    
    this.shieldSprite = this.add.circle(0, 0, 40, 0x4a9eff, 0.3)
      .setStrokeStyle(3, 0x7bb3ff)
      .setVisible(false);
    
    this.cursors = this.input.keyboard.createCursorKeys();
    this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.escKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);
    
    this.escKey.on('down', () => {
      this.togglePause();
    });
    
    const pauseButton = document.getElementById('pauseButton');
    const resumeButton = document.getElementById('resumeButton');
    if (pauseButton) pauseButton.addEventListener('click', () => this.togglePause());
    if (resumeButton) resumeButton.addEventListener('click', () => this.togglePause());
    
    this.physics.add.overlap(
      this.rocket,
      this.obstacles,
      this.hitObstacle,
      null,
      this
    );
    this.physics.add.overlap(
      this.astronaut,
      this.obstacles,
      this.hitObstacle,
      null,
      this
    );
    
    this.physics.add.overlap(
      this.rocket,
      this.powerUps,
      this.collectPowerUp,
      null,
      this
    );
    
    this.physics.add.overlap(
      this.astronaut,
      this.powerUps,
      this.collectPowerUp,
      null,
      this
    );
    
    this.updateUI();
    this.updateHighScoreDisplay();
  }

  createStarfield() {
    for (let i = 0; i < 150; i++) {
      const x = Phaser.Math.Between(0, 800);
      const y = Phaser.Math.Between(0, 600);
      const star = this.add.sprite(x, y, 'star');
      const scale = Phaser.Math.FloatBetween(0.3, 2);
      star.setScale(scale);
      star.setAlpha(Phaser.Math.FloatBetween(0.4, 1));
      star.setData('speed', scale * 0.032);
      this.stars.add(star);
    }
  }

  spawnObstacle() {
    if (this.isGameOver) return;
    
    const y = Phaser.Math.Between(50, 550);
    
    const obstacleTypes = [
      { key: 'obstacle-asteroid', scale: 1, size: 32, speed: 1.0, rotate: false, oscillate: false },
      { key: 'obstacle-burning', scale: 1, size: 32, speed: 1.1, rotate: false, oscillate: false },
      { key: 'obstacle-comet', scale: 1, size: 32, speed: 1.2, rotate: false, oscillate: false },
      { key: 'obstacle-meteor', scale: 1, size: 32, speed: 1.3, rotate: false, oscillate: false },
      { key: 'obstacle-satellite', scale: 1, size: 32, speed: 1.0, rotate: false, oscillate: false },
      { key: 'obstacle-large', scale: 1, size: 32, speed: 0.9, rotate: false, oscillate: false },
      { key: 'obstacle-irregular', scale: 1, size: 32, speed: 1.0, rotate: true, oscillate: false },
      { key: 'obstacle-golden-satellite', scale: 1.5, size: 48, speed: 1.0, rotate: false, oscillate: false },
      { key: 'obstacle-ufo', scale: 2, size: 32, speed: 1.1, rotate: false, oscillate: true },
      { key: 'obstacle-space-junk', scale: 1.2, size: 32, speed: 1.0, rotate: true, oscillate: false }
    ];
    
    const type = obstacleTypes[Phaser.Math.Between(0, obstacleTypes.length - 1)];
    
    const obstacle = this.physics.add.sprite(850, y, type.key);
    obstacle.setScale(type.scale);
    const physicsSize = Math.floor(type.size * 0.75);
    obstacle.body.setSize(physicsSize, physicsSize);
    obstacle.setVelocityX(-this.gameSpeed * type.speed);
    
    const darkObstacles = ['obstacle-asteroid', 'obstacle-irregular', 'obstacle-satellite', 'obstacle-large'];
    obstacle.setTint(darkObstacles.includes(type.key) ? 0xdddddd : 0xffffff);
    obstacle.setAlpha(1);
    
    if (type.rotate) {
      obstacle.setAngularVelocity(
        type.key === 'obstacle-space-junk' 
          ? Phaser.Math.Between(200, 300) 
          : Phaser.Math.Between(-150, 150)
      );
    } else if (['obstacle-comet', 'obstacle-meteor'].includes(type.key)) {
      obstacle.setAngularVelocity(Phaser.Math.Between(-100, 100));
    }
    
    if (type.oscillate) {
      obstacle.setData('oscillate', true);
      obstacle.setData('oscillateSpeed', Phaser.Math.FloatBetween(0.7, 1.4));
      obstacle.setData('oscillateRange', Phaser.Math.Between(20, 40));
      obstacle.setData('oscillateStartY', y);
    }
    
    obstacle.setData('type', type.key);
    this.obstacles.add(obstacle);
  }

  spawnPowerUp() {
    if (this.isGameOver || this.isPaused) return;
    
    const y = Phaser.Math.Between(80, 520);
    const type = 'shield';
    
    const powerUp = this.physics.add.sprite(850, y, `powerup-${type}`);
    powerUp.setScale(1.0);
    powerUp.body.setSize(24, 24);
    powerUp.setVelocityX(-this.gameSpeed * 0.8);
    powerUp.setData('type', type);
    
    const glowColor = 0x4a9eff;
    
    const glow = this.add.circle(powerUp.x, powerUp.y, 24, glowColor, 0.4)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setScale(1.2);
    powerUp.setData('glow', glow);
    
    this.tweens.add({
      targets: glow,
      scale: { from: 1.0, to: 1.6 },
      alpha: { from: 0.6, to: 0.2 },
      duration: 800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    
    this.tweens.add({
      targets: powerUp,
      angle: 360,
      duration: 2000,
      repeat: -1,
      ease: 'Linear'
    });
    
    this.tweens.add({
      targets: powerUp,
      scale: { from: 0.9, to: 1.1 },
      duration: 600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    
    this.tweens.add({
      targets: powerUp,
      tint: { from: 0xffffff, to: glowColor },
      duration: 500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    
    this.powerUps.add(powerUp);
  }

  collectPowerUp(player, powerUp) {
    this.audio.playSound('collect');
    
    const glow = powerUp.getData('glow');
    if (glow) {
      glow.destroy();
    }
    
    this.particles.explode(powerUp.x, powerUp.y, 20);
    
    this.hasShield = true;
    this.shieldEndTime = this.time.now + 5000;
    this.shieldSprite.setVisible(true);
    this.audio.playSound('shield');
    
    powerUp.destroy();
    this.updateUI();
  }

  togglePause() {
    if (this.isGameOver) return;
    
    if (this.isPaused) {
      this.resumeGame();
    } else {
      this.pauseGame();
    }
  }

  pauseGame() {
    if (this.isPaused || this.isGameOver) return;
    
    this.isPaused = true;
    this.physics.pause();
    this.time.paused = true;
    this.particles.setRocketFireVisible(false);
    if (this.audio) {
      this.audio.setMusicVolume(0.03);
    }
    
    const pauseOverlay = document.getElementById('pauseOverlay');
    const pauseButton = document.getElementById('pauseButton');
    if (pauseOverlay) {
      pauseOverlay.style.display = 'block';
    }
    if (pauseButton) {
      pauseButton.textContent = 'Continuar';
    }
  }

  resumeGame() {
    if (!this.isPaused) return;
    
    this.isPaused = false;
    this.physics.resume();
    this.time.paused = false;
    this.particles.setRocketFireVisible(true);
    if (this.audio) {
      this.audio.setMusicVolume(0.08);
    }
    
    const pauseOverlay = document.getElementById('pauseOverlay');
    const pauseButton = document.getElementById('pauseButton');
    if (pauseOverlay) pauseOverlay.style.display = 'none';
    if (pauseButton) pauseButton.textContent = 'Pausar';
  }

  update() {
    if (this.isGameOver || this.isPaused) return;
    
    if (this.cursors.up.isDown || this.spaceKey.isDown) {
      this.rocket.setVelocityY(-400);
    } else if (this.cursors.down.isDown) {
      this.rocket.setVelocityY(400);
    } else {
      this.rocket.setVelocityY(this.rocket.body.velocity.y * 0.95);
    }
    
    if (this.rocket.y < 50) {
      this.rocket.y = 50;
      this.rocket.setVelocityY(0);
    }
    if (this.rocket.y > 550) {
      this.rocket.y = 550;
      this.rocket.setVelocityY(0);
    }
    
    const useDeluxe = this.astronaut.texture.key === 'astronautaDeluxe';
    const yOffset = useDeluxe ? -5 : -20;
    this.astronaut.setX(this.rocket.x);
    this.astronaut.setY(this.rocket.y + yOffset);
    
    this.particles.updateRocketFirePosition(this.rocket);
    
    this.stars.children.entries.forEach(star => {
      const starSpeed = star.getData('speed') || 0.032;
      star.x -= this.gameSpeed * starSpeed;
      if (star.x < -10) {
        star.x = 810;
        star.y = Phaser.Math.Between(0, 600);
      }
    });
    
    this.obstacles.children.entries.forEach(obstacle => {
      if (obstacle.getData('oscillate')) {
        const startY = obstacle.getData('oscillateStartY');
        const speed = obstacle.getData('oscillateSpeed');
        const range = obstacle.getData('oscillateRange');
        const oscillation = Math.sin(this.time.now * 0.01 * speed) * range;
        obstacle.y = startY + oscillation;
      }
      
      if (obstacle.x > 0 && obstacle.x < 800 && !obstacle.getData('nearMissChecked')) {
        const distance = Phaser.Math.Distance.Between(
          this.rocket.x, this.rocket.y,
          obstacle.x, obstacle.y
        );
        
        if (distance < 70 && distance > 40) {
          obstacle.setData('nearMissChecked', true);
          this.increaseCombo();
          
          this.tweens.add({
            targets: obstacle,
            alpha: 0.5,
            duration: 100,
            yoyo: true,
            repeat: 1
          });
        }
      }
      
      if (obstacle.x < -50) {
        const baseScore = 10;
        const comboBonus = Math.floor(this.combo / 5) * 5;
        const scoreGained = (baseScore + comboBonus) * this.comboMultiplier;
        this.score += Math.floor(scoreGained);
        this.lastObstaclePassed = this.time.now;
        
        obstacle.destroy();
        this.updateUI();
      }
    });
    
    this.powerUps.children.entries.forEach(powerUp => {
      const glow = powerUp.getData('glow');
      if (glow && glow.active) {
        glow.setPosition(powerUp.x, powerUp.y);
      }
      
      if (powerUp.x < -50) {
        if (glow && glow.active) {
          glow.destroy();
        }
        powerUp.destroy();
      }
    });
    
    if (this.hasShield && this.time.now < this.shieldEndTime) {
      this.shieldSprite.setPosition(this.rocket.x, this.rocket.y);
      const pulse = Math.sin(this.time.now * 0.01) * 0.1 + 0.9;
      this.shieldSprite.setAlpha(pulse);
    } else if (this.hasShield) {
      this.hasShield = false;
      this.shieldSprite.setVisible(false);
    }
    
    if (this.time.now % 100 < 50) {
      this.score += 1 * this.comboMultiplier;
      this.checkLevelUp();
      this.updateUI();
    }
    
    if (this.time.now - this.lastObstaclePassed > 5000 && this.combo > 0) {
      this.combo = Math.max(0, this.combo - 1);
      this.updateComboMultiplier();
      this.updateUI();
    }
  }

  hitObstacle(player, obstacle) {
    if (this.isGameOver) return;
    
    if (this.hasShield && this.time.now < this.shieldEndTime) {
      this.audio.playSound('shieldHit');
      this.hasShield = false;
      this.shieldEndTime = 0;
      this.shieldSprite.setVisible(false);
      obstacle.destroy();
      this.particles.explode(obstacle.x, obstacle.y, 30);
      return;
    }
    
    this.combo = 0;
    this.comboMultiplier = 1;
    this.updateUI();
    
    this.cameras.main.shake(300, 0.02);
    this.audio.playSound('crash');
    
    const collisionX = (player.x + obstacle.x) / 2;
    const collisionY = (player.y + obstacle.y) / 2;
    
    this.particles.explode(collisionX, collisionY, 100);
    
    this.time.delayedCall(50, () => {
      this.particles.explode(
        collisionX + Phaser.Math.Between(-20, 20),
        collisionY + Phaser.Math.Between(-20, 20),
        40
      );
    });
    
    this.time.delayedCall(300, () => {
      this.isGameOver = true;
      this.physics.pause();
      this.particles.setRocketFireVisible(false);
      if (this.audio) {
        this.audio.stopBackgroundMusic();
      }
      
      const isNewRecord = this.score > this.highScore;
      if (isNewRecord) {
        this.highScore = this.score;
        localStorage.setItem('astroRunnerHighScore', this.highScore.toString());
        this.updateHighScoreDisplay();
      }
      
      const gameOverDiv = document.getElementById('gameOver');
      const finalScoreSpan = document.getElementById('finalScore');
      const newRecordDiv = document.getElementById('newRecord');
      const finalHighScoreSpan = document.getElementById('finalHighScore');
      
      if (gameOverDiv && finalScoreSpan) {
        finalScoreSpan.textContent = this.score.toLocaleString('pt-BR');
        gameOverDiv.style.display = 'block';
        
        if (newRecordDiv && isNewRecord) {
          newRecordDiv.style.display = 'block';
        }
        
        if (finalHighScoreSpan) {
          finalHighScoreSpan.textContent = this.highScore.toLocaleString('pt-BR');
        }
      }
    });
  }
  
  increaseCombo() {
    this.combo++;
    this.updateComboMultiplier();
    this.lastObstaclePassed = this.time.now;
  }
  
  updateComboMultiplier() {
    if (this.combo >= 20) {
      this.comboMultiplier = 3;
    } else if (this.combo >= 10) {
      this.comboMultiplier = 2;
    } else if (this.combo >= 5) {
      this.comboMultiplier = 1.5;
    } else {
      this.comboMultiplier = 1;
    }
  }
  
  updateHighScoreDisplay() {
    const highScoreElement = document.getElementById('highScore');
    if (highScoreElement) highScoreElement.textContent = this.highScore.toLocaleString('pt-BR');
  }

  checkLevelUp() {
    if (this.score >= this.scoreForNextLevel) {
      this.level++;
      this.increaseDifficulty();
      this.scoreForNextLevel = 500 + (this.level - 1) * 200;
      this.showLevelUpEffect();
    }
  }

  increaseDifficulty() {
    this.gameSpeed += 30;
    const newDelay = Math.max(600, this.baseObstacleDelay - (this.level * 60));
    if (this.obstacleSpawnTimer) {
      this.obstacleSpawnTimer.delay = newDelay;
    }
  }

  showLevelUpEffect() {
    const levelElement = document.getElementById('level');
    if (levelElement) {
      levelElement.style.transform = 'scale(1.5)';
      levelElement.style.transition = 'transform 0.3s';
      setTimeout(() => { levelElement.style.transform = 'scale(1)'; }, 300);
    }
    this.audio.playSound('levelUp');
  }

  updateUI() {
    const scoreElement = document.getElementById('score');
    const levelElement = document.getElementById('level');
    const nextLevelElement = document.getElementById('nextLevel');
    const progressFill = document.getElementById('progressFill');
    const comboElement = document.getElementById('combo');
    const multiplierElement = document.getElementById('multiplier');
    const comboDisplay = document.getElementById('comboDisplay');
    
    if (scoreElement) {
      scoreElement.textContent = this.score.toLocaleString('pt-BR');
    }
    if (levelElement) {
      levelElement.textContent = this.level;
    }
    if (nextLevelElement) {
      const remaining = this.scoreForNextLevel - this.score;
      nextLevelElement.textContent = remaining > 0 ? remaining.toLocaleString('pt-BR') : 0;
    }
    if (progressFill) {
      const previousLevelScore = this.level === 1 ? 0 : 500 + (this.level - 2) * 200;
      const currentLevelProgress = this.score - previousLevelScore;
      const levelRange = this.scoreForNextLevel - previousLevelScore;
      const progressPercent = Math.min(100, Math.max(0, (currentLevelProgress / levelRange) * 100));
      progressFill.style.width = progressPercent + '%';
    }
    if (comboElement) {
      comboElement.textContent = this.combo;
    }
    if (multiplierElement) {
      multiplierElement.textContent = this.comboMultiplier.toFixed(1);
    }
    if (comboDisplay) {
      comboDisplay.style.display = this.combo > 0 ? 'flex' : 'none';
    }
    
    const shieldDisplay = document.getElementById('shieldDisplay');
    const shieldTime = document.getElementById('shieldTime');
    if (shieldDisplay && shieldTime) {
      if (this.hasShield && this.time.now < this.shieldEndTime) {
        const remaining = Math.ceil((this.shieldEndTime - this.time.now) / 1000);
        shieldTime.textContent = remaining + 's';
        shieldDisplay.style.display = 'flex';
      } else {
        shieldDisplay.style.display = 'none';
      }
    }
  }
}
