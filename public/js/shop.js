class ShopManager {
  constructor() {
    this.crateData = {
      common: {
        name: '🟢 Common Crate',
        cost: 250,
        items: [
          { name: 'Blue Shirt', quantity: 1 },
          { name: 'Blue Pants', quantity: 1 },
          { name: 'Blue Hat', quantity: 1 },
          { name: 'Pink Shirt', quantity: 1 },
          { name: 'Pink Pants', quantity: 1 },
          { name: 'Pink Hat', quantity: 1 },
          { name: 'Pickaxe', quantity: 1 },
          { name: 'Black Shirt', quantity: 1 },
          { name: 'Glasses', quantity: 1 },
          { name: 'Long Blonde Hair', quantity: 1 },
          { name: 'Long Brown Hair', quantity: 1 },
          { name: 'Short Blonde Hair', quantity: 1 },
          { name: 'Short Brown Hair', quantity: 1 },
          { name: 'Buzz Cut', quantity: 1 },
          { name: 'Wooden Sword', quantity: 1 },
          { name: 'Black Pants', quantity: 1 },
          { name: 'White Pants', quantity: 1 },
          { name: 'White Shirt', quantity: 1 },
          { name: 'Pink Dress', quantity: 1 },
          { name: 'Black Shoes', quantity: 1 },
          { name: 'White Shoes', quantity: 1 },
          { name: 'Red Shoes', quantity: 1 },
          { name: 'Blue Shoes', quantity: 1 },
          { name: 'Pink Shoes', quantity: 1 },
          { name: 'Long Ginger Hair', quantity: 1 },
          { name: 'Short Ginger Hair', quantity: 1 },
          { name: 'Wood Block', quantity: 25 },
        ]
      },
      uncommon: {
        name: '🔵 Uncommon Crate',
        cost: 750,
        items: [
          { name: 'Door Block', quantity: 25 },
          { name: 'Purple Pants', quantity: 1 },
          { name: 'Red Skull Shirt', quantity: 1 },
          { name: 'Black Block', quantity: 25 },
          { name: 'White Block', quantity: 25 },
          { name: 'Brown Dreads', quantity: 1 },
          { name: 'Wooden Chair Block', quantity: 25 },
          { name: 'Metal Chair Block', quantity: 25 },
          { name: 'Sign Block', quantity: 25 },
          { name: 'Wooden Chest Block', quantity: 25 },
          { name: 'Toilet Block', quantity: 25 },
          { name: 'Bed Block', quantity: 25 },
          { name: 'Boombox Block', quantity: 25 },
          { name: 'Wooden Table Block', quantity: 25 },
          { name: 'Fireplace Block', quantity: 25 },
          { name: 'Baseball Bat', quantity: 1 },
          { name: 'Pirate Hat', quantity: 1 },
          { name: 'Grey Short Hair', quantity: 1 },
          { name: 'Grey Long Hair', quantity: 1 },
        ]
      },
      rare: {
        name: '🟣 Rare Crate',
        cost: 1250,
        items: [
          { name: 'Gold Hammer', quantity: 1 },
          { name: 'Katana', quantity: 1 },
          { name: 'Water Pistol', quantity: 1 },
          { name: 'Red Block', quantity: 25 },
          { name: 'Blue Block', quantity: 25 },
          { name: 'Clear Block', quantity: 25 },
          { name: 'Black Platform Block', quantity: 25 },
          { name: 'White Platform Block', quantity: 25 },
          { name: 'Knife', quantity: 1 },
          { name: 'Traffic Cone Block', quantity: 25 },
          { name: 'Metal Sign Block', quantity: 25 },
          { name: 'Battle Axe', quantity: 1 },
          { name: 'Trophy Block', quantity: 25 },
          { name: 'Glowstick', quantity: 1 },
          { name: 'Cactus Block', quantity: 25 },
          { name: 'Rubber Duck Block', quantity: 25 },
          { name: 'Slicked Back Black Hair', quantity: 1 },
          { name: 'Slicked Back Brown Hair', quantity: 1 },
          { name: 'Display Case Block', quantity: 25 },
          { name: 'Mannequin Block', quantity: 25 },
          { name: 'Crown', quantity: 1 },
        ]
      },
      epic: {
        name: '🟠 Epic Crate',
        cost: 1750,
        items: [
          { name: 'Polished Marble Block', quantity: 25 },
          { name: 'Stained Glass Window Block', quantity: 25 },
          { name: 'Neon Hologram Wings', quantity: 1 },
          { name: 'Phoenix Feathers Wings', quantity: 1 },
          { name: 'Diamond Staff', quantity: 1 },
          { name: 'Grim Reaper Cloak', quantity: 1 },
          { name: 'Sticky Glue Block', quantity: 25 },
        ]
      },
      ultraRare: {
        name: '🟡 Ultra Rare Crate',
        cost: 2000,
        items: [
          { name: 'Red Sports Shoes', quantity: 1 },
          { name: 'Butterfly Wings', quantity: 1 },
          { name: 'Water Rifle', quantity: 1 },
          { name: 'Water Sniper', quantity: 1 },
          { name: 'Red Mohawk', quantity: 1 },
          { name: 'Blue Mohawk', quantity: 1 },
          { name: 'Watermelon Block', quantity: 25 },
          { name: 'Lamp Block', quantity: 25 },
          { name: 'Fan Block', quantity: 25 },
          { name: 'Spiked Baseball Bat', quantity: 1 },
          { name: 'Microphone', quantity: 1 },
          { name: 'Bubbler Machine Block', quantity: 25 },
        ]
      },
      legendary: {
        name: '👑 Legendary Crate',
        cost: 2750,
        items: [
          { name: 'Water RPG', quantity: 1 },
          { name: 'Golden Dreads', quantity: 1 },
          { name: 'Ski Mask', quantity: 1 },
          { name: 'Gold Block', quantity: 25 },
          { name: 'Gold Tuxedo', quantity: 1 },
          { name: 'Gold Swimsuit Top', quantity: 1 },
          { name: 'Gold Bikini', quantity: 1 },
          { name: 'Gold Bikini Bottom', quantity: 1 },
          { name: 'Halo', quantity: 1 },
          { name: 'Blue Neon Arrow Sign Block', quantity: 25 },
          { name: 'Green Neon Arrow Sign Block', quantity: 25 },
          { name: 'Golden Sign Block', quantity: 25 },
          { name: 'Golden Toilet Block', quantity: 25 },
          { name: 'Gold Chain', quantity: 1 },
          { name: 'Golden Rubber Duck Block', quantity: 25 },
          { name: 'Golden Sword', quantity: 1 },
          { name: 'Golden Fishing Rod', quantity: 1 },
          { name: 'Golden Dress', quantity: 1 },
        ]
      },
      mythical: {
        name: '✨ Mythical Crate',
        cost: 4500,
        items: [
          { name: 'Angel Wings', quantity: 1 },
          { name: 'Demon Wings', quantity: 1 },
          { name: 'Ice Sword', quantity: 1 },
          { name: 'Ice Pickaxe', quantity: 1 },
          { name: 'Lava Sword', quantity: 1 },
          { name: 'Lava Pickaxe', quantity: 1 },
          { name: 'Water Trident', quantity: 1 },
          { name: 'Golden Microphone', quantity: 1 },
          { name: 'Pink Afro', quantity: 1 },
          { name: 'Water Shotgun', quantity: 1 },
          { name: 'Rainbow Dreads', quantity: 1 },
          { name: 'Demon Scythe', quantity: 1 },
          { name: 'Angel Scythe', quantity: 1 },
          { name: 'Blue Octopus On Head Hat', quantity: 1 },
          { name: 'Red Octopus On Head Hat', quantity: 1 },
          { name: 'Pink Octopus On Head Hat', quantity: 1 },
          { name: 'Purple Octopus On Head Hat', quantity: 1 },
        ]
      },
      godly: {
        name: '⚡ Godly Crate',
        cost: 7500,
        items: [
          { name: 'Bubble Jetpack', quantity: 1 },
          { name: 'Bubble Gun', quantity: 1 },
          { name: 'Rainbow Tuxedo', quantity: 1 },
          { name: 'Black Halo', quantity: 1 },
          { name: 'Gas Mask', quantity: 1 },
          { name: 'Bubble Pipe', quantity: 1 },
          { name: 'Rainbow Block', quantity: 25 },
          { name: 'Rainbow Platform Block', quantity: 25 },
          { name: 'Red Lightsaber', quantity: 1 },
          { name: 'Green Lightsaber', quantity: 1 },
          { name: 'Blue Lightsaber', quantity: 1 },
          { name: 'Rainbow Sword', quantity: 1 },
          { name: 'Rainbow Fishing Rod', quantity: 1 },
          { name: 'Rainbow Dress', quantity: 1 },
        ]
      },
      limitedTime: {
        name: '⏰ Limited Time Crate',
        cost: 25000,
        items: [
          { name: 'Present Block', quantity: 25 },
          { name: 'Meme Sunglasses', quantity: 1 },
          { name: 'Chocolate Block', quantity: 25 },
          { name: 'Easter Bunny Mask', quantity: 1 },
          { name: 'Alien Mask', quantity: 1 },
          { name: 'Ninja Mask', quantity: 1 },
          { name: 'Easter Egg Block', quantity: 25 },
          { name: 'Santa Hat', quantity: 1 },
          { name: 'Umbrella', quantity: 1 },
          { name: 'Red Boxing Glove', quantity: 1 },
          { name: 'Firework', quantity: 1 },
          { name: 'Rainbow Lightsaber', quantity: 1 },
          { name: 'Sombrero', quantity: 1 },
          { name: 'Bubble Pistol', quantity: 1 },
          { name: 'Bubble Rifle', quantity: 1 },
          { name: 'Rainbow Boombox Block', quantity: 25 },
          { name: 'Harpoon Gun', quantity: 1 },
          { name: 'Rainbow Wings', quantity: 1 },
          { name: 'Rainbow Jetpack', quantity: 1 },
          { name: 'Rainbow Octopus On Head Hat', quantity: 1 },
        ]
      },
      lock: {
        name: '🔒 Lock Crate',
        cost: 500,
        items: [
          { name: 'Black Lock Block', quantity: 1 },
          { name: 'Red Lock Block', quantity: 1 },
          { name: 'Pink Lock Block', quantity: 1 },
          { name: 'Blue Lock Block', quantity: 1 },
          { name: 'Gold Lock Block', quantity: 1 },
          { name: 'White Lock Block', quantity: 1 },
          { name: 'Clear Lock Block', quantity: 1 },
          { name: 'Rainbow Lock Block', quantity: 1 },
          { name: 'Purple Lock Block', quantity: 1 },
          { name: 'Green Lock Block', quantity: 1 },
          { name: 'Orange Lock Block', quantity: 1 },
          { name: 'Grey Lock Block', quantity: 1 },
        ]
      },
    };
  }

  getCrateData(crateType) {
    return this.crateData[crateType];
  }

  purchaseCrate(crateType, playerEmeralds, inventory) {
    const crate = this.crateData[crateType];
    if (!crate) return { success: false, message: 'Crate not found' };
    if (playerEmeralds < crate.cost) {
      return { success: false, message: 'Insufficient emeralds' };
    }
    
    crate.items.forEach(item => {
      inventory.addItem(item.name, item.quantity);
    });

    return { success: true, message: 'Crate purchased!', emeraldsDeducted: crate.cost };
  }
}