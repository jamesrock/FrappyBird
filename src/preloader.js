import { Scene } from 'phaser';
import { spritesheet } from './spritesheet';

export class Preloader extends Scene {
  constructor() {
    super('Preloader');
  };
  preload() {
      
    this.load.atlas('spritesheet', 'spritesheet.png', spritesheet);
    this.load.setPath('audio');
    this.load.audio('die', 'die.mp3');
    this.load.audio('hit', 'hit.mp3');
    this.load.audio('point', 'point.mp3');
    this.load.audio('swoosh', 'swoosh.mp3');
    this.load.audio('wing', 'wing.mp3');

  };
  create() {
    
    this.scene.start('Opener');

  };
};