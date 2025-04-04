import { spritesheetData } from '../spritesheet-data';
import { FrappyScene } from './FrappyScene';
import spritesheet from '../spritesheet.png';
import die from '../audio/die.mp3';
import hit from '../audio/hit.mp3';
import point from '../audio/point.mp3';
import swoosh from '../audio/swoosh.mp3';
import wing from '../audio/wing.mp3';

export class Preload extends FrappyScene {
  constructor() {
    
    super('preload');

  };
  preload() {
      
    this.load.atlas('spritesheet', spritesheet, spritesheetData);
    this.load.audio('die', die);
    this.load.audio('hit', hit);
    this.load.audio('point', point);
    this.load.audio('swoosh', swoosh);
    this.load.audio('wing', wing);

  };
  create() {

    this.createAnimations();
    this.scene.start('opener');

  };
};