import './app.css';
import { Game } from 'phaser';
import { setDocumentHeight } from '@jamesrock/rockjs';
import { Preload } from './scenes/Preload';
import { Opener } from './scenes/Opener';
import { Main } from './scenes/Main';

setDocumentHeight();

let ratio = (2.2/1);
let width = 1200;
let height = (width*ratio);

// console.log(width, height);

const config = {
  type: Phaser.AUTO,
  parent: 'app',
  backgroundColor: '0X000000',
  pixelArt: true,
  width,
  height,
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
