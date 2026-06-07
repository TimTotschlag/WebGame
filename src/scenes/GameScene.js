import Phaser from 'phaser';

/**
 * GameScene is where your gameplay lives.
 *
 * Once you've added assets in PreloadScene, use them here, e.g.:
 *   this.add.image(640, 360, 'sky');
 *   this.player = this.physics.add.sprite(640, 360, 'player');
 */
export default class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  create() {
    const { width, height } = this.scale;

    // Placeholder content so you can see the game is running.
    this.add
      .text(width / 2, height / 2, 'WebGame is running!', {
        fontFamily: 'monospace',
        fontSize: '32px',
        color: '#ffffff',
      })
      .setOrigin(0.5);

    this.add
      .text(
        width / 2,
        height / 2 + 48,
        'Add backgrounds to assets/backgrounds/\nand sprites to assets/sprites/',
        {
          fontFamily: 'monospace',
          fontSize: '16px',
          color: '#9aa0a6',
          align: 'center',
        }
      )
      .setOrigin(0.5);

    this.cursors = this.input.keyboard.createCursorKeys();
  }

  update() {
    // Game loop — runs every frame. Add movement and logic here.
  }
}
