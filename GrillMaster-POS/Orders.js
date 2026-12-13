//THis page is for showing all the orders in a table and also for deleting one order or clearing all orders. It also shows total orders, today's orders and total revenue.


// ===== 1. LOAD ORDERS WHEN PAGE OPENS =====
window.addEventListener('load', function() {
  showOrders();
});
// ===== 2. GET ORDERS FROM THE MEMORY =====
function getOrders() {
  let saved = localStorage.getItem("grillOrders");
  if (!saved || saved === "") return [];
  return JSON.parse(saved);
}
// ===== 3. SAVE ORDERS TO THE MEMORY =====
function saveOrders(orders) {
  localStorage.setItem("grillOrders", JSON.stringify(orders));
}

// ===== 4. SHOW ORDERS IN TABLE =====
function showOrders() {
  let orders = getOrders();
  let table = document.getElementById("orderTable");
  let noMsg = document.getElementById("noOrders");

  let html = "";  // Empty box to build table rows
  let totalRevenue = 0;  // To add up all order totals
  let todayCount = 0;  // To count how many orders are from today
  let today = new Date().toLocaleDateString(); // Get today's date

  orders.forEach((order, index) => {
    totalRevenue += order.total;
    if (order.dateOnly === today) todayCount++;

    html += `
      <tr>
        <td>${order.id}</td>
        <td>${order.items}</td>
        <td>Rs. ${order.total.toLocaleString()}</td>
        <td>${order.dateTime}</td>
        <td><span class="status">Completed</span></td>
        <td><button class="btn-delete" onclick="deleteOrder(${index})">Delete</button></td>
      </tr>
    `;
  });

  table.innerHTML = html;

  if (orders.length === 0) {
    noMsg.style.display = "block";
  } else {
    noMsg.style.display = "none";
  }


    // Update the 3 top cards in HTML
  document.getElementById("totalOrders").innerText = orders.length;
  document.getElementById("todayOrders").innerText = todayCount;
  document.getElementById("orderRevenue").innerText = "Rs. " + totalRevenue.toLocaleString();
}

// ===== 5. DELETE ONE ORDER =====
function deleteOrder(index) {
  if (confirm("Delete this order?")) {
    let orders = getOrders();
    orders.splice(index, 1);
    saveOrders(orders);
    showOrders();
  }
}

// ===== 6. CLEAR THE  ALL ORDERS =====
function clearAllOrders() {
  if (confirm("Clear ALL orders?")) {
    localStorage.removeItem("grillOrders");
    showOrders();
  }
}

// ===== 7. SEARCH  ORDERS =====
function searchOrder() {
  let filter = document.getElementById("searchOrder").value.toLowerCase();
  let rows = document.getElementById("orderTable").getElementsByTagName("tr");
  for (let row of rows) {
    let id = row.cells[0].innerText.toLowerCase();
    let items = row.cells[1].innerText.toLowerCase();
    if (id.includes(filter) || items.includes(filter)) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  }
}
