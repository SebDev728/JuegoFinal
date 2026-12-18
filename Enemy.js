import { PHYSICS } from '../utils/physics.js';

export default class Enemy extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, "spider");

    this.scene = scene;
    this.isDead = true;
    this.maxHealth = PHYSICS.ENEMY_MAX_HEALTH;
    this.health = this.maxHealth;
    this.speed = PHYSICS.ENEMY_SPEED;
    this.direction = -1; // Por defecto camina hacia la izquierda
    this.canShoot = false;
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.play("spider-walk")
      .setAngle(0.5).setGravity(0, 2000)


    // Física
    this.setCollideWorldBounds(true)
    this.setSize(PHYSICS.PLAYER_WIDTH, PHYSICS.PLAYER_HEIGHT)
      .setOffset(PHYSICS.PLAYER_OFFSET_X, PHYSICS.PLAYER_OFFSET_Y)
    this.setVelocityX(this.speed * this.direction)
      .setDepth(100)
    this.body.setAllowGravity(true);
    // Velocidad inicial
  }

  update() {
    if (this.isDead) return;
    // Patrulla: mover en dirección actual, cambiar si choca
    if (this.body.blocked.left || this.body.blocked.right) {
      this.direction *= -1;
      this.setVelocityX(this.speed * this.direction);
    }
    // Aplicar velocidad
    this.setVelocityX(this.speed * this.direction);
  }

  takeDamage(amount) {
    this.health -= amount;

    if (this.health <= 0) {
      this.isDead = true;
      this.destroy();
    }
  }
}



