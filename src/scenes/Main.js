import { Scene } from 'phaser';
import { ROCK_MATH } from '../ROCK';

const applySafeArea = (value) => {
  return value;
};

export class Main extends Scene {
  constructor() {
    super('Main');
  };
  init() {
    console.log('Main.init');
    this.dead = false;
  };
  create() {

    this.add.tileSprite(0, 0, this.sys.game.config.width, this.sys.game.config.height, 'spritesheet', 'background').setDisplayOrigin(0, 0);
    
    this.frappy = this.physics.add.image(100, -200, 'spritesheet', 'frappy-1');
    this.frappy.setGravityY(300);

    const pipe1Top = this.physics.add.image(0, this.getRandomPipeY(), 'spritesheet', 'pipe-top');
    const pipe1Bottom = this.physics.add.image(0, (pipe1Top.y + pipe1Top.height + this.PIPE_SPACE), 'spritesheet', 'pipe-bottom');

    const pipe2Top = this.physics.add.image(0, this.getRandomPipeY(), 'spritesheet', 'pipe-top');
    const pipe2Bottom = this.physics.add.image(0, (pipe2Top.y + pipe2Top.height + this.PIPE_SPACE), 'spritesheet', 'pipe-bottom');

    const pipe3Top = this.physics.add.image(0, this.getRandomPipeY(), 'spritesheet', 'pipe-top');
    const pipe3Bottom = this.physics.add.image(0, (pipe3Top.y + pipe3Top.height + this.PIPE_SPACE), 'spritesheet', 'pipe-bottom');

    this.pipes = [[pipe1Top, pipe1Bottom], [pipe2Top, pipe2Bottom], [pipe3Top, pipe3Bottom]];

    let groundX = this.sys.game.config.width/2;
    let groundY = this.sys.game.config.height-20;
    this.floor = this.physics.add.image(groundX, groundY, 'spritesheet', 'floor');

    const hitHandler = () => {
      if(this.dead) {
        return;
      };
      this.sound.play('hit');
      this.dead = true;
      this.setScene('gameover');
    };

    this.physics.add.collider(this.frappy, this.floor);
    this.pipes.forEach((pipeGroup) => {
      this.physics.add.collider(this.frappy, pipeGroup[0], hitHandler);
      this.physics.add.collider(this.frappy, pipeGroup[1], hitHandler);
      pipeGroup[0].setImmovable();
      pipeGroup[1].setImmovable();
    });
    this.floor.setImmovable();

    this.input.on('pointerdown', () => {
      switch(this.scene) {
        case 'play':
          this.jump();
        break;
        case 'ready':
          this.jump();
          this.setScene('play');
        break;
      };
    });

    this.createGameOverScene();
    this.createReadyScene();
    this.createOpenerScene();

    this.setScene('opener');

  };
  createOpenerScene() {
    
    this.title = this.add.image(this.sys.game.config.width/2, 100, 'spritesheet', 'title');
    this.startButton = this.add.image(this.sys.game.config.width/2, 120, 'spritesheet', 'start-button');
    this.scoreButton = this.add.image(this.sys.game.config.width/2, 140, 'spritesheet', 'score-button');

    this.startButton.setInteractive();

    this.startButton.on('pointerdown', () => {
      this.startButton.y += 1;
    });

    this.startButton.on('pointerup', () => {
      this.startButton.y -= 1;
      this.setScene('ready');
    });

  };
  createReadyScene() {
    
    this.ready = this.add.image(this.sys.game.config.width/2, 100, 'spritesheet', 'ready');
    this.tap = this.add.image(this.sys.game.config.width/2, 150, 'spritesheet', 'tap');

  };
  createGameOverScene() {
    
    this.gameOver = this.add.image(this.sys.game.config.width/2, this.sys.game.config.height/2, 'spritesheet', 'game-over');
    this.scoreBoard = this.add.image(this.sys.game.config.width/2, this.sys.game.config.height/2 + 50, 'spritesheet', 'scoreboard');
    this.okButton = this.add.image(this.sys.game.config.width/2, 120, 'spritesheet', 'ok-button');
    this.shareButton = this.add.image(this.sys.game.config.width/2 + 50, 120, 'spritesheet', 'share-button');

    this.okButton.setInteractive();
    this.shareButton.setInteractive();

    this.okButton.on('pointerdown', () => {
      this.okButton.y += 1;
    });

    this.okButton.on('pointerup', () => {
      this.okButton.y -= 1;
      this.setScene('opener');
    });

    this.shareButton.on('pointerdown', () => {
      this.shareButton.y += 1;
    });

  };
  update() {

    if(this.dead || this.paused) {
      return;
    };

    const lastPipeGroup = this.pipes[this.pipes.length - 1];
    
    this.pipes.forEach((pipeGroup) => {

      pipeGroup[0].x -= 1;
      pipeGroup[1].x -= 1;

      if(pipeGroup[0].x < -20) {
        
        pipeGroup[0].x = lastPipeGroup[0].x + this.PIPE_GAP;
        pipeGroup[1].x = lastPipeGroup[1].x + this.PIPE_GAP;
        pipeGroup[0].y = this.getRandomPipeY();
        pipeGroup[1].y = (pipeGroup[0].y + pipeGroup[0].height + this.PIPE_SPACE);
        this.pipes.push(this.pipes.shift());

      };

    });

  };
  jump() {

    if(this.dead) {
      return;
    };
    
    this.frappy.setVelocityY(-120);
    this.sound.play('wing');

  };
  getRandomPipeY() {

		return ROCK_MATH.random(applySafeArea(this.PIPE_MIN_Y), applySafeArea(this.PIPE_MAX_Y));

	};
  setScene(scene) {

    console.log(`setScene(${scene})`);

    this.scene = scene;

    // gameover
    this.gameOver.visible = false;
    this.scoreBoard.visible = false;
    this.okButton.visible = false;
    this.shareButton.visible = false;
    // ready
    this.ready.visible = false;
    this.tap.visible = false;
    // opener
    this.title.visible = false;
    this.startButton.visible = false;
    this.scoreButton.visible = false;

    switch(this.scene) {
      case 'opener':
        this.title.visible = true;
        this.startButton.visible = true;
        this.scoreButton.visible = true;
        this.reset();
      break;
      case 'ready':
        this.ready.visible = true;
        this.tap.visible = true;
      break;
      case 'gameover':
        this.gameOver.visible = true;
        this.scoreBoard.visible = true;
        this.okButton.visible = true;
        this.shareButton.visible = true;
      break;
      case 'play':
        this.paused = false;
      break;
    };

  };
  reset() {

    let pipeX = this.sys.game.config.width + 200;

    this.pipes.forEach((pipeGroup) => {
      pipeGroup[0].x = pipeX;
      pipeGroup[1].x = pipeX;
      pipeX += this.PIPE_GAP;
    });

    this.dead = false;
    this.paused = true;

  };
	PIPE_MIN_Y = -50;
	PIPE_MAX_Y = 80;
  PIPE_SPACE = 50;
  PIPE_GAP = 100;
  dead = false;
  paused = true;
  scene = 'opener';
};