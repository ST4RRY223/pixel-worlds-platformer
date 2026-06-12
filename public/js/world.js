class World {
  constructor(canvasWidth, canvasHeight) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.pixelSize = 32;
    this.tileWidth = Math.ceil(canvasWidth / this.pixelSize) + 10;
    this.tileHeight = Math.ceil(canvasHeight / this.pixelSize) + 5;
    
    this.tiles = new Map();
    this.tileTypes = {
      'dirt': { color: '#8B4513', solid: true, breakable: true },
      'grass': { color: '#228B22', solid: true, breakable: true },
      'stone': { color: '#808080', solid: true, breakable: false },
      'wood': { color: '#A0522D', solid: true, breakable: true },
      'sand': { color: '#F4A460', solid: true, breakable: true },
      'spike': { color: '#FF0000', solid: false, breakable: false },
      'platform': { color: '#654321', solid: true, breakable: true },
    };
  }

  generateLevel() {
    for (let x = 0; x < this.tileWidth * 3; x++) {
      this.setTile(x, this.tileHeight - 2, 'grass');
      this.setTile(x, this.tileHeight - 1, 'dirt');
    }

    for (let x = 5; x < 15; x++) {
      this.setTile(x, this.tileHeight - 6, 'wood');
    }

    for (let x = 20; x < 30; x++) {
      this.setTile(x, this.tileHeight - 10, 'wood');
    }

    for (let x = 35; x < 45; x++) {
      this.setTile(x, this.tileHeight - 14, 'wood');
    }

    for (let x = 50; x < 55; x++) {
      for (let y = this.tileHeight - 5; y < this.tileHeight - 2; y++) {
        this.setTile(x, y, 'stone');
      }
    }
  }

  setTile(x, y, type) {
    if (!this.tileTypes[type]) return;
    const key = `${x},${y}`;
    this.tiles.set(key, { type, ...this.tileTypes[type] });
  }

  getTile(x, y) {
    const key = `${x},${y}`;
    return this.tiles.get(key) || null;
  }

  removeBlock(x, y) {
    const key = `${x},${y}`;
    this.tiles.delete(key);
  }

  placeBlock(x, y, type) {
    this.setTile(x, y, type);
  }

  draw(ctx, camera, pixelSize) {
    const startX = Math.floor(camera.x) - 1;
    const startY = Math.floor(camera.y) - 1;
    const endX = startX + Math.ceil(ctx.canvas.width / pixelSize) + 2;
    const endY = startY + Math.ceil(ctx.canvas.height / pixelSize) + 2;

    for (let x = startX; x <= endX; x++) {
      for (let y = startY; y <= endY; y++) {
        const tile = this.getTile(x, y);
        if (tile) {
          const screenX = (x - camera.x) * pixelSize;
          const screenY = (y - camera.y) * pixelSize;

          ctx.fillStyle = tile.color;
          ctx.fillRect(screenX, screenY, pixelSize, pixelSize);

          ctx.strokeStyle = '#000';
          ctx.lineWidth = 1;
          ctx.strokeRect(screenX, screenY, pixelSize, pixelSize);
        }
      }
    }
  }
}