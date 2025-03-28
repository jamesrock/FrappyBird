import { Game } from 'phaser';
import { Preload } from './scenes/Preload';
import { Opener } from './scenes/Opener';
import { Main } from './scenes/Main';

const inflate = (a) => {
  return a*window.devicePixelRatio;
};

const maxWidth = 650;
const displayHeight = window.navigator.standalone ? '100lvh' : '100dvh';
// document.body.style.height = displayHeight;
document.documentElement.style.height = displayHeight;
// document.body.style.backgroundColor = window.navigator.standalone ? 'black' : 'white';
// document.querySelector('#app').style.height = displayHeight;
// let ratio = window.navigator.standalone ? (window.outerHeight/window.outerWidth) : (2/1);
let ratio = (2.167/1);
let width = window.navigator.standalone ? window.outerWidth : window.innerWidth;
width = (width > maxWidth ? maxWidth : width);
let height = (width*ratio); 

width = inflate(width);
height = inflate(height);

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