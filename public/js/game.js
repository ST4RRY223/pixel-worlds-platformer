class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.pixelSize = 32;
    
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;

    this.player = null;
    this.world = null;
    this.camera = { x: 0, y: 0 };
    this.gameRunning = true;
    this.backgroundColor = '#87ceeb';
    this.audioManager = new AudioManager();

    this.initializeGame();
    this.gameLoop();
    window.addEventListener('resize', () => this.onWindowResize());
  }

  initializeGame() {
    this.player = new Player(10, 15);
    this.world = new World(this.canvas.width, this.canvas.height);
    this.world.generateLevel();
  }

  gameLoop() {
    this.ctx.fillStyle = this.backgroundColor;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    if (this.player && this.world) {
      this.player.update(this.world);
      this.updateCamera();
      this.world.draw(this.ctx, this.camera, this.pixelSize);
      this.player.draw(this.ctx, this.camera, this.pixelSize);
      this.drawDebugInfo();
    }

    requestAnimationFrame(() => this.gameLoop());
  }

  updateCamera() {
    const targetX = this.player.x - this.canvas.width / 2 / this.pixelSize;
    const targetY = Math.max(0, this.player.y - this.canvas.height / 2 / this.pixelSize);
    
    this.camera.x = targetX;
    this.camera.y = targetY;
  }

  drawDebugInfo() {
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    this.ctx.font = '12px Arial';
    this.ctx.fillText(`X: ${this.player.x.toFixed(1)} Y: ${this.player.y.toFixed(1)}`, 10, 20);
    this.ctx.fillText(`On Ground: ${this.player.isOnGround}`, 10, 35);
    this.ctx.fillText(`Press A/D to move, SPACE to jump`, 10, 50);
    this.ctx.fillText(`Left Click: Mine, Right Click: Place`, 10, 65);
  }

  onWindowResize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gameCanvas');
  const game = new Game(canvas);
  window.gameInstance = game;
});