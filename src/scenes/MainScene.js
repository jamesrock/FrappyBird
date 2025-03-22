import { Scene } from 'phaser';

export class MainScene extends Scene {
  constructor() {
    super('MainScene');
  };
  init() {
      
    this.frappy = this.physics.add.image(100, -200, 'spritesheet', 'frappy-1');
    this.frappy.setGravityY(300);

    let groundX = this.sys.game.config.width/2;
    let groundY = this.sys.game.config.height-20;
    this.floor = this.physics.add.image(groundX, groundY, 'spritesheet', 'floor');

    this.physics.add.collider(this.frappy, this.floor);
    this.floor.setImmovable();

    this.input.on('pointerdown', this.jump, this);

  };
  create() {
    
  };
  update() {
    
  };
  jump() {
    
    this.frappy.setVelocityY(-100);
    this.sound.play('wing');

  };
};