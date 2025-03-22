import { Game } from 'phaser';
import { Preloader } from './preloader';
import { GameOverScene } from './scenes/GameOverScene';
import { MainScene } from './scenes/MainScene';
import { SplashScene } from './scenes/SplashScene';

const size = 200;

const config = {
  type: Phaser.AUTO,
  parent: 'phaser-container',
  width: size,
  height: (size*(3/2)),
  backgroundColor: '0X7BC5CD',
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