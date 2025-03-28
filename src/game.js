import { Game } from 'phaser';
import { Preload } from './scenes/Preload';
import { Opener } from './scenes/Opener';
import { Main } from './scenes/Main';

// const minHeight = (1300 * devicePixelRatio);

let width = (window.innerWidth * devicePixelRatio);
let height = (window.innerHeight * devicePixelRatio);
// height = height < minHeight ? minHeight : height;
const ratio = (1.6/1);

if(window.matchMedia('(min-width: 600px)').matches && !window.navigator.standalone) {
  width = (height/ratio);
};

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

window.addEventListener('DOMContentLoaded', function() {
  console.log(width, height);
});

new Game(config);