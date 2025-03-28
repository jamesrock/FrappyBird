import { Game } from 'phaser';
import { Preload } from './scenes/Preload';
import { Opener } from './scenes/Opener';
import { Main } from './scenes/Main';

let width = (window.innerWidth * devicePixelRatio);
const height = (window.innerHeight * devicePixelRatio);
const ratio = (3/2);

if(window.matchMedia('(min-width: 600px)').matches) {
  width = (height/ratio);
};

const config = {
  type: Phaser.AUTO,
  parent: 'app',
  backgroundColor: '0X000000',
  pixelArt: true,
  width,
  height,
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