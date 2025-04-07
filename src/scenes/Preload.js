import { spritesheetData } from '../spritesheet-data';
import { FrappyScene } from './FrappyScene';

export class Preload extends FrappyScene {
  constructor() {
    
    super('preload');

  };
  preload() {
      
    this.load.atlas('spritesheet', 'assets/spritesheet.png', spritesheetData);
    this.load.audio('die', 'assets/audio/die.mp3');
    this.load.audio('hit', 'assets/audio/hit.mp3');
    this.load.audio('point', 'assets/audio/point.mp3');
    this.load.audio('swoosh', 'assets/audio/swoosh.mp3');
    this.load.audio('wing', 'assets/audio/wing.mp3');

  };
  create() {

    this.createAnimations();
    this.scene.start('opener');

  };
};