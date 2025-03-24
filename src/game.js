import { Game } from 'phaser';
import { Preloader } from './preloader';
// import { Opener } from './scenes/Opener';
// import { Splash } from './scenes/Splash';
import { Main } from './scenes/Main';
// import { GameOver } from './scenes/GameOver';

const size = 200;

const config = {
  type: Phaser.AUTO,
  parent: 'phaser-container',
  width: size,
  height: (size*(3/2)),
  backgroundColor: '0X7BC5CD',
  pixelArt: true,
  scale: {
    zoom: 4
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
    // Opener,
    // Splash,
    Main,
    // GameOver
  ]
};

new Game(config);