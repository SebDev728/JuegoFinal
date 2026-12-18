export class BootScene extends Phaser.Scene {
  constructor() {
    super("boot")
  }

  preload() {
    // Pantalla de carga simple
    const width = this.sys.game.config.width;
    const height = this.sys.game.config.height;

    const progressBox = this.add.graphics();
    const progressBar = this.add.graphics();

    const loadingText = this.add.text(width / 2, height / 2 - 20, 'Cargando...', {
      font: '12px monospace',
      color: '#ffffff'
    }).setOrigin(0.5);

    const percentText = this.add.text(width / 2, height / 2 + 10, '0%', {
      font: '12px monospace',
      color: '#ffffff'
    }).setOrigin(0.5);

    const progressText = this.add.text(width / 2, height / 2 + 30, '', {
      font: '10px monospace',
      color: '#888888'
    }).setOrigin(0.5);

    const { load: l } = this;

    l.on('progress', (value) => {
      percentText.setText(parseInt(value * 100, 10) + '%');
      progressBar.clear();
      progressBar.fillStyle(0xffffff, 1);
      progressBar.fillRect(width / 4, height / 2 + 50, width / 2 * value, 6);
    });

    l.on('fileprogress', (file) => {
      progressText.setText(file.key);
    });

    l.on('complete', () => {
      progressBox.destroy();
      progressBar.destroy();
      loadingText.destroy();
      percentText.destroy();
      progressText.destroy();
      this.scene.start('MenuScene');
    });


    l.setPath('./ContraCrossoverAssets');

    //sprites
    l.spritesheet("fang", "/sprites/characters/fang-ray.png", { frameWidth: 56, frameHeight: 51 });
    l.spritesheet("lance", "/sprites/characters/lance-ss.png", { frameWidth: 56, frameHeight: 67 });
    l.spritesheet("ray", "/sprites/characters/ray-ss.png", { frameWidth: 55, frameHeight: 59 });

    //bullets
    l.spritesheet("bullet", "/sprites/effects/bullets-ss.png", { frameWidth: 18, frameHeight: 16 });

    l.spritesheet("fire", "/sprites/fire_smoke.png", { frameWidth: 32, frameHeight: 32 });

    l.spritesheet("spider", "/sprites/enemies/spider.png", { frameWidth: 51, frameHeight: 56 });

    //bosses (not yet)
    l.spritesheet("slash", "/sprites/effects/slash.png", { frameWidth: 50, frameHeight: 65 });

    //backgrounds
    // l.image("road", "/backgrounds/Contra_HC_road_only.png");

    //this.load.image("plains", "https://www.shutterstock.com/image-photo/new-york-city-panorama-sunrise-260nw-606199205.jpg")
    // l.image("plains", "https://thumbs.dreamstime.com/b/black-white-panoramic-picture-chicago-city-skyline-nig-reflection-lake-michigan-night-81935936.jpg")

    //scenary 
    // l.image("building", "/scenery/bulding.png");

    l.spritesheet("mole", "/sprites/enemies/mole-guardian.png", { frameWidth: 64, frameHeight: 114 })

    l.spritesheet("brain", "/sprites/bosses/brain.png", { frameWidth: 64, frameHeight: 56 })
    l.spritesheet("brain-attacks", "/sprites/bosses/brain-attacks.png", { frameWidth: 32, frameHeight: 32 })

    l.spritesheet("jumbo-body", "/sprites/bosses/maximum-jumbo-ss.png", { frameWidth: 258, frameHeight: 431 })
    l.spritesheet("jumbo-arm", "/sprites/bosses/maximum-jumbo-arm.png", { frameWidth: 67, frameHeight: 139 })

    //Attacks
    l.spritesheet("brain-attacks", "/sprites/bosses/brain-attacks.png", { frameWidth: 32, frameHeight: 32 });

    l.image("tileset_level1", '/tilesets/level1.png')

    l.tilemapTiledJSON('level1', '/levels/level1.json')

    l.json('level1_layers', '/levels/level1_layers.json')

    l.atlas('level1_decor', '/tilesets/level1_decor.png', '/tilesets/level1_decor.json')
    l.image('level1_bg_m4', '/backgrounds/level1_bg_m4.png')
    l.image('level1_bg_m3', '/backgrounds/level1_bg_m3.png')
    // l.image('level1_bg_m2', '/backgrounds/level1_bg_m2.png')
    l.image('level1_bg_m2', '/backgrounds/amazonas_bg.jpg')


    l.audio("spread", "/audio/spread.mp3", { instances: 1 })
    l.audio("crush", "/audio/crush.mp3", { instances: 1 })
    l.audio("bullet", "/audio/bullet.mp3")
    l.audio("defeated", "/audio/defeated.mp3")
    l.audio("explosion1", "/audio/explosion1.mp3", { instances: 1 })
    l.audio("explosion2", "/audio/explosion2.mp3", { instances: 1 })
    l.audio("damage", "/audio/damage.mp3")
    l.audio("music", "/audio/music.mp3")
    l.audio("victory", "/audio/victory.mp3")
  }

  create() {
    const { anims: a } = this;

    a.create({
      key: "idle",
      frames: [
        { key: "ray", frame: 3 }
      ],
    });

    a.create({
      key: "walk",
      frames: a.generateFrameNumbers("ray", {
        start: 5, end: 10
      }),
      frameRate: 7,
      repeat: -1
    });

    a.create({
      key: "jump",
      frames: a.generateFrameNumbers("ray", {
        start: 18, end: 21
      }),
      frameRate: 17,
      repeat: -1
    });

    a.create({
      key: "walk-shot-up",
      frames: a.generateFrameNumbers("ray", { start: 12, end: 17 }),
      frameRate: 7,
      repeat: -1
    });

    a.create({
      key: "walk-shot-down",
      frames: a.generateFrameNumbers("ray", { start: 23, end: 28 }),
      frameRate: 7,
      repeat: -1
    });

    a.create({
      key: "shot-up",
      frames: [
        { key: "ray", frame: 4 }
      ],
    });


    a.create({
      key: "climb",
      frames: a.generateFrameNumbers("ray", { start: 43, end: 45 }),
      frameRate: 7,
      repeat: -1
    });


    a.create({
      key: "climb-shot-left",
      frames: [
        { key: "ray", frame: 46 }
      ],
    });
    a.create({
      key: "climb-shot-left-up",
      frames: [
        { key: "ray", frame: 47 }
      ],
    });
    a.create({
      key: "climb-shot-left-down",
      frames: [
        { key: "ray", frame: 48 }
      ],
    });
    a.create({
      key: "climb-shot-up",
      frames: [
        { key: "ray", frame: 49 }
      ],
    });
    a.create({
      key: "climb-shot-right",
      frames: [
        { key: "ray", frame: 50 }
      ],
    });
    a.create({
      key: "climb-shot-right-up",
      frames: [
        { key: "ray", frame: 51 }
      ],
    });
    a.create({
      key: "climb-shot-right-down",
      frames: [
        { key: "ray", frame: 52 }
      ],
    });
    a.create({
      key: "climb-shot-down",
      frames: [
        { key: "ray", frame: 53 }
      ],
    });


    a.create({
      key: "grab",
      frames: a.generateFrameNumbers("ray", { start: 30, end: 33 }),
      frameRate: 7,
      repeat: -1
    });

    a.create({
      key: "grab-idle",
      frames: [
        { key: "ray", frame: 34 }
      ],
    });

    a.create({
      key: "slide",
      frames: [
        { key: "ray", frame: 55, duration: 400 },
      ],
    });

    a.create({
      key: "onFloor",
      frames: [
        { key: "ray", frame: 54 }
      ],
    });


    a.create({
      key: "defeated",
      frames: a.generateFrameNumbers("ray", { start: 39, end: 42 }),
      frameRate: 7,
      repeat: -1
    });

    a.create({
      key: "death",
      frames: [
        { key: "ray", frame: 58 }
      ],
    });

    // a.create({
    //   key: "idle",
    //   frames: a.generateFrameNumbers("lance", { frames: [0] }),
    //   frameRate: 11,
    //   repeat: -1,
    //   yoyo: true
    // });
    // a.create({
    //   key: "walk",
    //   frames: a.generateFrameNumbers("lance", { start: 12, end: 15 }),
    //   frameRate: 7,
    //   repeat: -1
    // });

    // a.create({
    //   key: "walk-shot",
    //   frames: a.generateFrameNumbers("lance", { start: 17, end: 20 }),
    //   frameRate: 7,
    //   repeat: -1
    // });
    // a.create({
    //   key: "shot",
    //   frames: a.generateFrameNumbers("lance", { start: 1, end: 2 }),
    //   frameRate: 7,
    //   repeat: -1
    // });
    // a.create({
    //   key: "jump",
    //   frames: a.generateFrameNumbers("lance", { start: 6, end: 9 }),
    //   frameRate: 7,
    //   repeat: -1
    // });

    // a.create({
    //   key: "onFloor",
    //   frames: [
    //     { key: "lance", frame: 4 }
    //   ],
    // });

    // a.create({
    //   key: "defeated",
    //   frames: a.generateFrameNumbers("lance", { start: 30, end: 33 }),
    //   frameRate: 7,
    //   repeat: -1
    // });
    // a.create({
    //   key: "death",
    //   frames: [
    //     { key: "lance", frame: 34 }
    //   ],
    // });

    // a.create({
    //   key: "idle",
    //   frames: a.generateFrameNumbers("fang", { frames: [0, 1, 2] }),
    //   frameRate: 11,
    //   repeat: -1,
    //   yoyo: true
    // });
    // a.create({
    //   key: "walk",
    //   frames: a.generateFrameNumbers("fang", { start: 7, end: 12 }),
    //   frameRate: 7,
    //   repeat: -1
    // });
    // a.create({
    //   key: "punch",
    //   frames: [
    //     { key: "fang", frame: 14, duration: 120 },
    //     { key: "fang", frame: 15, duration: 225 }
    //   ],
    //   repeat: -1
    // });
    // a.create({
    //   key: "jump",
    //   frames: a.generateFrameNumbers("fang", { frames: [21] }),

    //   //repeat: -1
    // });
    // a.create({
    //   key: "jumpPunch",
    //   frames: [
    //     { key: "fang", frame: 19, duration: 100 },
    //     { key: "fang", frame: 20, duration: 225 }
    //   ],
    // });
    // a.create({
    //   key: "onFloor",
    //   frames: [
    //     { key: "fang", frame: 16 }
    //   ],
    // });
    // a.create({
    //   key: "onFloorPunch",
    //   frames: [
    //     { key: "fang", frame: 17, duration: 100 },
    //     { key: "fang", frame: 18, duration: 225 }
    //   ],
    //   repeat: -1
    // });
    a.create({
      key: "fire_smoke",
      frames: a.generateFrameNumbers("fire", { frames: [0, 1, 2, 4, 5, 6, 7] }),  //3, 4, 7, 8
      frameRate: 17,
      repeat: 0,
      //hideoncomplete: true
    });
    // a.create({
    //   key: "damaged",
    //   frames: [
    //     { key: "fang", frame: 23, duration: 100 },
    //     { key: "fang", frame: 24, duration: 400 }
    //   ],
    // });
    // a.create({
    //   key: "fang-defeated",
    //   frames: a.generateFrameNumbers("fang", { frames: [] }),  //3, 4, 7, 8
    //   repeat: -1
    // })
    // a.create({
    //   key: "ray-climb",
    //   frames: a.generateFrameNumbers("fang", { frames: [3, 4, 5, 4] }),
    //   frameRate: 7,
    //   repeat: -1
    // });
    // a.create({
    //   key: "ray-slide",
    //   frames: [
    //     { key: "fang", frame: 25, duration: 400 },
    //   ],
    // });
    // a.create({
    //   key: "ray-idle",
    //   frames: a.generateFrameNumbers("fang", { frames: [6] }),
    // });
    a.create({
      key: "explode",
      frames: a.generateFrameNumbers("fire", { frames: [0, 1, 2, 3, 4, 5, 6, 7, 8] }),  //3, 4, 7, 8
      frameRate: 20,
      repeat: 8,
      //repeatDelay: 100
    });
    // a.create({
    //   key: "death",
    //   frames: [
    //     { key: "fang", frame: 22, duration: 400 },
    //   ],
    // });
    a.create({
      key: "mole-slash",
      frames: a.generateFrameNumbers("slash", { frameStart: 1, frameEnd: 3 }),
      frameRate: 15,
      repeat: 0,
      hideOnComplete: true
    });

    a.create({
      key: "mole-walk",
      frames: a.generateFrameNumbers("mole", { frames: [0, 1] }),
      frameRate: 6,
      repeat: -1
    });

    a.create({
      key: "spider-walk",
      frames: a.generateFrameNumbers("spider", { frames: [0, 1, 2, 1] }),
      frameRate: 8,
      repeat: -1
    });

    a.create({
      key: "brain-awaken",
      frames: a.generateFrameNumbers("brain", { frames: [0, 1] }),
      frameRate: 7,
      repeat: -1,

      //  yoyo: true,
    });


  }
}
