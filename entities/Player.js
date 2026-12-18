import { PHYSICS } from '../utils/physics.js';

export class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x = 100, y = 420) {
    super(scene, x, y, 'ray');
    this.scene = scene;

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true)
      .setDepth(100)
      .setSize(20, 30)
      .setOffset(20, 29)


    this.cursors = scene.input.keyboard.createCursorKeys();
    this.controls = {
      fire: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z),
      jump: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.X),
      prevWeapon: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.C),
      nextWeapon: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.V),
    };

    // Estado limpio del jugador
    this.health = 3;
    this.maxHealth = 3;
    this.isDead = false;
    this.invulnerableTimer = false;
    this.isSliding = false;
    this.slideTimer = null;
    this.isDamaged = false;


    this.slideVel = 300;

    // Constantes físicas
    this.speed = PHYSICS.PLAYER_SPEED ?? 280;
    this.jumpForce = PHYSICS.PLAYER_JUMP_FORCE ?? -850;
    this.gravityY = 1500 ?? PHYSICS.PLAYER_GRAVITY_Y;
  }

  update() {
    this.body.setGravity(0, this.gravityY);
    this.handleStateTriggers();
    this.handleMovement();
    this.handleAnimations();
  }

  handleStateTriggers() {
    const { down } = this.cursors;
    const onGround = this.body.blocked.down || this.body.touching.down;
    const wantsSlide = down.isDown && onGround && Phaser.Input.Keyboard.JustDown(this.controls.jump);

    if (wantsSlide && !this.isSliding && !this.invulnerableTimer) {
      this.startSlide();
    }
  }

  startSlide() {
    this.isSliding = true;
    if (this.scene.playerDamageCollide) this.scene.playerDamageCollide.active = false;

    if (this.slideTimer) this.slideTimer.remove(false);
    this.slideTimer = this.scene.time.delayedCall(400, () => {
      this.isSliding = false;
      if (this.scene.playerDamageCollide) this.scene.playerDamageCollide.active = true;
    });
  }

  handleMovement() {
    const { left, right, up, down } = this.cursors;
    const onGround = this.body.blocked.down || this.body.touching.down;
    const touchLeft = this.body.touching.left;
    const touchRight = this.body.touching.right;



    if (touchRight || touchLeft) {
      const isRight = touchRight;
      this.setGravity(isRight ? 300 : -300, 0);

      if (this.controls.fire.isDown) this.setVelocityY(0);
      else if (up.isDown) this.setVelocityY(-240);
      else if (down.isDown) this.setVelocityY(240);
      else if (Phaser.Input.Keyboard.JustDown(this.controls.jump)) {
        this.setVelocityX(isRight ? -240 : 240);
      } else {
        this.setVelocityY(0);
      }
      return;
    }


    if (this.isDead) {
      if (this.isDamaged) this.setVelocityY(-300)
      if (onGround) this.setVelocityX(0);
      else this.setVelocityX(this.flipX ? 200 : -200);
    }
    else if (this.isSliding && onGround) {
      this.setVelocityX(this.flipX ? -this.slideVel : this.slideVel);
      return;
    }
    else if (left.isDown) {
      this.setVelocityX(-this.speed);
      this.flipX = true;
    } else if (right.isDown) {
      this.setVelocityX(this.speed);
      this.flipX = false;
    } else {
      this.setVelocityX(0);
    }

    if (Phaser.Input.Keyboard.JustDown(this.controls.jump) && onGround && !down.isDown) {
      this.setVelocityY(this.jumpForce);
    }
  }

  handleAnimations() {
    const { left, right, up, down } = this.cursors;
    const onGround = this.body.blocked.down || this.body.touching.down;
    const touchLeft = this.body.touching.left;
    const touchRight = this.body.touching.right;


    if (this.isDead) {
      if (onGround) this.play("death", true)
      else this.play("defeated", true)
    }


    else if (this.isSliding && onGround) {
      this.play('slide', true);
    } else if (touchRight || touchLeft) {
      this.flipX = Boolean(touchRight);
      if (this.controls.fire.isDown) {
        if (up.isDown && left.isDown) this.play('climb-shot-left-up', true)
        else if (down.isDown && left.isDown) this.play('climb-shot-left-down', true)
        else if (right.isDown && up.isDown) this.play('climb-shot-right-up', true)
        else if (right.isDown && down.isDown) this.play('climb-shot-right-down', true)
        else if (right.isDown) this.play('climb-shot-right', true)
        else if (up.isDown) this.play('climb-shot-up', true)
        else if (down.isDown) this.play('climb-shot-down', true)
        else this.play('climb-shot-left', true);
      }
      else if (up.isDown || down.isDown) this.play('climb', true)
      else this.play('climb-shot-left', true);
    }

    else if (!onGround) this.play('jump', true);

    else if (right.isDown && up.isDown) {
      this.flipX = false;
      this.play('walk-shot-up', true);
    } else if (left.isDown && up.isDown) {
      this.flipX = true;
      this.play('walk-shot-up', true);
    } else if (right.isDown && down.isDown) {
      this.flipX = false;
      this.play('walk-shot-down', true);
    } else if (left.isDown && down.isDown) {
      this.flipX = true;
      this.play('walk-shot-down', true);
    }

    else if (right.isDown) {
      this.flipX = false;
      this.play('walk', true);
    } else if (left.isDown) {
      this.flipX = true;
      this.play('walk', true);
    } else if (up.isDown) {
      this.play('shot-up', true);
    } else if (down.isDown) {
      this.play('onFloor', true);
    } else {
      this.play('idle', true);
    }

  }

  die() {
    console.log("died!");
    this.scene.sound.play("defeated")
    this.isDead = true;
    this.isSliding = false;
    this.scene.events.emit('player:died');
    this.scene.time.delayedCall(1200, () => {
      this.respawn();
    });
  }

  respawn() {
    this.isDead = false;
    this.invulnerableTimer = true;
    this.setPosition(100, 100);
    this.setVelocity(0, -300);
    if (this.playerFloorCollide) this.playerFloorCollide.active = true;

    this.scene.events.emit('player:respawned', this.health);

    this.startBlink(2000);
    this.scene.time.delayedCall(2000, () => {
      this.invulnerableTimer = false;
      if (this.playerDamageCollide) this.playerDamageCollide.active = true;
    });
  }

  startBlink(duration) {
    this.scene.tweens.add({
      targets: this,
      alpha: 0.2,
      ease: 'Linear',
      duration: 100,
      repeat: Math.floor(duration / 200),
      yoyo: true,
      onComplete: () => this.setAlpha(1),
    });
  }
}




