import { Game } from 'phaser';
import { Preload } from './scenes/Preload';
import { Opener } from './scenes/Opener';
import { Main } from './scenes/Main';

const inflate = (a) => {
  return a*window.devicePixelRatio;
};

let width = inflate(window.document.body.clientWidth);
let height = inflate(window.document.body.clientHeight);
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
  console.log('standard', width, height);
  console.log('client', inflate(window.document.body.clientWidth), inflate(window.document.body.clientHeight));
});

window.addEventListener('resize', function() {
  console.log('resize', inflate(window.innerWidth), inflate(window.innerHeight));
});

new Game(config);