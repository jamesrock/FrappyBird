import { Scene } from 'phaser';
import { ROCK_MATH } from '../ROCK';

const applySafeArea = (value) => {
  return value;
};

export class Main extends Scene {
  constructor() {
    super('Main');
  };
  create() {

    this.add.tileSprite(0, 0, this.sys.game.config.width, this.sys.game.config.height, 'spritesheet', 'background').setDisplayOrigin(0, 0);
    
    this.frappy = this.physics.add.image(100, -200, 'spritesheet', 'frappy-1');
    this.frappy.setGravityY(300);

    let pipeX = this.sys.game.config.width + 200;

    const pipe1Top = this.physics.add.image(pipeX, this.getRandomPipeY(), 'spritesheet', 'pipe-top');
    const pipe1Bottom = this.physics.add.image(pipeX, (pipe1Top.y + pipe1Top.height + this.PIPE_SPACE), 'spritesheet', 'pipe-bottom');

    pipeX += this.PIPE_GAP;

    const pipe2Top = this.physics.add.image(pipeX, this.getRandomPipeY(), 'spritesheet', 'pipe-top');
    const pipe2Bottom = this.physics.add.image(pipeX, (pipe2Top.y + pipe2Top.height + this.PIPE_SPACE), 'spritesheet', 'pipe-bottom');

    pipeX += this.PIPE_GAP;

    const pipe3Top = this.physics.add.image(pipeX, this.getRandomPipeY(), 'spritesheet', 'pipe-top');
    const pipe3Bottom = this.physics.add.image(pipeX, (pipe3Top.y + pipe3Top.height + this.PIPE_SPACE), 'spritesheet', 'pipe-bottom');

    this.pipes = [[pipe1Top, pipe1Bottom], [pipe2Top, pipe2Bottom], [pipe3Top, pipe3Bottom]];

    let groundX = this.sys.game.config.width/2;
    let groundY = this.sys.game.config.height-20;
    this.floor = this.physics.add.image(groundX, groundY, 'spritesheet', 'floor');

    const hitHandler = () => {
      if(this.DEAD) {
        return;
      };
      this.sound.play('hit');
      this.DEAD = true;
      this.scene.launch('GameOver');
    };

    this.physics.add.collider(this.frappy, this.floor);
    this.pipes.forEach((pipeGroup) => {
      this.physics.add.collider(this.frappy, pipeGroup[0], hitHandler);
      this.physics.add.collider(this.frappy, pipeGroup[1], hitHandler);
      pipeGroup[0].setImmovable();
      pipeGroup[1].setImmovable();
    });
    this.floor.setImmovable();

    this.input.on('pointerdown', this.jump, this);

  };
  update() {

    if(this.DEAD) {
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
    
    this.frappy.setVelocityY(-120);
    this.sound.play('wing');

  };
  getRandomPipeY() {

		return ROCK_MATH.random(applySafeArea(this.PIPE_MIN_Y), applySafeArea(this.PIPE_MAX_Y));

	};
	PIPE_MIN_Y = -50;
	PIPE_MAX_Y = 80;
  PIPE_SPACE = 50;
  PIPE_GAP = 100;
  DEAD = false;
};