//import Phaser from 'phaser';
/*import { PHYSICS } from '../utils/physics.js';

export class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene) {
    super(scene, 100, 420, 'fang');

    this.scene = scene;
    
    this.keys = this.scene.input.keyboard.addKeys({
      z: Phaser.Input.Keyboard.KeyCodes.Z,
      x: Phaser.Input.Keyboard.KeyCodes.X,      
      c: Phaser.Input.Keyboard.KeyCodes.C,
      v: Phaser.Input.Keyboard.KeyCodes.V,
      enter: Phaser.Input.Keyboard.KeyCodes.ENTER
    }) //Usar mas esto.
  
    this.cursors = this.scene.input.keyboard.createCursorKeys();

    
    this.lastFired = 0
    this.OnClimb = false
    this.lifeCount = 3
    this.isDamaged = false
    this.health = 3 //this.maxHealth;
    this.isAlive = true
    this.invulnerableTimer = false
    this.invulnerableTimer = 0
    this.invencible = false
    this.died = false
    this.slide = false
    this.active = true
    this.recoved = false
    

    this.scene.add.existing(this);
    this.scene.physics.add.existing(this);
 
    // Configuración física usando constantes
    this.setCollideWorldBounds(true)
      .setScale(2.3)
      .setDepth(3)
      .setActive(true)
      .setSize(30)


   // .setSize(PHYSICS.PLAYER_WIDTH, PHYSICS.PLAYER_HEIGHT);
   // .setOffset(PHYSICS.PLAYER_OFFSET_X, PHYSICS.PLAYER_OFFSET_Y);
   // this.body.setAllowGravity(true);

    // Velocidad base usando constantes
    this.speed = PHYSICS.PLAYER_SPEED;
    this.jumpForce = PHYSICS.PLAYER_JUMP_FORCE;
    this.maxFallSpeed = PHYSICS.PLAYER_MAX_FALL_SPEED;

    // Sistema de armas
       // Input keys
  }
/*
  update(cursors) {
    if (!this.isAlive) return;

    // Reset de velocidad horizontal
    this.setVelocityX(0);


    // Movimiento horizontal
    if (cursors.left.isDown) this.setVelocityX(-this.speed).flipX = true;
    else if (cursors.right.isDown) this.setVelocityX(this.speed).flipX = false;
    // Salto
    else if (cursors.up.isDown && this.body.blocked.down && !this.invulnerableTimer) this.setVelocityY(this.jumpForce);
    // Limitar velocidad de caída
    else if (this.body.velocity.y > this.maxFallSpeed) this.setVelocityY(this.maxFallSpeed);
    // Cambiar arma (C / V)
    if (Phaser.Input.Keyboard.JustDown(this.keyWeaponNext)) this.cycleWeapon(1);
    if (Phaser.Input.Keyboard.JustDown(this.keyWeaponPrev)) this.cycleWeapon(-1);
    // Disparo (Z - mantener pulsado)
    if (this.keyFire.isDown) this.fireWeapon();
    // Bomba (X)
    if (Phaser.Input.Keyboard.JustDown(this.keyBomb)) this.useBomb();


    //ANIMS
   // Salto
    if (this.body.blocked.down) {
    if (this.isDamaged){

      this.play("damaged", true);
      this.scene.time.delayedCall(400, () => {

      });
    }
 
      else if (this.keyFire.isDown && cursors.up.isDown) this.play("OnFloorPunch",true); 
      else if (this.keyFire.isDown ) this.play("punch", true);  
      else if (cursors.left.isDown) this.play("walk", true).flipX = true;
      else if (cursors.right.isDown) this.play("walk", true).flipX = false;
//      else if (cursors.down.isDown) this.play("onFloor", true)
      else if (cursors.up.isDown && !this.invulnerableTimer) this.play("jump", true); 
      else this.play("idle", true);
    } else {
      if (this.keyFire.isDown ) this.play("jumpPunch", true);  
    }

    // Actualizar invulnerabilidad
    this.updateInvulnerability();


  }

  update() {
    //if (this.x === 700 ) this.bossRoom = true;

    //Phaser.Actions.RotateAroundDistance(this.attack.getChildren(), { x: this.brain.x, y: this.brain.y }, 0.05, 100);  //0.02 = velo

    const { left, right, down, up } = this.cursors;

    const onGround = this.body.blocked.down || this.body.touching.down;

    const touchleft = this.body.touching.left;

    const touchright = this.body.touching.right;

    this.setGravity(0, 2000);

   // this.counter.setText(this.lifeCount);

    //PAUSE
    // if (Phaser.Input.Keyboard.JustDown(keys.pause)) {
    //   if (this.scene.isPaused('Level1')) {
    //     this.scene.resume('Level1');
    //     console.log("despausado")
    //   } else {
    //     this.scene.pause('Level1');
    //     console.log("pausa")
    //   }
    // }

/*    if (x < this.mole.sprite.x) {
      this.slash.flipX = true
    } else this.slash.flipX = false


    //Movimiento
  
    if (this.died) {
      if (this.flipX) {
        this.setVelocityX(400) 
        this.setAngularVelocity(500)
      } else {
        this.setVelocityX(-400);
        this.setAngularVelocity(-500);
      }
      this.scene.time.delayedCall(1200, () => {
        this.setAngularVelocity(0).setAngle(0)
      });
    }

    else if (this.invencible) this.setVelocityX(0); //dura 500 ms.

    else if (this.slide) {
      this.flipX ? this.setVelocityX(-700) : this.setVelocityX(700);
      this.playerDamageCollide.active = false;

      if (this.active) return;
      this.active = true;

      this.time.delayedCall(400, () => {
        this.slide = false;
        this.active = false;
        this.playerDamageCollide.active = true;
      });
    }

    else if (touchright) {
      this.setGravity(300, 0);
      if (up.isDown) this.setVelocityY(-240)
      else if (down.isDown) this.setVelocityY(240)
      else if (Phaser.Input.Keyboard.JustDown(this.keys.x)) this.setVelocityX(-240)
      else this.setVelocityY(0);
    }
    else if (touchleft) {
      this.setGravity(-300, 0);
      if (up.isDown) this.setVelocityY(-240)
      else if (down.isDown) this.setVelocityY(240)
      else if (Phaser.Input.Keyboard.JustDown(this.keys.x)) this.setVelocityX(240)
      else this.setVelocityY(0);
    }

    else if (this.keys.z.isDown) {
      this.fireWeapon();
      this.setVelocityX(0);
      if (right.isDown && !onGround) this.setVelocityX(200)
      else if (left.isDown && !onGround) this.setVelocityX(-200)
    }
    else if (left.isDown) this.setVelocityX(-280).flipX = true;
    else if (right.isDown) this.setVelocityX(280)
    else this.setVelocityX(0);

    //Animaciones

    if (this.died) this.play("death", true)
    else if (this.invencible) this.play("damaged", true);
    else if (this.slide) this.play("ray-slide", true)
    else if (touchright) {
      this.flipX = true;
      if (up.isDown) this.play("ray-climb", true);
      else if (down.isDown) this.play("ray-climb", true);
      else this.play("ray-idle", true);
    }
    else if (touchleft) {
      this.flipX = false
      if (up.isDown) this.play("ray-climb", true)
      else if (down.isDown) this.play("ray-climb", true);
      else this.play("ray-idle", true)
    }
    //slide
    else if (down.isDown && onGround && this.keys.x.isDown) this.slide = true;
    else if (this.keys.x.isDown && onGround) this.setVelocityY(-850)
    else if (this.keys.z.isDown && !onGround) this.play("jumpPunch", true);
    else if (this.keys.z.isDown && down.isDown) this.play("onFloorPunch", true);
    else if (this.keys.z.isDown) this.play("punch", true);
    else if (!onGround) this.play("jump", true)
    else if (right.isDown) this.play("walk", true).flipX = false;
    else if (left.isDown) this.play("walk", true)
    else if (down.isDown) this.play("onFloor", true)
    else this.play("idle", true)
  }

  useBomb() {
    // Placeholder para bomba
  }
  
  hitPlayer(){
     if (this.recoved) return;
      this.invencible = true;
      this.playerDamageCollide.active = false;
      this.recoved = true;

      this.lifeCount -= 1;

      if (this.lifeCount === 0) {
        this.died = true;
        this.invencible = false;
        this.setVelocityY(-800)
        this.playerFloorCollide.active = false;

        this.time.delayedCall(1200, () => {
          this.lifeCount = 3;
          this.died = false;
          this.setVelocityY(-300)
          this.setPosition(100, 300)

          this.playerFloorCollide.active = true;

          this.time.delayedCall(500, () => {
            this.invencible = false;

            let tween = this.tweens.add({
              targets: this.fang,
              alpha: 0,
              ease: 'Linear',
              duration: 200,
              repeat: 14,
              yoyo: true
            });
            this.time.delayedCall(2000, () => {
              this.playerDamageCollide.active = true;
              this.recoved = false;
              tween.restart();
              tween.complete();
            });
          });
        });

      } else {
        this.time.delayedCall(500, () => {
          this.invencible = false;

          let tween = this.tweens.add({
            targets: this.fang,
            alpha: 0,
            ease: 'Linear',
            duration: 200,
            repeat: 14,
            yoyo: true
          });
          this.time.delayedCall(2000, () => {
            this.playerDamageCollide.active = true;
            this.recoved = false;
            tween.restart();
            tween.complete();
          });
        });
      }
    }   
}

*/