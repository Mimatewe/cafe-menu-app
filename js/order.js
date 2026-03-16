// js/order.js
// Handles all order logic
// Uses your DOM knowledge from Chapter 3!

let currentOrder = [];
let orderCounter = 1;

// ── ADD ITEM TO ORDER ─────────────────────────────────────
function addToOrder(item) {
  // Check if item already in order
  let existing = currentOrder.find(function (o) {
    return o.id === item.id;
  });

  if (existing) {
    // Item exists — increase quantity
    existing.quantity += 1;
  } else {
    // New item — add to order
    currentOrder.push({
      id: item.id,
      name: item.name,
      price: item.price,
      emoji: item.emoji,
      quantity: 1,
    });
  }

  // Update the display
  updateOrderDisplay();
}

// ── REMOVE ITEM FROM ORDER ────────────────────────────────
function removeFromOrder(itemId) {
  currentOrder = currentOrder.filter(function (o) {
    return o.id !== itemId;
  });
  updateOrderDisplay();
}

// ── UPDATE ORDER DISPLAY (DOM!) ───────────────────────────
function updateOrderDisplay() {
  let orderItems = document.getElementById("orderItems");
  let totalPrice = document.getElementById("totalPrice");

  // Clear current display
  orderItems.innerHTML = "";

  // Calculate total
  let total = 0;

  // Loop through order (Week 3 loops!)
  currentOrder.forEach(function (item) {
    total += item.price * item.quantity;

    // Create order item element (innerHTML!)
    orderItems.innerHTML += `
            <div class="order-item">
                <span>${item.emoji} ${item.name}</span>
                <span>x${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
                <button onclick="removeFromOrder(${item.id})">✕</button>
            </div>
        `;
  });

  // Update total display
  totalPrice.textContent = total.toFixed(2);
}

// ── PLACE ORDER ───────────────────────────────────────────
function placeOrder() {
  if (currentOrder.length === 0) {
    alert("Please add items to your order first!");
    return;
  }

  // Create order object
  let order = {
    orderNumber: orderCounter,
    tableNumber: document.getElementById("tableNumber").textContent,
    items: currentOrder,
    total: document.getElementById("totalPrice").textContent,
    time: new Date().toLocaleTimeString(),
    status: "pending",
  };

  // Save to localStorage (chef page reads this)
  let orders = JSON.parse(localStorage.getItem("cafeOrders") || "[]");
  orders.push(order);
  localStorage.setItem("cafeOrders", JSON.stringify(orders));

  // Increment counter
  orderCounter++;

  // Clear current order
  currentOrder = [];
  updateOrderDisplay();

  // Confirm to customer
  alert(`Order #${order.orderNumber} placed! 
Your order is being prepared. 🍽️`);
}
