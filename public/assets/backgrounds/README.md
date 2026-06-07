# Backgrounds

Put background images here (e.g. `sky.png`, `level1.jpg`).

Load them in `src/scenes/PreloadScene.js`:

```js
this.load.image('sky', 'assets/backgrounds/sky.png');
```

Then use them in a scene:

```js
this.add.image(640, 360, 'sky');
```
