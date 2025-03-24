import { Scene } from 'phaser';

export class GameOver extends Scene {
  constructor() {
    super('GameOver');
  };
  create() {
    
    this.add.image(this.sys.game.config.width/2, this.sys.game.config.height/2, 'spritesheet', 'game-over');
    this.add.image(this.sys.game.config.width/2, this.sys.game.config.height/2 + 50, 'spritesheet', 'scoreboard');

    const okButton = this.add.image(this.sys.game.config.width/2, 120, 'spritesheet', 'ok-button');
    const shareButton = this.add.image(this.sys.game.config.width/2 + 50, 120, 'spritesheet', 'share-button');

    okButton.setInteractive();
    shareButton.setInteractive();

    okButton.on('pointerdown', () => {
      okButton.y += 1;
    });

    okButton.on('pointerup', () => {
      okButton.y -= 1;
      this.scene.start('Opener');
    });

    shareButton.on('pointerdown', () => {
      shareButton.y += 1;
    });

  };
};