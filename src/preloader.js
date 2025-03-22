// Class to preload all the assets
// Remember you can load this assets in another scene if you need it
export class Preloader extends Phaser.Scene {
  constructor() {
    super({ key: 'Preloader' });
  };
  preload() {
      
    // this.load.setPath('assets');
    this.load.image('spritesheet', 'spritesheet.png');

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
  }
}