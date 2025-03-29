import { Game } from 'phaser';
import { Preload } from './scenes/Preload';
import { Opener } from './scenes/Opener';
import { Main } from './scenes/Main';

document.documentElement.style.height = window.navigator.standalone ? '100lvh' : '100dvh';
// let ratio = window.navigator.standalone ? (window.innerHeight / window.innerWidth) : (2.2/1);
let ratio = (2.2/1);
let width = 1200;
let height = (width*ratio);

console.log(width, height);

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