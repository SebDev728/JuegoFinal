//import Phaser from 'phaser';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
  }

  create() {
    const width = this.sys.game.config.width;
    const height = this.sys.game.config.height;

    // Fondo negro
    this.add.rectangle(width / 4, height / 4, width, height, 0x000000);




    // Título del juego
    const title2 = this.add.text(width / 2, height / 4, '"Aliens En La Selva"', {
      font: 'bold 34px monospace',
      color: '#ffffff'
    }).setOrigin(0.5).setScale(0.5)

    // Título del juego
    const title = this.add.text(width / 2, height / 4 - 20, 'Mi Juego de disparos', {
      font: 'bold 34px monospace',
      color: '#ffffff'
    }).setOrigin(0.5).setScale(0.5)

    // Título del juego
    const title3 = this.add.text(width / 2, height / 4 + 40, 'Programador: Sebastian Fuentes', {
      font: 'bold 34px monospace',
      color: '#ffffff'
    }).setOrigin(0.5).setScale(0.5)


    // Título del juego
    const title34 = this.add.text(width / 2, height / 4 + 60, 'Ideas: Andre Yampis', {
      font: 'bold 34px monospace',
      color: '#ffffff'
    }).setOrigin(0.5).setScale(0.5)



    const descText = this.add.text(width / 2, height / 2 + 50, 'JUGAR', {
      font: '20px monospace',
      color: '#555555'
    }).setOrigin(0.5).setScale(2)

    // Botones estilo J2ME / móvil
    const buttonStyle = {
      font: '14px monospace',
      backgroundColor: '#1a1a1a',
      color: '#ffffff',
      padding: '8px 16px',
      border: '1px solid #333333',
      cursor: 'pointer'
    };

    // Botón Empezar
    const startBtn = this.add.text(width / 2, height / 2 + 60, 'EMPEZAR', buttonStyle).setOrigin(0.5);
    descText.setInteractive({ useHandCursor: true });
    descText.on('pointerup', () => {
      this.scene.start('Level1');
    });
    descText.on('pointerover', () => {
      descText.setStyle({ backgroundColor: '#333333' });
    });
    descText.on('pointerout', () => {
      descText.setStyle({ backgroundColor: '#1a1a1a' });
    });

    // Botón Opciones
    const optionsBtn = this.add.text(width / 2, height / 2 + 90, 'OPCIONES', buttonStyle).setOrigin(0.5);
    optionsBtn.setInteractive({ useHandCursor: true });
    optionsBtn.on('pointerup', () => {
      this.scene.start('PauseScene');
    });
    optionsBtn.on('pointerover', () => {
      optionsBtn.setStyle({ backgroundColor: '#333333' });
    });
    optionsBtn.on('pointerout', () => {
      optionsBtn.setStyle({ backgroundColor: '#1a1a1a' });
    });

    // Botón Acerca de
    const aboutBtn = this.add.text(width / 2, height / 2 + 120, 'ACERCA DE', buttonStyle).setOrigin(0.5);
    aboutBtn.setInteractive({ useHandCursor: true });
    aboutBtn.on('pointerup', () => {
      this.scene.start('GameOverScene'); // Reutilizar escena temporal o mostrar diálogo
    });
    aboutBtn.on('pointerover', () => {
      aboutBtn.setStyle({ backgroundColor: '#333333' });
    });
    aboutBtn.on('pointerout', () => {
      aboutBtn.setStyle({ backgroundColor: '#1a1a1a' });
    });
  }
}
