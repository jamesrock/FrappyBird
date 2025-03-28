import { FrappyScene } from './FrappyScene';
import { SCALE, scale } from '../globals';
import { pushpull } from '../game';

export class Opener extends FrappyScene {
  constructor() {
    
    super('opener');

  };
  create() {

    this.cameras.main.setBackgroundColor(this.BG_COLOR);

    this.createBackgrounds();

    this.openingContainer = this.add.container();
    this.openingContainer.y = scale(70);
    
    this.title = this.add.image(0, 0, 'spritesheet', 'title').setScale(SCALE).setDisplayOrigin(0, 0);
    this.title.x = (this.sys.game.config.width/2) - (scale(this.title.width)/2) - scale(10);
    this.startButton = this.add.image((this.sys.game.config.width/2) - scale(25), 0, 'spritesheet', 'start-button').setScale(SCALE);
    this.scoreButton = this.add.image((this.sys.game.config.width/2) + scale(25), 0, 'spritesheet', 'score-button').setScale(SCALE);

    this.startButton.y = (this.sys.game.config.height - scale(120) + pushpull);
    this.scoreButton.y = this.startButton.y;

    this.openingFrappy = this.add.sprite(0, 0, 'frappy').play('fly');
    this.openingFrappy.setScale(SCALE);
    this.openingFrappy.x = (this.title.x + scale(this.title.width)) + scale(12);
    this.openingFrappy.y = (this.title.y + scale(10));

    this.openingContainer.add([
      this.title,
      this.openingFrappy
    ]);

    this.startButton.setInteractive();
    this.scoreButton.setInteractive();

    this.startButton.on('pointerdown', () => {
      this.startButton.y += this.BUTTON_MOVEMENT;
    }).on('pointerup', () => {
      this.startButton.y -= this.BUTTON_MOVEMENT;
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.start('main');
      }).fadeOut(250, 0, 0, 0);
    });

    this.scoreButton.on('pointerdown', () => {
      this.scoreButton.y += this.BUTTON_MOVEMENT;
    }).on('pointerup', () => {
      this.scoreButton.y -= this.BUTTON_MOVEMENT;
      this.setScene('score');
    });

    this.tweens.add({
      targets: this.openingContainer,
      y: { start: (scale(70)), to: scale(80) },
      ease: 'Quad.easeInOut',
      duration: 1000,
      repeat: -1,
      yoyo: true,
    });
    
    this.createScores();
    this.createGameOverScene();
    this.createFloors();
    this.setScene('opener');

    this.cameras.main.fadeIn(250, 0, 0, 0);

  };
  setScene(scene) {

    // console.log(`setScene(${scene})`);

    this.subScene = scene;

    this.startButton.visible = false;
    this.scoreButton.visible = false;
    this.gameOver.visible = false;
    this.okButton.visible = false;
    this.shareButton.visible = false;
    this.entireScoreBoard.visible = false;

    this.updateScores();

    switch(this.subScene) {
      case 'opener':
        this.startButton.visible = true;
        this.scoreButton.visible = true;
      break;
      case 'score':
        this.entireScoreBoard.visible = true;
        this.okButton.visible = true;
        this.shareButton.visible = true;
      break;
    };

    return this;

  };
};