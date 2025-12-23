
const wallets = [
  { name: "All Wallet", currency: "EUR", icon: "🌍" },
  { name: "Personal", currency: "GBP", icon: "💳" },
  { name: "Personal", currency: "EUR", icon: "💳" }
];

let activeIndex = 2;

const walletTrigger = document.getElementById("accountSelector");
const sheet = document.getElementById("sheet");
const overlay = document.getElementById("overlay");
const walletList = document.getElementById("walletList");

function openSheet() {
  sheet.classList.add("active");
  overlay.classList.add("active");
}

function closeSheet() {
  sheet.classList.remove("active");
  overlay.classList.remove("active");
}

function renderWallets() {
  walletList.innerHTML = "";
  wallets.forEach((w, i) => {
    const div = document.createElement("div");
    div.className = "wallet-item" + (i === activeIndex ? " active" : "");
    div.innerHTML = `
      <div class="icon">${w.icon}</div>
      <div class="wallet-info">
        <div class="name">${w.name}</div>
        <div class="currency">${w.currency}</div>
      </div>
      <div class="only-tag">Only</div>
    `;
    div.onclick = () => {
      activeIndex = i;
      document.getElementById("activeWallet").textContent = w.name;
      document.getElementById("activeCurrency").textContent = w.currency;
      renderWallets();
      closeSheet();
    };
    walletList.appendChild(div);
  });
}

walletTrigger.onclick = openSheet;
overlay.onclick = closeSheet;
document.getElementById("closeSheet").onclick = closeSheet;

document.getElementById("addWallet").onclick = () => {
  alert("Add wallet flow here");
};

renderWallets();
