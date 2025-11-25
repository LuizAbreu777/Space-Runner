import Phaser from 'phaser';
import { createPixelHelper } from '../utils/SpriteHelper.js';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  preload() {
    this.createMenuSprites();
  }

  createMenuSprites() {
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    const p = createPixelHelper(g);
    
    // Seta para cima (16x16)
    g.clear();
    p(0xffaa00, 6, 0, 4, 1);
    p(0xffaa00, 5, 1, 6, 1);
    p(0xffaa00, 4, 2, 8, 1);
    p(0xffaa00, 3, 3, 10, 1);
    p(0xffaa00, 2, 4, 12, 1);
    p(0xffaa00, 1, 5, 14, 1);
    p(0xffaa00, 0, 6, 16, 1);
    p(0xffaa00, 6, 7, 4, 9);
    g.generateTexture('arrow-up', 16, 16);
    
    // Seta para baixo (16x16)
    g.clear();
    p(0xffaa00, 6, 0, 4, 9);
    p(0xffaa00, 0, 9, 16, 1);
    p(0xffaa00, 1, 10, 14, 1);
    p(0xffaa00, 2, 11, 12, 1);
    p(0xffaa00, 3, 12, 10, 1);
    p(0xffaa00, 4, 13, 8, 1);
    p(0xffaa00, 5, 14, 6, 1);
    p(0xffaa00, 6, 15, 4, 1);
    g.generateTexture('arrow-down', 16, 16);
    
    // Tecla ESC (24x16)
    g.clear();
    p(0x666666, 0, 0, 24, 16);
    p(0x888888, 1, 1, 22, 14);
    p(0xaaaaaa, 2, 2, 20, 12);
    p(0xffffff, 4, 6, 16, 4);
    p(0x000000, 6, 7, 12, 2);
    g.generateTexture('key-esc', 24, 16);
    
    // Tecla Espaço (32x16)
    g.clear();
    p(0x666666, 0, 0, 32, 16);
    p(0x888888, 1, 1, 30, 14);
    p(0xaaaaaa, 2, 2, 28, 12);
    p(0xffffff, 4, 6, 24, 4);
    g.generateTexture('key-space', 32, 16);
    
    // Ícone de escudo pequeno (16x16)
    g.clear();
    const shieldBlue = 0x4a9eff;
    const shieldOutline = 0x1a3d99;
    p(shieldOutline, 6, 2, 4, 1);
    p(shieldOutline, 5, 3, 6, 1);
    p(shieldOutline, 4, 4, 8, 1);
    p(shieldOutline, 3, 5, 10, 1);
    p(shieldOutline, 2, 6, 12, 1);
    p(shieldOutline, 2, 7, 12, 1);
    p(shieldOutline, 2, 8, 12, 1);
    p(shieldOutline, 2, 9, 12, 1);
    p(shieldOutline, 3, 10, 10, 1);
    p(shieldOutline, 4, 11, 8, 1);
    p(shieldOutline, 5, 12, 6, 1);
    p(shieldOutline, 6, 13, 4, 1);
    p(shieldBlue, 7, 3, 2, 1);
    p(shieldBlue, 6, 4, 4, 1);
    p(shieldBlue, 5, 5, 6, 1);
    p(shieldBlue, 4, 6, 8, 1);
    p(shieldBlue, 4, 7, 8, 1);
    p(shieldBlue, 4, 8, 8, 1);
    p(shieldBlue, 4, 9, 8, 1);
    p(shieldBlue, 5, 10, 6, 1);
    p(shieldBlue, 6, 11, 4, 1);
    p(shieldBlue, 7, 12, 2, 1);
    g.generateTexture('icon-shield', 16, 16);
    
    // Ícone de combo/fogo (16x16)
    g.clear();
    p(0xff6600, 7, 2, 2, 2);
    p(0xff8800, 6, 4, 4, 2);
    p(0xffff00, 7, 6, 2, 4);
    p(0xffaa00, 5, 8, 6, 2);
    p(0xff4400, 7, 10, 2, 4);
    p(0xff8800, 6, 12, 4, 2);
    p(0xff6600, 7, 14, 2, 2);
    g.generateTexture('icon-combo', 16, 16);
    
    g.destroy();
  }

  create() {
    const { width, height } = this.cameras.main;
    
    // Título com animação pulse
    const title = this.add.text(width / 2, height / 2 - 180, 'SPACE RUNNER', {
      fontSize: '56px',
      fontFamily: 'Courier New',
      color: '#ffaa00',
      stroke: '#000',
      strokeThickness: 4,
      shadow: {
        offsetX: 0,
        offsetY: 0,
        color: '#ffaa00',
        blur: 20,
        stroke: false,
        fill: true
      }
    });
    title.setOrigin(0.5);
    
    // Animação pulse no título
    this.tweens.add({
      targets: title,
      scale: { from: 1, to: 1.05 },
      duration: 2000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    
    // Subtítulo
    const subtitle = this.add.text(width / 2, height / 2 - 120, 'Jogo Pixelart Espacial', {
      fontSize: '18px',
      fontFamily: 'Courier New',
      color: '#ccc',
      stroke: '#000',
      strokeThickness: 1
    });
    subtitle.setOrigin(0.5);
    
    // Instruções com sprites simplificados
    const startX = width / 2 - 100;
    let yOffset = height / 2 - 60;
    
    // Linha 1: Seta para cima
    const arrowUp = this.add.sprite(startX, yOffset, 'arrow-up').setScale(1.0);
    this.tweens.add({
      targets: arrowUp,
      y: arrowUp.y - 5,
      duration: 800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    const text1 = this.add.text(startX + 30, yOffset, 'Mover para cima', {
      fontSize: '14px',
      fontFamily: 'Courier New',
      color: '#aaa',
      stroke: '#000',
      strokeThickness: 1
    });
    text1.setOrigin(0, 0.5);
    
    // Linha 2: Seta para baixo
    yOffset += 28;
    const arrowDown = this.add.sprite(startX, yOffset, 'arrow-down').setScale(1.0);
    this.tweens.add({
      targets: arrowDown,
      y: arrowDown.y + 5,
      duration: 800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    const text2 = this.add.text(startX + 30, yOffset, 'Mover para baixo', {
      fontSize: '14px',
      fontFamily: 'Courier New',
      color: '#aaa',
      stroke: '#000',
      strokeThickness: 1
    });
    text2.setOrigin(0, 0.5);
    
    // Linha 3: ESC
    yOffset += 28;
    const text3 = this.add.text(width / 2, yOffset, 'ESC - Pausar o jogo', {
      fontSize: '14px',
      fontFamily: 'Courier New',
      color: '#aaa',
      stroke: '#000',
      strokeThickness: 1
    });
    text3.setOrigin(0.5);
    
    // Espaço
    yOffset += 35;
    
    // Linha 4: Escudo
    yOffset += 28;
    const iconShield = this.add.sprite(startX, yOffset, 'icon-shield').setScale(1.2);
    this.tweens.add({
      targets: iconShield,
      scale: { from: 1.2, to: 1.3 },
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    const text4 = this.add.text(startX + 30, yOffset, 'Colete escudos para proteção', {
      fontSize: '14px',
      fontFamily: 'Courier New',
      color: '#ffaa00',
      stroke: '#000',
      strokeThickness: 1
    });
    text4.setOrigin(0, 0.5);
    
    // Linha 5: Combo
    yOffset += 28;
    const iconCombo = this.add.sprite(startX, yOffset, 'icon-combo').setScale(1.2);
    this.tweens.add({
      targets: iconCombo,
      rotation: { from: -0.1, to: 0.1 },
      duration: 500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    const text5 = this.add.text(startX + 30, yOffset, 'Passe perto dos obstáculos para aumentar combo', {
      fontSize: '14px',
      fontFamily: 'Courier New',
      color: '#ffaa00',
      stroke: '#000',
      strokeThickness: 1
    });
    text5.setOrigin(0, 0.5);
    
    // Linha 6: Mensagem final
    yOffset += 40;
    const text6 = this.add.text(width / 2, yOffset, 'Evite os obstáculos e sobreviva o máximo possível!', {
      fontSize: '14px',
      fontFamily: 'Courier New',
      color: '#aaa',
      stroke: '#000',
      strokeThickness: 1,
      align: 'center'
    });
    text6.setOrigin(0.5);
    
    // Recorde
    const highScore = parseInt(localStorage.getItem('astroRunnerHighScore') || '0');
    if (highScore > 0) {
      const recordText = this.add.text(width / 2, height / 2 + 180, `RECORDE: ${highScore.toLocaleString('pt-BR')}`, {
        fontSize: '20px',
        fontFamily: 'Courier New',
        color: '#ffaa00',
        stroke: '#000',
        strokeThickness: 2,
        shadow: {
          offsetX: 0,
          offsetY: 0,
          color: '#ffaa00',
          blur: 10,
          stroke: false,
          fill: true
        }
      });
      recordText.setOrigin(0.5);
    }
    
    // Botão Jogar melhorado
    const playButtonBg = this.add.rectangle(width / 2, height / 2 + 250, 250, 60, 0x000000, 0.9)
      .setStrokeStyle(3, 0xffaa00)
      .setInteractive({ useHandCursor: true });
    
    const playText = this.add.text(width / 2, height / 2 + 250, 'JOGAR', {
      fontSize: '28px',
      fontFamily: 'Courier New',
      color: '#ffaa00',
      stroke: '#000',
      strokeThickness: 3,
      shadow: {
        offsetX: 0,
        offsetY: 0,
        color: '#ffaa00',
        blur: 15,
        stroke: false,
        fill: true
      }
    });
    playText.setOrigin(0.5);
    
    // Efeito hover melhorado
    playButtonBg.on('pointerover', () => {
      playButtonBg.setFillStyle(0xffaa00, 0.2);
      playButtonBg.setStrokeStyle(3, 0xffcc00);
      playText.setColor('#fff');
      playText.setScale(1.1);
    });
    
    playButtonBg.on('pointerout', () => {
      playButtonBg.setFillStyle(0x000000, 0.9);
      playButtonBg.setStrokeStyle(3, 0xffaa00);
      playText.setColor('#ffaa00');
      playText.setScale(1);
    });
    
    // Iniciar jogo
    const startGame = () => {
      this.tweens.add({
        targets: [playButtonBg, playText],
        scale: 0.95,
        duration: 100,
        yoyo: true,
        onComplete: () => {
          this.scene.start('GameScene');
        }
      });
    };
    
    playButtonBg.on('pointerdown', startGame);
    
    // Também permite pressionar Enter ou Espaço para começar
    this.input.keyboard.on('keydown-ENTER', startGame);
    this.input.keyboard.on('keydown-SPACE', startGame);
    
    // Animação de estrelas no fundo
    this.createMenuStars();
  }
  
  createMenuStars() {
    for (let i = 0; i < 50; i++) {
      const x = Phaser.Math.Between(0, 800);
      const y = Phaser.Math.Between(0, 600);
      const star = this.add.circle(x, y, 1, 0xffffff, 0.8);
      const speed = Phaser.Math.FloatBetween(0.5, 2);
      star.setData('speed', speed);
      
      this.tweens.add({
        targets: star,
        alpha: { from: 0.3, to: 1 },
        duration: Phaser.Math.Between(1000, 3000),
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }
  }
}

