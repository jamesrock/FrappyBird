import { FrappyScene } from './FrappyScene';
import { SCALE, scale } from '../globals';

export class Main extends FrappyScene {
  constructor() {
    
    super('main');

  };
  create() {

    this.cameras.main.setBackgroundColor(this.BG_COLOR);

    this.createBackgrounds();
    this.createPipes();
    this.createFloors();
    this.createScores();
    this.createReadyScene();
    this.createPoint();
    this.createFrappy();
    this.createGameOverScene();
    this.addColliders();

    this.input.on('pointerdown', () => {
      switch(this.subScene) {
        case 'play':
          this.jump();
        break;
        case 'ready':
          this.jump();
          this.setScene('play');
        break;
      };
    });
    
    this.reset();
    this.setScene('ready');

    this.cameras.main.fadeIn(250, 0, 0, 0);

  };
  createReadyScene() {
    
    this.ready = this.add.image(this.sys.game.config.width/2, scale(75), 'spritesheet', 'ready').setScale(SCALE);
    this.tap = this.add.image((this.sys.game.config.width/2) + scale(10), scale(120), 'spritesheet', 'tap').setScale(SCALE);
    return this;

  };
  jump() {

    if(this.dead) {
      return;
    };
    
    this.frappy.setVelocityY(this.FLAP);
    this.sound.play('wing');

  };
  setScene(scene) {

    // console.log(`setScene(${scene})`);

    this.subScene = scene;

    // gameover
    this.gameOver.visible = false;
    this.entireScoreBoard.visible = false;
    this.okButton.visible = false;
    this.shareButton.visible = false;
    
    // ready
    this.ready.visible = false;
    this.tap.visible = false;

    this.updateScores();

    switch(this.subScene) {
      case 'ready':
        this.ready.visible = true;
        this.tap.visible = true;
      break;
      case 'play':
        this.paused = false;
        this.frappy.setGravityY(this.GRAVITY);
      break;
      case 'gameover':
        this.gameOver.visible = true;
        this.entireScoreBoard.visible = true;
        this.okButton.visible = true;
        this.shareButton.visible = true;
        this.scoreTens.visible = false;
        this.scoreUnits.visible = false;
      break;
    };

    return this;

  };
  reset() {

    let pipeX = this.sys.game.config.width;

    this.pipes.forEach((pipeGroup) => {
      pipeGroup[0].x = pipeX;
      pipeGroup[0].y = ((this.sys.game.config.height/2) - scale(pipeGroup[0].height)) + this.getRandomPipeY();
      pipeGroup[1].x = pipeX;
      pipeGroup[1].y = (pipeGroup[0].y + scale(pipeGroup[0].height) + this.PIPE_SPACE);
      pipeX += this.PIPE_GAP;
    });

    this.point.x = (this.pipes[0][0].x + scale(this.pipes[0][0].width)) + scale(17);
    this.dead = false;
    this.paused = true;
    this.points = 0;
    this.isNewBest = false;
    this.updateScores();
    this.frappy.setGravityY(0).setVelocityY(0).setAngle(0).play('fly');
    this.frappy.x = (this.sys.game.config.width/2) - scale(40);
    this.frappy.y = (this.sys.game.config.height/2) - scale(20);

    return this;

  };
  pointHandler = () => {
    
    this.points += 1;
    this.updateScores();
    this.sound.play('point');
    this.point.x = (this.pipes[1][0].x + scale(this.pipes[1][0].width)) + scale(17);

  };
  hitHandler = () => {
    
    if(this.dead) {
      return;
    };
    this.cameras.main.shake(100, 0.005).flash();
    this.sound.play('hit');
    this.frappy.stop();
    this.dead = true;
    this.playScoreBoardTween();
    if(this.points > this.best) {
      this.best = this.points;
      this.isNewBest = true;
      this.storage.set('best', this.best);
    };
    this.setScene('gameover');

  };
  createPipes() {
    
    const pipe1Top = this.physics.add.image(0, 0, 'spritesheet', 'pipe-top').setDisplayOrigin(0, 0).setImmovable().setScale(SCALE);
    const pipe1Bottom = this.physics.add.image(0, 0, 'spritesheet', 'pipe-bottom').setDisplayOrigin(0, 0).setImmovable().setScale(SCALE);

    const pipe2Top = this.physics.add.image(0, 0, 'spritesheet', 'pipe-top').setDisplayOrigin(0, 0).setImmovable().setScale(SCALE);
    const pipe2Bottom = this.physics.add.image(0, 0, 'spritesheet', 'pipe-bottom').setDisplayOrigin(0, 0).setImmovable().setScale(SCALE);

    const pipe3Top = this.physics.add.image(0, 0, 'spritesheet', 'pipe-top').setDisplayOrigin(0, 0).setImmovable().setScale(SCALE);
    const pipe3Bottom = this.physics.add.image(0, 0, 'spritesheet', 'pipe-bottom').setDisplayOrigin(0, 0).setImmovable().setScale(SCALE);

    this.pipes = [[pipe1Top, pipe1Bottom], [pipe2Top, pipe2Bottom], [pipe3Top, pipe3Bottom]];
    return this;

  };
  createFrappy() {

    this.frappy = this.physics.add.sprite(0, 0, 'frappy');
    this.frappy.setScale(SCALE).setCircle(6, 3, 0);
    return this;

  };
  addColliders() {
    
    this.physics.add.collider(this.frappy, this.point, this.pointHandler);

    this.pipes.flatMap((group) => group).forEach((pipe) => {
      this.physics.add.collider(this.frappy, pipe, this.hitHandler, () => (!this.dead));
    });

    this.floors.forEach((floor) => {
      this.physics.add.collider(this.frappy, floor, this.hitHandler);
    });

    return this;

  };
  createPoint() {
    
    this.point = this.physics.add.image(0, 0, 'spritesheet', 'pipe-top').setScale(SCALE).setDisplayOrigin(0, 0);
    this.point.displayHeight = this.sys.game.config.height;
    this.point.alpha = 0;
    return this;

  };
};