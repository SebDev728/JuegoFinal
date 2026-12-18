/**
 * Sistema de armas múltiples para Contra HC - Port a Phaser 3
 *
 * Basado en el análisis de las clases descompiladas del juego J2ME:
 *   f.class - metodo a(int n, int n2, int n3) configura el disparo segun arma
 *   l.class - l.a.e[25] arma actual (0=pistola, 1-5=armas multiples)
 *   l.class - l.a.e[26] numero de variantes de arma
 *
 * Tipos de armas:
 *   WEAPON_PISTOL: 0 - Disparo simple directo
 *   WEAPON_SPREAD: 1 - Triple disparo en abanico
 *   WEAPON_LASER:  2 - Laser atraviesa enemigos
 *   WEAPON_FLAME:  3 - Lanzallamas corto alcance
 *   WEAPON_MACHINE:4 - Subfusil (ráfaga rápida)
 */

export const WEAPON = {
  // PISTOL: 0,
  MACHINE: 0,
  SPREAD: 1,
  // LASER: 2,
  // FLAME: 3,
  MAX: 2 // Total de armas disponibles
};

export const WEAPON_NAMES = [
  // 'Pistola',
  'Subfusil',
  'Abanico',
  // 'Laser'
  // 'Lanzallamas',
];

export const WEAPON_CONFIG = {
  /* [WEAPON.PISTOL]: {
     name: 'Pistola',
     fireRate: 400,        // ms entre disparos
     bulletsPerShot: 1,
     spreadAngle: 0,
     bulletSpeed: 450,
     bulletLife: 1000,
     bulletDamage: 1,
     canPierce: false,
     spriteFrame: 0
   },*/
  [WEAPON.MACHINE]: {
    name: 'Subfusil',
    fireRate: 70,
    bulletsPerShot: 1,
    spreadAngle: 0.1,
    bulletSpeed: 500,
    bulletLife: 800,
    bulletDamage: 1,
    canPierce: false,
    spriteFrame: 1,
    sfx: "bullet"
  },
  [WEAPON.SPREAD]: {
    name: 'Abanico',
    fireRate: 150,
    bulletsPerShot: 5,
    spreadAngle: 0.25,     // radianes (+/- 28.6 deg)
    bulletSpeed: 800,
    bulletLife: 1000,
    bulletDamage: 1,
    canPierce: false,
    spriteFrame: 0,
    sfx: "spread"
  },
  // [WEAPON.LASER]: {
  //   name: 'Laser',
  //   fireRate: 200,
  //   bulletsPerShot: 1,
  //   spreadAngle: 0,
  //   bulletSpeed: 600,
  //   bulletLife: 500,
  //   bulletDamage: 2,
  //   canPierce: false,
  //   spriteFrame: 1,
  //   sfx: "crush"
  // }
  // [WEAPON.FLAME]: {
  //   name: 'Lanzallamas',
  //   fireRate: 150,
  //   bulletsPerShot: 1,
  //   spreadAngle: 0.3,
  //   bulletSpeed: 200,
  //   bulletLife: 300,
  //   bulletDamage: 1,
  //   canPierce: true,
  //   spriteFrame: 3
  // },

};

/**
 * Gestiona el estado de armas del jugador
 */
export class WeaponManager {
  constructor(player) {
    this.player = player;
    this.currentWeapon = WEAPON.MACHINE;
    this.lastFireTime = 0;
    this.isFiring = false;
  }

  setWeapon(weaponType) {
    if (weaponType >= 0 && weaponType < WEAPON.MAX) {
      this.currentWeapon = weaponType;
    }
  }

  getCurrentWeapon() {
    return this.currentWeapon;
  }

  getConfig() {
    return WEAPON_CONFIG[this.currentWeapon];
  }

  /**
   * Dispara si ha pasado suficiente tiempo desde el último disparo
   * Retorna true si se disparó algo
   */
  fire(scene, x, y, aimX = 1, aimY = 0) {
    const now = scene.time.now;
    const config = this.getConfig();


    if (now - this.lastFireTime < config.fireRate) {
      return false;
    }

    // Normalizar entrada a un vector de 8 direcciones (-1, 0, 1)
    const dirX = Math.sign(aimX);
    const dirY = Math.sign(aimY);

    // Si no hay dirección activa, apuntar a la derecha por defecto
    const effectiveX = dirX === 0 && dirY === 0 ? 1 : dirX;
    const effectiveY = dirX === 0 && dirY === 0 ? 0 : dirY;

    // Ángulo base en radianes para cualquiera de las 8 direcciones
    const baseAngle = Math.atan2(effectiveY, effectiveX);

    this.lastFireTime = now;
    const bullets = [];

    for (let i = 0; i < config.bulletsPerShot; i++) {
      let angleOffset = 0;
      if (config.bulletsPerShot > 1) {
        angleOffset = (i - (config.bulletsPerShot - 1) / 2) * config.spreadAngle;
      }

      const finalAngle = baseAngle + angleOffset;
      const velocityX = Math.cos(finalAngle) * config.bulletSpeed;
      const velocityY = Math.sin(finalAngle) * config.bulletSpeed;

      const bullet = scene.bullets.get();
      if (bullet) {
        bullet.fire(x, y - 8, velocityX, velocityY, config);
        bullets.push(bullet);

      }
    }

    return bullets;
  }

  update() {
    // Para armas automáticas, el disparo se maneja en el bucle principal
  }
}
