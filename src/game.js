import { Game } from 'phaser';
import { Preloader } from './preloader';
import { Main } from './scenes/Main';

const size = 200;

const config = {
  type: Phaser.AUTO,
  parent: 'phaser-container',
  width: size,
  height: (size*(3/2)),
  backgroundColor: '0X7BC5CD',
  // pixelArt: true,
  // roundPixels: false,
  // antialias: false,
  // antialiasGL: false,
  // autoRound: false,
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
    Main,
  ]
};

new Game(config);