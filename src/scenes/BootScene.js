import Phaser from 'phaser';

/**
 * BootScene runs first. Use it for any lightweight setup that must happen
 * before the main asset load (e.g. loading a tiny logo for the loading bar).
 */
export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  create() {
    this.scene.start('PreloadScene');
  }
}
