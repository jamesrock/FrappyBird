import { Scene } from 'phaser';

export class Opener extends Scene {
  constructor() {
    super('Opener');
  };
  create() {
    
    this.add.image(this.sys.game.config.width/2, 100, 'spritesheet', 'title');
    const startButton = this.add.image(this.sys.game.config.width/2, 120, 'spritesheet', 'start-button');
    this.add.image(this.sys.game.config.width/2, 140, 'spritesheet', 'score-button');

    startButton.setInteractive();

    startButton.on('pointerdown', () => {
      startButton.y += 1;
    });

    startButton.on('pointerup', () => {
      startButton.y -= 1;
      this.scene.start('Splash');
    });

  };
};