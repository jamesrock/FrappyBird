import { Scene } from 'phaser';
import { Storage } from '../Storage';

const SCALE = 10;

const scale = (a) => {
  return a*SCALE;
};

const deflate = (a) => {
  return a/SCALE;
};

const applySafeArea = (value) => {
  return value;
};

const getRandom = (min, max) => {
  return (Math.floor(Math.random()*((max-min)+1))+min);
};

const TENS = 0;
const UNITS = 1;
const BUTTON_MOVEMENT = 10;

export class Main extends Scene {
  constructor() {
    
    super('Main');
    this.storage = new Storage('me.jamesrock.frappybird');
    this.best = this.storage.get('best') || 0;

  };
  create() {

    const background = this.add.image(0, 0, 'spritesheet', 'background').setScale(SCALE).setDisplayOrigin(0, 0);
    const background2 = this.add.image(scale(background.width), 0, 'spritesheet', 'background').setScale(SCALE).setDisplayOrigin(0, 0);

    background.y = (this.sys.game.config.height - scale(background.height));
    background2.y = background.y;

    this.anims.create({ key: 'fly', frames: this.anims.generateFrameNames('spritesheet', { prefix: 'frappy-', end: 2, zeroPad: 0 }), repeat: -1, yoyo: true });
    this.anims.create({ key: 'number', frames: this.anims.generateFrameNames('spritesheet', { prefix: 'digit-', end: 9, zeroPad: 0 }), repeat: 0 });
    this.anims.create({ key: 'medal', frames: this.anims.generateFrameNames('spritesheet', { prefix: 'medal-', end: 3, zeroPad: 0 }), repeat: 0 });

    this.point = this.physics.add.image(0, 0, 'spritesheet', 'pipe-top').setScale(SCALE).setDisplayOrigin(0, 0);
    this.point.displayHeight = this.sys.game.config.height;
    this.point.alpha = 0;

    const pipe1Top = this.physics.add.image(0, 0, 'spritesheet', 'pipe-top').setDisplayOrigin(0, 0);
    const pipe1Bottom = this.physics.add.image(0, 0, 'spritesheet', 'pipe-bottom').setDisplayOrigin(0, 0);

    const pipe2Top = this.physics.add.image(0, 0, 'spritesheet', 'pipe-top').setDisplayOrigin(0, 0);
    const pipe2Bottom = this.physics.add.image(0, 0, 'spritesheet', 'pipe-bottom').setDisplayOrigin(0, 0);

    const pipe3Top = this.physics.add.image(0, 0, 'spritesheet', 'pipe-top').setDisplayOrigin(0, 0);
    const pipe3Bottom = this.physics.add.image(0, 0, 'spritesheet', 'pipe-bottom').setDisplayOrigin(0, 0);

    this.pipes = [[pipe1Top, pipe1Bottom], [pipe2Top, pipe2Bottom], [pipe3Top, pipe3Bottom]];

    const floor1 = this.physics.add.image(0, 0, 'spritesheet', 'floor').setDisplayOrigin(0, 0);
    const floor2 = this.physics.add.image(floor1.x + scale(floor1.width), 0, 'spritesheet', 'floor').setDisplayOrigin(0, 0);
    const floor3 = this.physics.add.image(floor2.x + scale(floor1.width), 0, 'spritesheet', 'floor').setDisplayOrigin(0, 0);

    this.floors = [floor1, floor2, floor3];

    floor1.y = (this.sys.game.config.height - scale(floor1.height));
    floor2.y = floor1.y;
    floor3.y = floor2.y;

    this.frappy = this.physics.add.sprite(0, 0, 'frappy');
    this.frappy.setSize(17, 12).setOffset(0, 0).setCircle(6, 4, 0);
    this.physics.add.collider(this.frappy, this.point, this.pointHandler);

    this.frappy.setScale(SCALE);
    // this.frappy.setAngle(-11);

    this.floors.forEach((floor) => {
      this.physics.add.collider(this.frappy, floor, this.hitHandler);
      floor.setImmovable().setScale(SCALE);
    });

    this.pipes.flatMap((group) => group).forEach((pipe) => {
      this.physics.add.collider(this.frappy, pipe, this.hitHandler, () => (!this.dead));
      pipe.setImmovable().setScale(SCALE);
    });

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
    this.createScores();
    this.setScene('opener');

    this.flash = this.add.graphics();
    this.flash.fillStyle(0xffffff, 1);
    this.flash.fillRect(0, 0, this.sys.game.config.width, this.sys.game.config.height);
    this.flash.alpha = 0;

  };
  createOpenerScene() {
    
    this.title = this.add.image(0, scale(50), 'spritesheet', 'title').setScale(SCALE).setDisplayOrigin(0, 0);
    this.title.x = (this.sys.game.config.width/2) - (scale(this.title.width)/2) - scale(10);
    this.startButton = this.add.image((this.sys.game.config.width/2) - scale(25), scale(155), 'spritesheet', 'start-button').setScale(SCALE);
    this.scoreButton = this.add.image((this.sys.game.config.width/2) + scale(25), scale(155), 'spritesheet', 'score-button').setScale(SCALE);

    this.startButton.setInteractive();
    this.scoreButton.setInteractive();

    this.startButton.on('pointerdown', () => {
      this.startButton.y += BUTTON_MOVEMENT;
    }).on('pointerup', () => {
      this.startButton.y -= BUTTON_MOVEMENT;
      this.setScene('ready');
    });

    this.scoreButton.on('pointerdown', () => {
      this.scoreButton.y += BUTTON_MOVEMENT;
    }).on('pointerup', () => {
      this.scoreButton.y -= BUTTON_MOVEMENT;
      this.setScene('score');
    });

  };
  createReadyScene() {
    
    this.ready = this.add.image(this.sys.game.config.width/2, scale(70), 'spritesheet', 'ready').setScale(SCALE);
    this.tap = this.add.image((this.sys.game.config.width/2) + 10, scale(120), 'spritesheet', 'tap').setScale(SCALE);

  };
  createGameOverScene() {

    const mover = -10;
    
    this.gameOver = this.add.image(this.sys.game.config.width/2, scale(70 + mover), 'spritesheet', 'game-over').setScale(SCALE);
    this.scoreBoard = this.add.image(this.sys.game.config.width/2, scale(120 + mover), 'spritesheet', 'scoreboard').setScale(SCALE);
    this.okButton = this.add.image((this.sys.game.config.width/2) - scale(25), scale(155), 'spritesheet', 'ok-button').setScale(SCALE);
    this.shareButton = this.add.image((this.sys.game.config.width/2) + scale(25), scale(155), 'spritesheet', 'share-button').setScale(SCALE);
    this.medal = this.add.sprite(0, 0, 'medal').setScale(SCALE);
    this.medal.x = (this.sys.game.config.width/2) - scale(32);
    this.medal.y = scale(123 + mover);

    this.okButton.setInteractive();
    this.shareButton.setInteractive();

    this.okButton.on('pointerdown', () => {
      this.okButton.y += BUTTON_MOVEMENT;
    }).on('pointerup', () => {
      this.okButton.y -= BUTTON_MOVEMENT;
      this.setScene('opener');
    });

    this.shareButton.on('pointerdown', () => {
      this.shareButton.y += BUTTON_MOVEMENT;
    });

  };
  createScores() {
    
    this.scoreTens = this.add.sprite(0, 0, 'scoreTens').setScale(SCALE).setDisplayOrigin(0, 0);
    this.scoreUnits = this.add.sprite(0, 0, 'scoreUnits').setScale(SCALE).setDisplayOrigin(0, 0);

    this.bestTens = this.add.sprite(0, 0, 'bestTens').setScale(SCALE).setDisplayOrigin(0, 0);
    this.bestUnits = this.add.sprite(0, 0, 'bestUnits').setScale(SCALE).setDisplayOrigin(0, 0);
    
    this.newBest = this.add.image(0, 0, 'spritesheet', 'new-best').setScale(SCALE).setDisplayOrigin(0, 0);
    this.newBest.x = ((this.sys.game.config.width/2) + 10);
    this.newBest.y = 131;

  };
  updateScores() {

    const scoreValues = [Math.floor(this.points / 10), this.points % 10];
    const bestValues = [Math.floor(this.best / 10), this.best % 10];
    const mover = -10;
    let scoreX = ((this.sys.game.config.width/2) - (this.scoreTens.width/2));
    let scoreY = scale(30);
    let bestX = ((this.sys.game.config.width/2) - (this.bestTens.width/2));
    let bestY = scale(20);
    let medalFrame = 0;
    let medalTarget = this.points;
    
    this.scoreTens.setTexture('spritesheet', `digit-${scoreValues[TENS]}`);
    this.scoreUnits.setTexture('spritesheet', `digit-${scoreValues[UNITS]}`);

    this.bestTens.setTexture('spritesheet', `digit-${bestValues[TENS]}`);
    this.bestUnits.setTexture('spritesheet', `digit-${bestValues[UNITS]}`);

    this.bestTens.visible = false;
    this.bestUnits.visible = false;

    switch(this.scene) {
      case 'opener':
        this.scoreTens.visible = false;
        this.scoreUnits.visible = false;
      break;
      case 'ready':
      case 'play':
      case 'gameover':
      case 'score':
        if(scoreValues[TENS]>0) {
          this.scoreTens.visible = true;
          this.scoreUnits.visible = true;
        }
        else {
          this.scoreTens.visible = false;
          this.scoreUnits.visible = true;
        };
      break;
    };

    switch(this.scene) {
      case 'gameover':
      case 'score':
        
        scoreX = (this.sys.game.config.width/2) + scale(38);
        scoreX -= scoreValues[TENS]>0?scale(4):0;
        scoreY = scale(108 + mover);

        bestX = ((this.sys.game.config.width/2) + scale(38));
        bestX -= bestValues[TENS]>0?scale(4):0;
        bestY = scoreY + scale(21);

        if(bestValues[TENS]>0) {
          this.bestTens.visible = true;
          this.bestUnits.visible = true;
        }
        else {
          this.bestTens.visible = false;
          this.bestUnits.visible = true;
        };

      break;
    };

    switch(this.scene) {
      case 'score':
        medalTarget = this.best;
      break;
    };

    if(scoreValues[TENS]>0) {
      this.scoreTens.x = (scoreX - (scale(this.scoreTens.width)/2));
      this.scoreTens.y = scoreY;
      this.scoreUnits.x = (this.scoreTens.x + scale(this.scoreTens.width));
      this.scoreUnits.y = this.scoreTens.y;
    }
    else {
      this.scoreUnits.x = scoreX;
      this.scoreUnits.y = scoreY;
    };

    if(bestValues[TENS]>0) {
      this.bestTens.x = (bestX - (scale(this.bestTens.width)/2));
      this.bestTens.y = bestY;
      this.bestUnits.x = (this.bestTens.x + scale(this.bestTens.width));
      this.bestUnits.y = this.bestTens.y;
    }
    else {
      this.bestUnits.x = bestX;
      this.bestUnits.y = bestY;
    };

    if(medalTarget>=40) {
      medalFrame = 3;
    }
    else if(medalTarget>=30) {
      medalFrame = 2;
    }
    else if(medalTarget>=20) {
      medalFrame = 1;
    };

    this.medal.setTexture('spritesheet', `medal-${medalFrame}`).setScale(SCALE);

    return this;

  };
  update() {

    if(this.dead) {
      return;
    };

    const movement = scale(1);
    const firstFloor = this.floors[0];
    const lastFloor = this.floors[this.floors.length - 1];

    this.floors.forEach((floor) => {
      floor.x -= movement;
    });

    if((firstFloor.x + scale(firstFloor.width)) < 0) {
      firstFloor.x = lastFloor.x + scale(lastFloor.width);
      this.floors.push(this.floors.shift());
    };

    if(this.paused) {
      return;
    };

    const firstPipeGroup = this.pipes[0];
    const lastPipeGroup = this.pipes[this.pipes.length - 1];
    
    this.point.x -= movement;
    
    this.pipes.forEach((pipeGroup) => {
      pipeGroup[0].x -= movement;
      pipeGroup[1].x -= movement;
    });

    if((firstPipeGroup[0].x + scale(firstPipeGroup[0].width)) < -20) {
      firstPipeGroup[0].x = lastPipeGroup[0].x + this.PIPE_GAP;
      firstPipeGroup[1].x = lastPipeGroup[1].x + this.PIPE_GAP;
      firstPipeGroup[0].y = ((this.sys.game.config.height/2) - scale(firstPipeGroup[0].height)) + this.getRandomPipeY();
      firstPipeGroup[1].y = (firstPipeGroup[0].y + scale(firstPipeGroup[0].height) + this.PIPE_SPACE);
      this.pipes.push(this.pipes.shift());
    };

    // this.frappy.angle = deflate(this.frappy.body.velocity.y);
    console.log(this.frappy.body.velocity.y);

  };
  jump() {

    if(this.dead) {
      return;
    };
    
    this.frappy.setVelocityY(this.FLAP);
    this.sound.play('wing');

  };
  getRandomPipeY() {

		return getRandom(this.PIPE_MIN_Y, this.PIPE_MAX_Y);

	};
  setScene(scene) {

    // console.log(`setScene(${scene})`);

    this.scene = scene;

    // gameover
    this.gameOver.visible = false;
    this.scoreBoard.visible = false;
    this.okButton.visible = false;
    this.shareButton.visible = false;
    this.newBest.visible = false;
    this.medal.visible = false;
    // ready
    this.ready.visible = false;
    this.tap.visible = false;
    // opener
    this.title.visible = false;
    this.startButton.visible = false;
    this.scoreButton.visible = false;

    this.updateScores();

    switch(this.scene) {
      case 'opener':
        this.reset();
        this.title.visible = true;
        this.startButton.visible = true;
        this.scoreButton.visible = true;
        this.frappy.x = (this.title.x + scale(this.title.width)) + scale(12);
        this.frappy.y = (this.title.y + scale(10));
      break;
      case 'ready':
        this.ready.visible = true;
        this.tap.visible = true;
        this.frappy.x = (this.sys.game.config.width / 2) - scale(50);
        this.frappy.y = (this.sys.game.config.height / 2) - scale(20);
      break;
      case 'gameover':
        this.gameOver.visible = true;
        this.scoreBoard.visible = true;
        this.okButton.visible = true;
        this.shareButton.visible = true;
        if(this.isNewBest) {
          this.newBest.visible = true;
        };
        if(this.points>=10) {
          this.medal.visible = true;
        };
      break;
      case 'score':
        this.title.visible = true;
        this.scoreBoard.visible = true;
        this.okButton.visible = true;
        this.shareButton.visible = true;
        if(this.best>=10) {
          this.medal.visible = true;
        };
      break;
      case 'play':
        this.paused = false;
        this.frappy.setGravityY(this.GRAVITY);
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
    this.frappy.setGravityY(0).setVelocityY(0).play('fly');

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
    this.playFlashTween();
    this.sound.play('hit');
    this.frappy.setVelocity(0).stop();
    this.dead = true;
    if(this.points > this.best) {
      this.best = this.points;
      this.isNewBest = true;
      this.storage.set('best', this.best);
    };
    this.setScene('gameover');

  };
  playFlashTween() {

    this.flash.alpha = 1;
    
    this.tweens.add({
      targets: this.flash,
      alpha: { start: 1, to: 0 },
      ease: 'Power0',
      duration: 250,
      repeat: 0,
      yoyo: false
    });

  };
	PIPE_MIN_Y = scale(-100);
	PIPE_MAX_Y = scale(0);
  PIPE_SPACE = scale(50);
  PIPE_GAP = scale(100);
  GRAVITY = scale(350);
  FLAP = scale(-150);
  isNewBest = false;
  dead = false;
  paused = true;
  scene = 'opener';
  points = 0;
  best = 0;
};