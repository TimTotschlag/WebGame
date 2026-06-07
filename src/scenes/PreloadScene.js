import Phaser from 'phaser';

/**
 * PreloadScene loads all game assets and shows a loading bar.
 *
 * Drop your files into the asset folders and load them here:
 *   - Background images: assets/backgrounds/
 *   - Sprites:           assets/sprites/
 *
 * Example loads (uncomment once you add the matching files):
 *   this.load.image('sky', 'assets/backgrounds/sky.png');
 *   this.load.spritesheet('player', 'assets/sprites/player.png', {
 *     frameWidth: 32,
 *     frameHeight: 48,
 *   });
 */
export default class PreloadScene extends Phaser.Scene {
  constructor() {
    super('PreloadScene');
  }

  preload() {
    this.createLoadingBar();

    // ---- Load your assets here ----
    // this.load.image('sky', 'assets/backgrounds/sky.png');
    // this.load.image('player', 'assets/sprites/player.png');
  }

  create() {
    this.scene.start('GameScene');
  }

  createLoadingBar() {
    const { width, height } = this.scale;

    const barWidth = 320;
    const barHeight = 28;
    const x = width / 2 - barWidth / 2;
    const y = height / 2 - barHeight / 2;

    const box = this.add.graphics();
    box.fillStyle(0x222222, 0.8);
    box.fillRect(x - 4, y - 4, barWidth + 8, barHeight + 8);

    const bar = this.add.graphics();

    const label = this.add
      .text(width / 2, y - 24, 'Loading...', {
        fontFamily: 'monospace',
        fontSize: '18px',
        color: '#ffffff',
      })
      .setOrigin(0.5);

    this.load.on('progress', (value) => {
      bar.clear();
      bar.fillStyle(0xffffff, 1);
      bar.fillRect(x, y, barWidth * value, barHeight);
    });

    this.load.on('complete', () => {
      bar.destroy();
      box.destroy();
      label.destroy();
    });
  }
}
