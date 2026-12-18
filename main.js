//import { AUTO, Game } from 'phaser';
import { BootScene } from "./scenes/BootScene.js";
import { MenuScene } from "./scenes/MenuScene.js";
import { LevelScene } from "./scenes/LevelScene.js";

export const GAME_WIDTH = 320;
export const GAME_HEIGHT = 240;


const config = {
  type: Phaser.AUTO, // automáticamente detectar soporte de WebGL
  scale: {
    zoom: 1,
    width: GAME_WIDTH,  //ancho
    height: GAME_HEIGHT,  //alto  
    //mode: Phaser.Scale.FIT,
    //mode: Phaser.Scale.NONE,
    //autoResize: true,
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.DOM.CENTER_BOTH,
    min: {
      width: GAME_WIDTH,
      height: GAME_HEIGHT
    },
    max: {
      width: GAME_WIDTH * 4,
      height: GAME_HEIGHT * 4
    }

  },
  backgroundColor: '#000000',
  scene: [
    BootScene,
    MenuScene,
    LevelScene
  ],
  pixelArt: true,
  physics: {
    default: "arcade",
    arcade: {
      // debug: true,
      //fps: 60,
      gravity: 0
    }
  }
};
const game = new Phaser.Game(config);

/*
const StartGame = (parent) => {

    return new Game({ ...config, parent });

}

export default StartGame;*/
