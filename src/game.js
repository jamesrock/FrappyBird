import { Game } from 'phaser';
import { Preload } from './scenes/Preload';
import { Opener } from './scenes/Opener';
import { Main } from './scenes/Main';

let size = (window.innerHeight * devicePixelRatio);
const ratio = navigator.standalone ? (window.innerHeight/window.innerWidth) : (3/2);

const config = {
  type: Phaser.AUTO,
  parent: 'app',
  // backgroundColor: '0X7BC5CD',
  backgroundColor: '0X000000',
  pixelArt: true,
  width: (size/ratio),
  height: size,
  scale: {
    mode: Phaser.Scale.FIT
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      // debug: true
    }
  },
  scene: [
    Preload,
    Opener,
    Main,
  ]
};

new Game(config);