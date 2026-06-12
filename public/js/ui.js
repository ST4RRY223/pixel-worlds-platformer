let playerEmeralds = 500;
let shopManager = new ShopManager();
let playerInventory = null;
let lastClaimDate = null;

function updateEmeraldDisplay() {
  document.getElementById('emeraldCount').textContent = playerEmeralds;
  localStorage.setItem('emeralds', playerEmeralds);
}

function addEmeralds(amount) {
  playerEmeralds += amount;
  updateEmeraldDisplay();
}

function deductEmeralds(amount) {
  if (playerEmeralds >= amount) {
    playerEmeralds -= amount;
    updateEmeraldDisplay();
    return true;
  }
  return false;
}

function loadEmeralds() {
  const saved = localStorage.getItem('emeralds');
  if (saved) {
    playerEmeralds = parseInt(saved);
    updateEmeraldDisplay();
  }
}

function openShop() {
  document.getElementById('shopModal').classList.remove('hidden');
  switchTab('common');
}

function closeShop() {
  document.getElementById('shopModal').classList.add('hidden');
}

function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  event.target?.classList.add('active');
  displayCrate(tabName);
}

function displayCrate(crateType) {
  const container = document.getElementById('crateContainer');
  const crate = shopManager.getCrateData(crateType);
  
  if (!crate) return;

  container.innerHTML = '';
  
  const crateCard = document.createElement('div');
  crateCard.className = 'crate-card';
  
  const itemsList = crate.items
    .map(item => `<li>${item.name} (x${item.quantity})</li>`)
    .join('');

  crateCard.innerHTML = `
    <h3>${crate.name}</h3>
    <div class="crate-price">💚 ${crate.cost} Emeralds</div>
    <div class="crate-items">
      <ul>${itemsList}</ul>
    </div>
    <button class="buy-btn" onclick="buyCrate('${crateType}')"
      ${playerEmeralds < crate.cost ? 'disabled' : ''}
    >
      Buy Crate
    </button>
  `;
  
  container.appendChild(crateCard);
}

function buyCrate(crateType) {
  const crate = shopManager.getCrateData(crateType);
  if (!crate) return;

  if (playerEmeralds < crate.cost) {
    alert('Insufficient emeralds!');
    return;
  }

  alert('Sorry, Purchasing items is not available yet. please try again later!');
}

function openInventory() {
  document.getElementById('inventoryModal').classList.remove('hidden');
  playerInventory.updateUI();
}

function closeInventory() {
  document.getElementById('inventoryModal').classList.add('hidden');
}

function claimDailyReward() {
  const today = new Date().toDateString();
  const lastClaimDate = localStorage.getItem('lastClaimDate');

  if (lastClaimDate !== today) {
    addEmeralds(250);
    localStorage.setItem('lastClaimDate', today);
    alert('Daily reward claimed! +250 emeralds');
  } else {
    alert('You already claimed your daily reward today!');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  loadEmeralds();
  playerInventory = new Inventory();
  playerInventory.addItem('Wood Block', 25);

  document.getElementById('shopBtn').addEventListener('click', openShop);
  document.getElementById('inventoryBtn').addEventListener('click', openInventory);
  document.getElementById('dailyRewardBtn').addEventListener('click', claimDailyReward);

  document.addEventListener('contextmenu', (e) => e.preventDefault());
});