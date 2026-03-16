// js/chef.js
// Chef dashboard logic
// Reads orders placed by customers

// ── CHECK FOR NEW ORDERS ──────────────────────────────────
function loadOrders() {
  let ordersContainer = document.getElementById("ordersContainer");
  let orderCount = document.getElementById("orderCount");

  // Read orders from localStorage
  // (customer page saves orders here)
  let orders = JSON.parse(localStorage.getItem("cafeOrders") || "[]");

  // Filter only pending orders
  let pendingOrders = orders.filter(function (o) {
    return o.status === "pending";
  });

  // Update order count
  orderCount.textContent = pendingOrders.length + " Active Orders";

  // If no orders
  if (pendingOrders.length === 0) {
    ordersContainer.innerHTML = `
            <div class="no-orders">
                <p>Waiting for orders... 🕐</p>
            </div>
        `;
    return;
  }

  // Clear container
  ordersContainer.innerHTML = "";

  // Display each order
  pendingOrders.forEach(function (order) {
    // Build items list
    let itemsList = "";
    order.items.forEach(function (item) {
      itemsList += `
                <div class="chef-item">
                    ${item.emoji} ${item.name} 
                    × ${item.quantity}
                </div>
            `;
    });

    // Create order card
    ordersContainer.innerHTML += `
            <div class="order-card" id="order-${order.orderNumber}">

                <div class="order-header">
                    <strong>Order #${order.orderNumber}</strong>
                    <span>Table ${order.tableNumber}</span>
                    <span>${order.time}</span>
                </div>

                <div class="order-items">
                    ${itemsList}
                </div>

                <div class="order-footer">
                    <strong>Total: $${order.total}</strong>
                    <button 
                        class="ready-btn"
                        onclick="markReady(${order.orderNumber})">
                        ✅ Mark Ready
                    </button>
                </div>

            </div>
        `;
  });
}

// ── MARK ORDER AS READY ───────────────────────────────────
function markReady(orderNumber) {
  // Get orders from localStorage
  let orders = JSON.parse(localStorage.getItem("cafeOrders") || "[]");

  // Find and update this order
  orders = orders.map(function (order) {
    if (order.orderNumber === orderNumber) {
      order.status = "ready";
    }
    return order;
  });

  // Save back to localStorage
  localStorage.setItem("cafeOrders", JSON.stringify(orders));

  // Update the card visually (DOM!)
  let card = document.getElementById("order-" + orderNumber);
  card.classList.add("ready");
  card.querySelector(".ready-btn").textContent = "✅ Ready!";
  card.querySelector(".ready-btn").disabled = true;

  // Reload after 2 seconds
  setTimeout(loadOrders, 2000);
}

// ── AUTO REFRESH every 5 seconds ─────────────────────────
// Checks for new orders automatically
setInterval(loadOrders, 5000);

// ── LOAD IMMEDIATELY when page opens ─────────────────────
loadOrders();
