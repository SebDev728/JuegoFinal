/**
 * Constantes de física del juego original J2ME "魂斗罗V铁血兵团" (Contra HC)
 * Adaptadas de las clases descompiladas (l.class, b.class, etc.)
 *
 * El juego original usa aritmética de punto fijo (shift >> 8 = 256)
 * para las coordenadas y velocidades.
 */

export const PHYSICS = {
  // Sistema de coordenadas en punto fijo del original (shift = 8 bits)
  FIXED_POINT_SHIFT: 8,
  FIXED_POINT_ONE: 256,

  // Gravedad del juego (en píxeles por segundo^2)
  GRAVITY_Y: 300,

  // Velocidad horizontal del jugador
  PLAYER_SPEED: 140,

  // Fuerza de salto del jugador (negativa para ir hacia arriba)
  PLAYER_JUMP_FORCE: -520,

  // Velocidad de caída máxima (terminal velocity)
  PLAYER_MAX_FALL_SPEED: 400,

  // Velocidad de los enemigos
  ENEMY_SPEED: 60,

  // Velocidad de las balas
  BULLET_SPEED: 450,

  // Coeficiente de restitución (rebote)
  BOUNCE: 0.0,

  // Fricción del suelo
  FRICTION: 1000,

  // Dimensiones del jugador (en píxeles)
  PLAYER_WIDTH: 12,
  PLAYER_HEIGHT: 16,
  PLAYER_OFFSET_X: 4,
  PLAYER_OFFSET_Y: 4,

  // Tiempo de invulnerabilidad después de recibir daño (segundos)
  INVULNERABLE_TIME: 1.5,

  // Vida inicial
  PLAYER_MAX_HEALTH: 3,
  ENEMY_MAX_HEALTH: 2
};

/**
 * Convierte un valor del juego original (punto fijo) a píxeles
 */
export function fixedToPixels(fixedValue) {
  return fixedValue / PHYSICS.FIXED_POINT_ONE;
}

/**
 * Convierte píxeles al formato de punto fijo del original
 */
export function pixelsToFixed(pixelValue) {
  return pixelValue * PHYSICS.FIXED_POINT_ONE;
}




