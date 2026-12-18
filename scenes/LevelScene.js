//import Phaser from "phaser"

import { Player } from "../entities/Player.js";
import { Bullet } from "../entities/Bullet.js";
import { WeaponManager, WEAPON, WEAPON_NAMES } from '../utils/weapons.js';
import Background from "../utils/background.js";
import { GAME_WIDTH, GAME_HEIGHT } from '../main.js';
import { PHYSICS } from '../utils/physics.js';
import { Cerebro } from "../entities/BrainBoss.js";
import MaximumJumbo from "../entities/MaximumJumbo.js";

export class LevelScene extends Phaser.Scene {
  constructor() {
    super("Level1");
    this.noMore = false;
    this.deaths = 0
  }

  create() {
    this.cursors = this.input.keyboard.createCursorKeys();

    this.music = this.sound.add("music", { loop: true });
    this.music.play();

    this.victory = this.sound.add("victory");

    // let height = GAME_HEIGHT;
    this.fang = new Player(this, 3100, 100);

    this.bullets = this.physics.add.group({
      classType: Bullet,
      maxSize: 50,
      runChildUpdate: true
    });

    this.weaponManager = new WeaponManager(this);

    // this.enemies = this.physics.add.group({
    //   classType: Enemy,
    //   runChildUpdate: true
    // });

    this.bg = new Background(this);
    this.bg.create();

    this.brain = new Cerebro(this, this.bg);

    // // Spawn inicial de enemigos
    // this.time.delayedCall(1000, () => {
    //   this.spawnEnemy(180, height / 2);
    // }); // HUD 

    // this.enemySpawnTimer = this.time.addEvent({
    //   delay: 3000,
    //   callback: this.spawnEnemyLoop,
    //   callbackScope: this,
    //   loop: true
    // }); // Puntuación

    // this.mole = new Boss(this, 400, 200, "mole")
    //   .setGravity(0, 2000)
    //   .play("mole-walk")
    //   .setDepth(10)
    //   .setScale(2)
    //   .setBounce(1, 1)
    // .setVelocityX(-400)
    // .setCollideWorldBounds(true);

    this.cameras.main.startFollow(this.fang);

    // 4. Grupo de autos
    this.carsGroup = this.physics.add.group();

    // 5. Maximum Jumbo
    this.jumbo = new MaximumJumbo(this, 4570, 200, {
      target: this.fang,
      carsGroup: this.carsGroup,
      groundY: 130,
      carTextures: {
        car: 'brain-attacks',
        wrecked: 'brain-attacks',
        smokeAnimKey: 'fire-smoke'
      }
    })


    this.physics.add.overlap(
      this.bullets,
      [
        this.brain,
        this.jumbo],
      this.hitEnemy,
      (bullet, enemy) => bullet.isActive && !enemy.isDead, // Solo colisiona si ambos están activos
      this
    );

    this.playerDamageCollide = this.physics.add.overlap(this.fang,
      [
        // this.brain, 
        this.brain.ojos,
        this.carsGroup], this.takeDamage, null, this);

    this.physics.add.collider([this.fang,
    this.brain.ojos,
    this.jumbo], this.bg.platforms);

    this.coords = this.add.text(10, 10, 'Muertes: ', {
      font: '14px monospace',
      color: '#ffffff'
    }).setScrollFactor(0);
  }



  update() {
    this.fang.update();
    this.bg.updateParallax()
    if (this.fang.controls.fire.isDown) this.fireWeapon();

    if (this.jumbo.isDead) {
      if (this.noMore) return;
      this.noMore = true;
      this.music.stop();
      this.time.delayedCall(5000, () => {
        this.victory.play();
      })
    }

    if (Phaser.Input.Keyboard.JustDown(this.fang.controls.prevWeapon)) this.cycleWeapon(1);
    if (Phaser.Input.Keyboard.JustDown(this.fang.controls.nextWeapon)) this.cycleWeapon(-1);

    this.coords.setText("Muertes: " + this.deaths).setDepth(100)

    if (this.fang.x >= 4570 || !this.jumbo.isDead && this.jumbo.isActive) {
      this.physics.world.setBounds(4570 - 160, 0, 320, 240);
      this.cameras.main.setBounds(4570 - 160, 0, 320, 240);
      this.jumbo.Apears();
    } else if (this.fang.x >= 3810 && !this.brain.isDead) {
      this.physics.world.setBounds(3810 - 160, 448 - 240, 320, 240);
      this.cameras.main.setBounds(3810 - 160, 448 - 240, 320, 240);
      this.brain.Apears()
    } else if (this.brain.isDead) {
      this.physics.world.setBounds(2500, 0, 1800, 448);
      this.cameras.main.setBounds(2500, 0, 1800, 448);
    }
  }

