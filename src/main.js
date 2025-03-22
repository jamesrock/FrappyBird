import { Game } from 'phaser';
import { Preloader } from './preloader';
import { GameOverScene } from './scenes/GameOverScene';
import { MainScene } from './scenes/MainScene';
import { SplashScene } from './scenes/SplashScene';

const config = {
  type: Phaser.AUTO,
  parent: 'phaser-container',
  width: 800,
  height: 800,
  backgroundColor: 'blue',
  scale: {
    // mode: Phaser.Scale.FIT,
    // autoCenter: Phaser.Scale.CENTER_BOTH
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      // debug: true
    }
  },
  scene: [
    Preloader,
    MainScene,
    // GameOverScene
  ]
};

new Game(config);