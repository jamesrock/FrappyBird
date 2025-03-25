import { Game } from 'phaser';
import { Preloader } from './preloader';
import { Main } from './scenes/Main';

const getZoom = () => {
  let out = 3;
  if(window.innerWidth > 1200) {
    out = 10;
  }
  else if (window.innerWidth > 700) {
    out = 5;
  };
  return out;
};

const zoom = 1;
console.log('zoom', zoom);
const max = 300;
let size = window.innerHeight > max ? max : window.innerHeight;
// size = (size * window.devicePixelRatio);
const ratio = navigator.standalone ? Math.floor(window.innerHeight / window.innerWidth) : (3/2);

const config = {
  type: Phaser.AUTO,
  parent: 'phaser-container',
  backgroundColor: '0X7BC5CD',
  pixelArt: true,
  width: (size/ratio),
  height: size,
  scale: {
    zoom,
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