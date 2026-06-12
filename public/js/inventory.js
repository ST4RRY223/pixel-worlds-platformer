class Inventory {
  constructor() {
    this.items = {};
    this.maxSlots = 50;
    this.loadFromLocalStorage();
  }

  addItem(itemName, quantity = 1) {
    if (!this.items[itemName]) {
      this.items[itemName] = 0;
    }
    this.items[itemName] += quantity;
    this.saveToLocalStorage();
    this.updateUI();
  }

  removeItem(itemName, quantity = 1) {
    if (this.items[itemName] && this.items[itemName] >= quantity) {
      this.items[itemName] -= quantity;
      if (this.items[itemName] === 0) {
        delete this.items[itemName];
      }
      this.saveToLocalStorage();
      this.updateUI();
      return true;
    }
    return false;
  }

  has(itemName, quantity = 1) {
    return this.items[itemName] && this.items[itemName] >= quantity;
  }

  getQuantity(itemName) {
    return this.items[itemName] || 0;
  }

  saveToLocalStorage() {
    localStorage.setItem('inventory', JSON.stringify(this.items));
  }

  loadFromLocalStorage() {
    const saved = localStorage.getItem('inventory');
    if (saved) {
      this.items = JSON.parse(saved);
    }
  }

  updateUI() {
    const inventoryGrid = document.getElementById('inventoryGrid');
    if (!inventoryGrid) return;

    inventoryGrid.innerHTML = '';
    for (const [itemName, quantity] of Object.entries(this.items)) {
      const item = document.createElement('div');
      item.className = 'inventory-item';
      item.innerHTML = `
        <div class="inventory-item-icon">📦</div>
        <div class="inventory-item-name">${itemName}</div>
        <div class="inventory-item-qty">x${quantity}</div>
      `;
      inventoryGrid.appendChild(item);
    }
  }
}