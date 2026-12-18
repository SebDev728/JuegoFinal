export default class CarProjectile extends Phaser.Physics.Arcade.Sprite {
  /**
   * @param {Phaser.Scene} scene
   * @param {number} x
   * @param {number} y
   * @param {object} textures - { car, wrecked, smokeTexture, smokeAnimKey }
   */
  constructor(scene, x, y) {
    super(scene, x, y, "fire");

    this.texturesConfig = "fire";
    this.hasCrashed = false;

    scene.add.existing(this);
    scene.physics.add.existing(this);

    // Configuración física inicial
    this.setOrigin(0.5).setDepth(100).setFrame(2)
    // this.body.setAllowGravity(true);
    // this.body.setGravityY(800);
    this.setAngularVelocity(Phaser.Math.Between(250, 450)); // Giro en el aire

    this.setCollideWorldBounds(true)
      .setGravity(0, 700)

  }

  /**
   * Calcula la velocidad inicial (vx, vy) para describir un arco y caer en (targetX, targetY)
   */
  launchTowards(targetX, targetY, flightTime = 0.9) {
    const startX = this.x;
    const startY = this.y;
    const gravity = this.body.gravity.y;

    const vx = (targetX - startX) / flightTime;
    const vy = (targetY - startY - 0.5 * gravity * flightTime * flightTime) / flightTime;

    this.setVelocity(vx, vy);
  }

  /**
   * Llamado por el collider de la escena al tocar el suelo
   */
  onGroundImpact() {
    if (this.hasCrashed) return;
    this.hasCrashed = true;

    // Detener físicas para convertirlo en despojo estático
    this.setAngularVelocity(0);
    this.setVelocity(0, 0);
    if (this.body) {
      this.body.enable = false;
    }

    // Cambiar a sprite de auto desguazado
    this.setTexture(this.texturesConfig.wrecked);
    this.setAngle(0);

    // Animación de humo/explosión
    const smoke = this.scene.add.sprite(
      this.x,
      this.y - 20,
      this.texturesConfig.smokeTexture
    );
    smoke.setDepth(10);
    smoke.play(this.texturesConfig.smokeAnimKey);

    // Limpiar el auto desguazado tras unos segundos
    this.scene.time.delayedCall(4000, () => {
      this.destroy();
    });
  }
}