  takeDamage(amount = 1) {
    if (this.fang.invulnerableTimer || this.fang.isDead || this.fang.isDamaged) return;
    this.fang.invulnerableTimer = true;
    this.fang.isDamaged = true
    this.fang.die();
    this.deaths++
    this.time.delayedCall(200, () => {
      this.fang.isDamaged = false;
    })
    if (this.playerDamageCollide) this.playerDamageCollide.active = false;
    this.time.delayedCall(3200, () => {
      if (this.playerDamageCollide) this.playerDamageCollide.active = true;
      this.fang.invulnerableTimer = false;
    });
  }

  cycleWeapon(delta) {
    let newWeapon = this.weaponManager.currentWeapon + delta;
    if (newWeapon >= WEAPON.MAX) newWeapon = 0;
    if (newWeapon < 0) newWeapon = WEAPON.MAX - 1;
    this.weaponManager.setWeapon(newWeapon);

    // Mostrar feedback visual
    const weaponName = WEAPON_NAMES[newWeapon];
    // this.showWeaponChange(weaponName);
  }

  fireWeapon() {
    const facingX = this.fang.flipX ? -1 : 1; // o this.player.flipX ? -1 : 1
    const onGround = this.fang.body.blocked.down || this.fang.body.touching.down;

    let aimX = 0;
    let aimY = 0;

    if (this.cursors.left.isDown) aimX -= 1;
    if (this.cursors.right.isDown) aimX += 1;
    if (this.cursors.up.isDown) aimY -= 1;
    if (this.cursors.down.isDown) aimY += 1;

    // En suelo, si pulsas Abajo sin izquierda/derecha, el personaje se agacha y dispara horizontal
    if (onGround && aimY > 0 && aimX === 0) {
      aimX = facingX;
      aimY = 0;
    }

    // Si no pulsas ninguna dirección, dispara hacia donde mira el personaje
    if (aimX === 0 && aimY === 0) {
      aimX = facingX;
    }

    this.weaponManager.fire(this, this.fang.x, this.fang.y + 10, aimX, aimY);
  }

  getWeaponName() {
    return WEAPON_NAMES[this.weaponManager.currentWeapon];
  }


  spawnEnemyLoop() {
    //  if (!this.fang /*|| !this.fang.isAlive*/) return;  
    const spawnY = 100;
    const spawnX = this.fang.x > 120 ? 40 : GAME_WIDTH - 40;
    this.spawnEnemy(spawnX, spawnY);
  }

  spawnEnemy(x, y) {
    const enemy = new Enemy(this, x, y);
    this.add.existing(enemy);
    this.physics.add.existing(enemy);
    this.enemies.add(enemy);
    // enemy.body.setSize(PHYSICS.PLAYER_WIDTH, PHYSICS.PLAYER_HEIGHT);
    // enemy.body.setOffset(PHYSICS.PLAYER_OFFSET_X, PHYSICS.PLAYER_OFFSET_Y);
    enemy.setVelocityX(PHYSICS.ENEMY_SPEED * enemy.direction);
    // this.physics.add.collider(enemy, this.bg.platforms);
  }


  hitEnemy(enemy, bullet) {
    if (!bullet.isActive || enemy.isDead) return; //enemy.isHurt
    this.sound.play("damage")
    enemy.setTint(0xffff00);
    enemy.takeDamage(bullet.damage);
    bullet.takeDamage();
    if (enemy.health <= 0) {
      enemy.isDead = true
      this.cameras.main.shake(3000, 0.02);
      enemy.Agony()
      this.EnemyBurns(enemy.x, enemy.y, enemy.x + enemy.width, enemy.y + enemy.height);
      this.time.delayedCall(3000, () => {
        if (!enemy.active) return;
        enemy.clearTint();
        enemy.disableBody(true, true);
      });
    } else {
      // Flash corto de daño (45-80 ms permite que varias balas de Spread Gun sumen daño)
      this.time.delayedCall(50, () => {
        if (!enemy.active || enemy.isDead) return;
        enemy.clearTint();
      });
    }
  }

  EnemyBurns(x, y, width, height) {
    let burns = this.sound.add("explosion2");
    burns.play();

    for (let i = 0; i < 30; i++) {
      let fire = this.make.sprite({
        key: "fire",
        x: { randInt: [x, width] },
        y: { randInt: [y, height] },
        scale: 1.5
      }).setDepth(100);
      fire.play({
        key: "explode",
        delay: Math.random() * 500
      });
      // Destruir el sprite de explosión al terminar para no acumular objetos muertos
      fire.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => {
        fire.destroy();
      });

    }
  }
}

