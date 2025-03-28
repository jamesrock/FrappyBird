import { Game } from 'phaser';
import { Preload } from './scenes/Preload';
import { Opener } from './scenes/Opener';
import { Main } from './scenes/Main';

const inflate = (a) => {
  return a*window.devicePixelRatio;
};

const maxWidth = 650;

window.document.body.style.height = window.navigator.standalone ? '100vh' : '100dvh';
let ratio = window.navigator.standalone ? (window.outerHeight/window.outerWidth) : (window.innerHeight/window.innerWidth);

if(window.matchMedia(`(min-width: ${maxWidth}px)`).matches && !window.navigator.standalone) {
  ratio = (2/1);
};

let width = window.navigator.standalone ? window.outerWidth : window.innerWidth;
width = width > maxWidth ? maxWidth : width;
let height = (width*ratio);

// export const pushpull = height < 852 ? 852 - height : 0;
export const pushpull = 0;
console.log('pushpull', pushpull);

console.log(width, height);

width = inflate(width);
height = inflate(height);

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

console.log('init standard', inflate(window.innerWidth), inflate(window.innerHeight));
console.log('init client', inflate(window.document.body.clientWidth), inflate(window.document.body.clientHeight));

window.addEventListener('DOMContentLoaded', function() {
  console.log('loaded standard', inflate(window.innerWidth), inflate(window.innerHeight));
  console.log('loaded client', inflate(window.document.body.clientWidth), inflate(window.document.body.clientHeight));
});

window.addEventListener('resize', function() {
  console.log('resize standard', inflate(window.innerWidth), inflate(window.innerHeight));
  console.log('resize client', inflate(window.document.body.clientWidth), inflate(window.document.body.clientHeight));
});

new Game(config);