import { Game } from 'phaser';
import { Preloader } from './preloader';
import { GameOverScene } from './scenes/GameOverScene';
import { MainScene } from './scenes/MainScene';
import { SplashScene } from './scenes/SplashScene';

const config = {
  type: Phaser.AUTO,
  parent: 'phaser-container',
  width: 200,
  height: 200,
  backgroundColor: 'blue',
  pixelArt: true,
  scale: {
    zoom: 4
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