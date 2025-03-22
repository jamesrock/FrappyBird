import { Scene } from 'phaser';

export class MainScene extends Scene {
  constructor() {
    super('MainScene');
  };
  init() {
      
    this.ball = this.physics.add.sprite(100, -200, 'ball');
    this.ball.setGravityY(300);

    let bounceVel = -300;

    let groundX = this.sys.game.config.width/2;
    let groundY = this.sys.game.config.height*.95;
    this.ground = this.physics.add.sprite(groundX, groundY, 'floor');
    this.ground.displayWidth = this.sys.game.config.width;

    this.physics.add.collider(this.ball, this.ground, () => {
      if(bounceVel) {
        this.jump(bounceVel);
      };
      bounceVel += 100;
    });
    this.ground.setImmovable();

    // this.input.on('pointerdown', this.jump, this);

  };
  create() {
      
  };
  update() {
      
  };
  jump(val) {
    this.ball.setVelocityY(val);
  };
}