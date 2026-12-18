export class Ojo extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, 'brain-attacks');
    this.tiempoVida = 0;

    this.setFrame(7)
  }

  lanzar(velocidadX, velocidadY) {
    // Activar sprite y cuerpo físico
    this.setActive(true);
    this.setVisible(true);
    this.setDepth(100)

    this.body.enable = true;

    // Configuración de rebote y límites del mundo
    this.setBounce(0.85); // Rebote casi perfecto
    this.setCollideWorldBounds(true); // Rebota en los bordes de la pantalla

    // Velocidad inicial
    this.setVelocity(velocidadX, velocidadY);

    // Tiempo de vida antes de autodestruirse (ej. 6 segundos)
    this.tiempoVida = 6000;
  }

  desactivar() {
    this.setActive(false);
    this.setVisible(false);
    this.body.enable = false;
    this.setVelocity(0, 0);
  }

  // Se ejecuta automáticamente si el grupo tiene runChildUpdate: true
  preUpdate(time, delta) {
    super.preUpdate(time, delta);

    if (!this.active) return;

    // Reducir tiempo de vida para no saturar la memoria
    this.tiempoVida -= delta;
    if (this.tiempoVida <= 0) {
      this.desactivar();
    }
  }
}