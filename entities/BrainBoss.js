import { Boss } from './Boss.js';
import { Ojo } from './BrainEye.js';

export class Cerebro extends Boss {
  constructor(scene, suelo) {
    super(scene, 3810, 400, 'brain');

    // Propiedades físicas del jefe
    this.setCollideWorldBounds(true);
    this.setImmovable(true);

    // Grupo de ojos con reciclaje (Pool)
    this.ojos = scene.physics.add.group({
      classType: Ojo,
      maxSize: 30,
      runChildUpdate: true
    });

    // Colisión de los ojos con el suelo para que reboten
    if (suelo) {
      scene.physics.add.collider(this.ojos, suelo);
    }

  }

  Apears() {
    if (!this.isActive) {
      this.isActive = true;
      // Iniciar comportamiento
      this.iniciarMovimiento();
      this.iniciarLanzamientoOjos();
      this.play("brain-awaken")
    }
  }

  iniciarMovimiento() {

    const margen = 100;
    this.tweenMovimiento = this.scene.tweens.chain({
      targets: this,
      tweens: [
        {
          y: 290,
          duration: 2000,
        },
        {
          x: {
            from: this.x - 100,
            to: this.x + 100,
          },
          duration: 2000,
          ease: 'Sine.easeInOut',
          yoyo: true,
        }
      ],

      repeat: -1
    });
  }

  iniciarLanzamientoOjos() {
    this.timerOjos = this.scene.time.addEvent({
      delay: 750, // 3/4 de segundo
      callback: this.lanzarOjo,
      callbackScope: this,
      loop: true
    });
  }

  lanzarOjo() {
    if (this.isDead) return;

    // Obtener un ojo inactivo del grupo desde las coordenadas del cerebro
    const ojo = this.ojos.get(this.x, this.y);
    if (!ojo) return;

    // Ángulo y velocidad aleatoria hacia abajo
    const velocidadX = Phaser.Math.Between(-120, 120);
    const velocidadY = Phaser.Math.Between(150, 250);

    ojo.lanzar(velocidadX, velocidadY);
  }


  update() {
    if (this.isDead) {
      if (!this.noMore) {
        this.noMore = true;
        this.Agony()
      }
    }
  }

  Agony() {
    if (!this.isDead) return;
    this.isDead = true;

    // 1. Detener el Tween de movimiento
    if (this.tweenMovimiento) {
      this.tweenMovimiento.stop();
      this.tweenMovimiento = null;
    }

    // 2. Dejar de lanzar ojos (detener Timer)
    if (this.timerOjos) {
      this.timerOjos.remove(false);
      this.timerOjos = null;
    }

    // 3. Opcional: desactivar los ojos que quedaron en pantalla
    this.ojos.getChildren().forEach(ojo => {
      if (ojo.active) ojo.desactivar();
    });

    // 4. Efecto visual de muerte
    this.setTint(0xff0000);
    this.body.enable = false; // Desactiva colisiones del jefe muerto
  }
}