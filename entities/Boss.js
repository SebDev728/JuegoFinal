export class Boss extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, sprite) {
    super(scene, x, y, sprite)
    this.scene = scene;

    // this.setScale()
    this.scene.add.existing(this);
    this.scene.physics.add.existing(this);

    this.isHurt = false;
    this.isDead = false;

    this.isActive = false;
    this.health = 200;
    this.setDepth(100)

    this.noMore = false

  }
  /*    this.slash = this.make.sprite(200, 200, "slash")
        .play("mole-slash", true)
        .setDepth(3)
        .setOrigin(0, 0)
        .setScale(2)
        .setVisible(false)
  */

  takeDamage(amount) {
    this.health -= amount;
    // this.setTint(0xffff00);
    console.log("arghh");
    if (this.health <= 0) {
      this.isDead = true;
      this.scene.time.delayedCall(3000, () => {
        this.destroy();
      })
      //   this.scene.time.delayedCall(3000, () => {
      //     if (!this.active) return;
      //     this.isHurt = false;
      //     this.clearTint();
      //     this.disableBody(true, true);
      //   });
      // } else {
      //   // Flash corto de daño (45-80 ms permite que varias balas de Spread Gun sumen daño)
      //   this.scene.time.delayedCall(50, () => {
      //     if (!this.active || this.isDead) return;
      //     this.isHurt = false;
      //     this.clearTint();
      //   });
    }
  }


  EnemyBurns(x, y, width, height) {
    let burns = this.scene.sound.add("explosion2");
    burns.play();

    for (let i = 0; i < 30; i++) {
      let fire = this.scene.make.sprite({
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



export class boss2 {
  constructor(scene, x, y) {
    this.scene = scene;
    this.x = x;
    this.y = y;
  }

  create() {
    this.sprite = this.scene.physics.add.sprite()
    //.setGravity(100, 0)
    //.setImmovable(true)
    //.setTintFill(0xffffff)
    //.body.setAllowGravity(false);

  }
}




//const spider 

/*
this.attack = this.physics.add.group({  
        })

        this.attack.createMultiple({
            quantity: 1,
            key: 'brain-attacks',
            frame: [ 0, 1, 2, 3, 4, 5, 6, 7 ],
            setScale: {
                x: 2,
                y: 2
            }
        });
        Phaser.Actions.PlaceOnCircle(this.attack.getChildren(), { x:300, y: 100, radius: 300 });
        */



