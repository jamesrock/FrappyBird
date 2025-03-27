import { spritesheet } from '../spritesheet';
import { FrappyScene } from './FrappyScene';

export class Preload extends FrappyScene {
  constructor() {
    
    super('preload');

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

    this.createAnimations();
    this.scene.start('opener');

  };
};