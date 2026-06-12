# Pixel Worlds Platformer

A 2D side-scrolling platformer with tile-based building inspired by Pixel Worlds.

## 🎮 Features

### Core Gameplay
- **Mining & Building**: Break reachable tiles and place them to create walkable paths
- **Physics**: Realistic gravity, jumping mechanics, and collision detection
- **Pixel-Art Aesthetics**: Classic retro pixel art style
- **Level Progression**: Navigate through levels and reach the exit

### Item Shop System
- **10 Crate Tiers** with 350+ unique items
- **Emerald Currency System**
- **Daily Rewards**: 250 Emeralds per day
- **Starting Amount**: 500 Emeralds

### Audio
- Custom jump sound effects
- Block breaking sounds
- Block placement sounds

## 🎮 Controls

- **A / Left Arrow**: Move left
- **D / Right Arrow**: Move right
- **Space**: Jump
- **Left Click**: Mine block
- **Right Click**: Place block
- **Shop Button**: Open item shop
- **Inventory Button**: View inventory
- **Daily Reward Button**: Claim 250 emeralds

## 🚀 How to Play

1. Open `public/index.html` in your web browser
2. Use A/D or arrow keys to move
3. Press Space to jump
4. Left-click to mine blocks
5. Right-click to place blocks from your inventory
6. Reach the stone platform at the end to complete the level!

## 📁 Project Structure

```
public/
├── index.html       # Main game file
├── styles.css       # Game styling
└── js/
    ├── game.js      # Game loop and initialization
    ├── player.js    # Player class and mechanics
    ├── world.js     # World and tile management
    ├── shop.js      # Shop manager and crate data
    ├── inventory.js # Inventory system
    ├── ui.js        # UI and HUD management
    └── audio.js     # Audio effects
```

## 🌐 Deploy to Netlify

1. Push to GitHub
2. Go to Netlify.com
3. Click "New site from Git"
4. Select your repository
5. Deploy!

## 📝 License

MIT