class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.velocityX = 0;
    this.velocityY = 0;
    this.gravity = 0.6;
    this.jumpPower = 15;
    this.moveSpeed = 5;
    this.maxFallSpeed = 20;
    this.isJumping = false;
    this.isOnGround = false;
    this.direction = 1;
    this.width = 1;
    this.height = 2;
    this.keys = {};
    this.setupInputListeners();
    this.inventory = new Inventory();
    this.selectedBlockType = 'wood';
  }

  setupInputListeners() {
    document.addEventListener('keydown', (e) => {
      this.keys[e.key.toLowerCase()] = true;
      if (e.key === ' ') {
        e.preventDefault();
        this.jump();
      }
    });
    document.addEventListener('keyup', (e) => {
      this.keys[e.key.toLowerCase()] = false;
    });
    document.addEventListener('mousedown', (e) => this.onMouseDown(e));
    document.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  update(world) {
    this.velocityX = 0;
    if (this.keys['a'] || this.keys['arrowleft']) {
      this.velocityX = -this.moveSpeed;
      this.direction = -1;
    }
    if (this.keys['d'] || this.keys['arrowright']) {
      this.velocityX = this.moveSpeed;
      this.direction = 1;
    }

    this.velocityY += this.gravity;
    this.velocityY = Math.min(this.velocityY, this.maxFallSpeed);

    this.x += this.velocityX;
    this.y += this.velocityY;

    this.isOnGround = false;
    for (let i = 0; i < this.width; i++) {
      const tileBelow = world.getTile(Math.floor(this.x + i), Math.floor(this.y + this.height));
      if (tileBelow && tileBelow.solid) {
        this.y = Math.floor(this.y + this.height) - this.height;
        this.velocityY = 0;
        this.isJumping = false;
        this.isOnGround = true;
        break;
      }
    }

    if (this.x < 0) this.x = 0;
  }

  jump() {
    if (this.isOnGround && !this.isJumping) {
      this.velocityY = -this.jumpPower;
      this.isJumping = true;
      this.isOnGround = false;
      window.gameInstance.audioManager.playJump();
    }
  }

  onMouseDown(e) {
    const rect = window.gameInstance.canvas.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left) / 32;
    const mouseY = (e.clientY - rect.top) / 32;

    const world = window.gameInstance?.world;
    if (!world) return;

    const camera = window.gameInstance?.camera;
    const worldX = mouseX + camera.x;
    const worldY = mouseY + camera.y;

    if (e.button === 0) {
      this.mineBlock(worldX, worldY, world);
    } else if (e.button === 2) {
      this.placeBlock(worldX, worldY, world);
    }
  }

  mineBlock(x, y, world) {
    const tile = world.getTile(Math.floor(x), Math.floor(y));
    if (tile && tile.breakable && this.isWithinReach(x, y)) {
      world.removeBlock(Math.floor(x), Math.floor(y));
      this.inventory.addItem(tile.type, 1);
      window.gameInstance.audioManager.playBlockBreak();
    }
  }

  placeBlock(x, y, world) {
    const tileX = Math.floor(x);
    const tileY = Math.floor(y);
    const existingTile = world.getTile(tileX, tileY);

    if (!existingTile && this.isWithinReach(x, y) && this.inventory.has(this.selectedBlockType)) {
      world.placeBlock(tileX, tileY, this.selectedBlockType);
      this.inventory.removeItem(this.selectedBlockType, 1);
      window.gameInstance.audioManager.playBlockPlace();
    }
  }

  isWithinReach(x, y) {
    const distance = Math.sqrt(Math.pow(this.x - x, 2) + Math.pow(this.y - y, 2));
    return distance <= 3;
  }

  draw(ctx, camera, pixelSize) {
    const screenX = (this.x - camera.x) * pixelSize;
    const screenY = (this.y - camera.y) * pixelSize;

    ctx.fillStyle = '#FFD700';
    ctx.fillRect(screenX, screenY, this.width * pixelSize, this.height * pixelSize);

    ctx.fillStyle = '#000';
    const eyeOffset = this.direction > 0 ? pixelSize * 0.6 : pixelSize * 0.2;
    ctx.fillRect(screenX + eyeOffset, screenY + pixelSize * 0.3, pixelSize * 0.15, pixelSize * 0.15);
    ctx.fillRect(screenX + eyeOffset + pixelSize * 0.5, screenY + pixelSize * 0.3, pixelSize * 0.15, pixelSize * 0.15);

    ctx.strokeStyle = '#DAA520';
    ctx.lineWidth = 2;
    ctx.strokeRect(screenX, screenY, this.width * pixelSize, this.height * pixelSize);
  }
}