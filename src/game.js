import { Game } from 'phaser';
import { Preloader } from './preloader';
import { Main } from './scenes/Main';

const zoom = 4;
const size = 200;
const ratio = navigator.standalone ? (window.innerHeight / window.innerWidth) : (3/2);

const config = {
  type: Phaser.AUTO,
  parent: 'phaser-container',
  backgroundColor: '0X7BC5CD',
  pixelArt: true,
  scale: {
    zoom,
    width: size,
    height: (size*ratio),
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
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