// js/app.js
// Main application — runs when page loads
// Combines DOM + menu data + order logic

// ── DISPLAY MENU ITEMS ────────────────────────────────────
function displayMenu(category) {
  let container = document.getElementById("menuContainer");
  let items = cafeMenu[category];

  // Clear current display
  container.innerHTML = "";

  // Loop through items and create cards
  items.forEach(function (item) {
    container.innerHTML += `
            <div class="menu-card">
                <div class="item-emoji">${item.emoji}</div>
                <div class="item-name">${item.name}</div>
                <div class="item-price">$${item.price.toFixed(2)}</div>
                <button 
                    class="add-btn"
                    onclick="addToOrder(${JSON.stringify(item).replace(/"/g, "&quot;")})">
                    + Add
                </button>
            </div>
        `;
  });
}

// ── CATEGORY BUTTONS ──────────────────────────────────────
let categoryButtons = document.querySelectorAll(".cat-btn");

categoryButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    // Remove active from all buttons
    categoryButtons.forEach(function (b) {
      b.classList.remove("active");
    });

    // Add active to clicked button
    btn.classList.add("active");

    // Display correct category
    let category = btn.getAttribute("data-category");
    displayMenu(category);
  });
});

// ── PLACE ORDER BUTTON ────────────────────────────────────
document.getElementById("placeOrderBtn").addEventListener("click", placeOrder);

// ── START: Show hot drinks first ──────────────────────────
displayMenu("hotDrinks");
