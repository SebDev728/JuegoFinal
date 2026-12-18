

export default class Background {
  constructor(scene) {
    this.scene = scene;
    this.platforms;
  }

  create() {
    const map = this.scene.make.tilemap({ key: 'level1' });
    const tileset = map.addTilesetImage('level1', 'tileset_level1');
    this.worldWidth = map.worldWidth;
    this.worldHeight = map.worldHeight;
    const worldWidth = map.widthInPixels;
    const worldHeight = map.heightInPixels;

    this.scene.cameras.main.setBackgroundColor(map.backgroundColor || 0x17111a);
    this.scene.physics.world.setBounds(3000, 0, 1800, worldHeight);
    this.scene.cameras.main.setBounds(3000, 0, 1800, worldHeight);

    console.log(worldHeight);

    // this.scene.physics.world.setBounds(4388, 0, 300, 240);
    // this.scene.cameras.main.setBounds(4388, 0, 300, 240);


    // this.scene.add.image(0, 0, "level1_bg_m2")
    //   .setOrigin(0, 0)
    //   .setScale(0.5)
    //   .setDepth(0)
    //   .setScrollFactor(0)

    this.platforms = this.scene.physics.add.staticGroup();
    // Capa visual de tiles y rectángulos de colisión sin costuras
    this.groundLayer = map.createLayer('ground', tileset, 0, 0).setDepth(0);

    this.createParallaxAndDecor();

    const collisionLayer = map.getObjectLayer('collisions');
    if (collisionLayer) {
      for (const obj of collisionLayer.objects) {
        const zone = this.scene.add.zone(
          obj.x + obj.width / 2,
          obj.y + obj.height / 2,
          obj.width,
          obj.height
        );
        this.scene.physics.add.existing(zone, true);
        this.platforms.add(zone);
      }
    }
  }

  createParallaxAndDecor() {
    this.parallaxSprites = [];
    const layersData = this.scene.cache.json.get('level1_layers');
    if (!layersData) return;

    const atlasKey = layersData.decorAtlasKey;

    // 1. Capas parallax (m4, m3, m2) confinadas a sus rectángulos de cielo abierto
    for (const layer of layersData.parallax || []) {
      for (const rect of layer.rects) {
        const ts = this.scene.add
          .tileSprite(rect.x, rect.y, rect.w, rect.h, layer.key)
          .setOrigin(0, 0)
          .setDepth(layer.depth);
        this.parallaxSprites.push({
          sprite: ts,
          baseX: rect.x,
          baseY: rect.y,
          scrollX: layer.scrollX,
          scrollY: layer.scrollY
        });
      }
    }

    // 2. Decorados repetidos de primer plano (g_id >= 2)
    for (const fg of layersData.tiledForeground || []) {
      for (const rect of fg.rects) {
        this.scene.add
          .tileSprite(rect.x, rect.y, rect.w, rect.h, atlasKey, fg.frame)
          .setOrigin(0, 0)
          .setDepth(fg.depth);
      }
    }

    // 3. Instancias de sprites decorativos j.class (m1, m5, m6)
    for (const item of layersData.decor || []) {
      const spr = this.scene.add
        .image(item.x, item.y, atlasKey, item.frame)
        .setOrigin(0, 0)
        .setDepth(item.depth);
      if (item.flipX) spr.setFlipX(true);
      if (item.flipY) spr.setFlipY(true);
    }
  }

  updateParallax() {
    if (!this.parallaxSprites || this.parallaxSprites.length === 0) return;
    const cam = this.scene.cameras.main;
    for (const entry of this.parallaxSprites) {
      entry.sprite.tilePositionX = entry.baseX + cam.scrollX * (entry.scrollX - 1);
      entry.sprite.tilePositionY = entry.baseY + cam.scrollY * (entry.scrollY - 1);
    }
  }
}
