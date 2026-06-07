# WebGame

A game built with [Phaser 3](https://phaser.io/) and bundled with [Vite](https://vitejs.dev/).

## Getting started

```bash
# Install dependencies
npm install

# Start the dev server (with hot reload)
npm run dev

# Build for production (output in dist/)
npm run build

# Preview the production build
npm run preview
```

Then open the URL printed in the terminal (default: http://localhost:5173).

## Project structure

```
.
├── index.html              # HTML entry point
├── vite.config.js          # Vite configuration
├── src/
│   ├── main.js             # Game config & Phaser bootstrap
│   └── scenes/
│       ├── BootScene.js    # Runs first, minimal setup
│       ├── PreloadScene.js # Loads assets + loading bar
│       └── GameScene.js    # Main gameplay
└── public/
    └── assets/
        ├── backgrounds/    # Background images go here
        └── sprites/        # Sprites & spritesheets go here
```

## Adding assets

1. Drop image files into `public/assets/backgrounds/` or `public/assets/sprites/`.
2. Load them in `src/scenes/PreloadScene.js`:
   ```js
   this.load.image('sky', 'assets/backgrounds/sky.png');
   this.load.image('player', 'assets/sprites/player.png');
   ```
3. Use them in a scene (e.g. `GameScene.js`):
   ```js
   this.add.image(640, 360, 'sky');
   this.player = this.physics.add.sprite(640, 360, 'player');
   ```

Files in `public/` are served from the site root, so a file at
`public/assets/sprites/player.png` is referenced as `assets/sprites/player.png`.
