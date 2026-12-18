//import Phaser from 'phaser';
import { PHYSICS } from '../utils/physics.js';

export class Bullet extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'bullet', 0);

    this.scene = scene;
    this.speed = PHYSICS.BULLET_SPEED;
    this.damage = 1;
    this.canPierce = false;
    this.bulletLife = 1000;
    this.isActive = false;

    this.scene.add.existing(this);
    this.scene.physics.add.existing(this);

    // Física base
    this.body.setAllowGravity(false);
    this.setDepth(100)

    // Temporizador de vida
    this.lifeTimer = this.scene.time.addEvent({
      delay: this.bulletLife,
      callback: this.deactivate,
      callbackScope: this,
      loop: false
    });
  }
  // fire(x, y, velocityX, velocityY, config) {
  //   this.setActive(true);
  //   this.setVisible(true);
  //   this.body.enable = true; // <-- Reactiva la hitbox de la bala
  //   this.setPosition(x, y);
  //   this.setVelocity(velocityX, velocityY);
  //   this.body.setAllowGravity(false);

  //   this.damage = config.bulletDamage || 1;
  //   this.canPierce = config.canPierce || false;
  //   this.bulletLife = config.bulletLife || 1000;
  //   this.isActive = true;

  //   if (this.lifeTimer) this.lifeTimer.remove(false);
  //   this.lifeTimer = this.scene.time.addEvent({
  //     delay: this.bulletLife,
  //     callback: this.deactivate,
  //     callbackScope: this,
  //     loop: false,
  //   });
  // }

  // deactivate() {
  //   this.isActive = false;
  //   this.setActive(false);
  //   this.setVisible(false);
  //   this.setVelocity(0, 0);
  //   if (this.body) {
  //     this.body.enable = false; // <-- Apaga la hitbox al reciclar
  //   }
  // }
  // }

  // /**
  //  * Dispara una bala con configuración de arma específica
  //  */
  fire(x, y, velocityX, velocityY, config) {
    this.setActive(true);
    this.setVisible(true);
    this.x = x;
    this.y = y;
    this.setVelocity(velocityX, velocityY);
    this.body.setAllowGravity(false);
    this.setFrame(config.spriteFrame);
    this.scene.sound.play(config.sfx, { volume: 0.5 })


    this.damage = config.bulletDamage || 1;
    this.canPierce = config.canPierce || false;
    this.bulletLife = config.bulletLife || 1000;
    this.isActive = true;

    // Reiniciar temporizador de vida
    this.lifeTimer.remove();
    this.lifeTimer = this.scene.time.addEvent({
      delay: this.bulletLife,
      callback: this.deactivate,
      callbackScope: this,
      loop: false
    });
  }

  deactivate() {
    this.isActive = false;
    this.setActive(false);
    this.setVisible(false);
    this.setVelocity(0, 0);
  }

  takeDamage() {
    // Si no puede atravesar, destruir al impactar
    if (!this.canPierce) {
      this.deactivate();
    }
  }
}


