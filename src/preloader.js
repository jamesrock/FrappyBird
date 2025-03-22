import { Scene } from 'phaser';
import { spritesheet } from './spritesheet';

export class Preloader extends Scene {
  constructor() {
    super({ key: 'Preloader' });
  };
  preload() {
      
    // this.load.setPath('assets');
    // this.load.image('spritesheet', 'spritesheet.png');
    this.load.atlas('spritesheet', 'spritesheet.png', spritesheet);

    this.load.setPath('audio');
    this.load.audio('die', 'die.mp3');
    this.load.audio('hit', 'hit.mp3');
    this.load.audio('point', 'point.mp3');
    this.load.audio('swoosh', 'swoosh.mp3');
    this.load.audio('wing', 'wing.mp3');

  };
  create() {
    // Create bitmap font and load it in cache
    // When all the assets are loaded go to the next scene
    this.scene.start('MainScene');
  };
};