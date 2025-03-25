import { Game } from 'phaser';
import { Preloader } from './preloader';
import { Main } from './scenes/Main';

let size = 300;
const ratio = navigator.standalone ? (window.innerHeight/window.innerWidth) : (3/2);
// console.log('radio', ratio);
// console.log('size', size);

const config = {
  type: Phaser.AUTO,
  parent: 'phaser-container',
  backgroundColor: '0X7BC5CD',
  pixelArt: true,
  width: (size/ratio),
  height: size,
  scale: {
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