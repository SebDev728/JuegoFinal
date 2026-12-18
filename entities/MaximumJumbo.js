import { Boss } from './Boss.js';
import CarProjectile from './CarProjectile.js';

export default class MaximumJumbo extends Boss {
  /**
   * @param {Phaser.Scene} scene
   * @param {number} x
   * @param {number} y
   * @param {object} config
   */
  constructor(scene, x, y, config) {
    super(scene, x, y, "jumbo-body");

    this.scene = scene;
    this.target = config.target;          // Referencia al jugador
    this.carsGroup = config.carsGroup;    // Grupo físico de autos
    this.groundY = config.groundY;

    this.walkTween = null;
    this.deathTween = null;
    this.attackTimer = null;

    this.scene.add.existing(this);
    this.scene.physics.add.existing(this);
    // Sprites internos del contenedor
    this.setSize(40, 30).setOffset(110, 20).setDepth(2).setScale(0.2)
  }

  setTarget(target) {
    this.target = target;
  }


  Apears() {
    if (!this.isActive) {
      this.isActive = true;
      // 1. Caminar de un lado a otro
      this.walkTween = this.scene.tweens.chain({
        targets: this,
        tweens: [
          {
            y: 400,
            duration: 3000,
          },
          {
            y: { from: 400, to: -700 },
            scale: 1,
            duration: 3000,
          },
          {
            y: -700,
            duration: 100,
          },

          {
            y: { from: -700, to: 400 },
            duration: 3000,
            onComplete: () => this.scene.cameras.main.shake(260, 0.02)
          },
          {
            y: 380,
            duration: 2000,
          },
          {
            y: { from: 380, to: 240 },
            duration: 2000,

          },
          {
            y: 240,
            duration: 2000,
            onComplete: () => this.startAliveBehavior()
          },
        ],

        // x: this.bodySprite.x - 25,

      });
    }
  }
  /**
   * Inicia el comportamiento cuando Jumbo está VIVO
   */
  startAliveBehavior() {
    this.setBounce(1, 1).setVelocityX(200)
      .setGravity(0, 500)
      .setCollideWorldBounds(true);

    // 1. Caminar de un lado a otro
    // this.walkTween = this.scene.tweens.add({
    //   targets: this,
    //   x: { from: 4307, to: 4793 },
    //   // x: this.bodySprite.x - 25,

    //   duration: 3000,
    //   yoyo: true,
    //   repeat: -1,
    //   ease: 'Sine.easeInOut'
    // });

    // 2. Lanzar un auto cada 2 segundos
    this.attackTimer = this.scene.time.addEvent({
      delay: 1000,
      callback: this.throwCar,
      callbackScope: this,
      loop: true
    });
  }



  /**
   * Crea un auto y lo lanza hacia las coordenadas del jugador
   */
  throwCar() {
    if (this.isDead || !this.target) return;

    const startX = this.x;
    const startY = this.y - 200;

    const car = new CarProjectile(this.scene, startX, startY);
    this.carsGroup.add(car);

    // Apuntar a la posición X del jugador sobre el nivel del suelo
    const targetX = this.target.x;
    const targetY = this.groundY;

    car.launchTowards(targetX, targetY, 0.9);
  }

  /**
   * Cambia al estado cuando Jumbo NO está VIVO
   */


  Agony() {

    // 3. Rotar ligeramente de lado a lado
    this.deathTween = this.scene.tweens.add({
      targets: this,
      angle: { from: -6, to: 6 },
      duration: 500,
      yoyo: -1,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // 1. Dejar de lanzar carros
    if (this.attackTimer) {
      this.attackTimer.remove(false);
      this.attackTimer = null;
    }
  }
}