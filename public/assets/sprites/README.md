# Sprites

Put sprite images and spritesheets here (e.g. `player.png`, `enemy.png`).

Load a single image in `src/scenes/PreloadScene.js`:

```js
this.load.image('player', 'assets/sprites/player.png');
```

Or load a spritesheet for animations:

```js
this.load.spritesheet('player', 'assets/sprites/player.png', {
  frameWidth: 32,
  frameHeight: 48,
});
```

Then use it in a scene:

```js
this.player = this.physics.add.sprite(640, 360, 'player');
```
