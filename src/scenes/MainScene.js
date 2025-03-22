import { Scene } from 'phaser';

export class MainScene extends Scene {
  constructor() {
    super('MainScene');
  };
  init() {
      
    this.ball = this.physics.add.image(100, -200, 'spritesheet', 'frappy-1');
    this.ball.setGravityY(300);

    let groundX = this.sys.game.config.width/2;
    let groundY = this.sys.game.config.height*.95;
    this.ground = this.physics.add.image(groundX, groundY, 'spritesheet', 'floor');
    this.ground.displayWidth = this.sys.game.config.width;

    this.physics.add.collider(this.ball, this.ground);
    this.ground.setImmovable();

    this.input.on('pointerdown', this.jump, this);

  };
  create() {
    
  };
  update() {
    
  };
  jump() {
    
    this.ball.setVelocityY(-200);
    this.sound.play('wing');

  };
};