import { Scene } from 'phaser';

export class Splash extends Scene {
  constructor() {
    super('Splash');
  };
  create() {

    this.add.image(this.sys.game.config.width/2, 100, 'spritesheet', 'ready');
    this.add.image(this.sys.game.config.width/2, 150, 'spritesheet', 'tap');

    this.input.on('pointerdown', () => {
      this.scene.start('Main');
    });

  };
};