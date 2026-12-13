// Starting POS page


function showProducts(category) {
  //  Get ALL cards
  let cards = document.querySelectorAll('.food-card');

  //  Check each card one by one
  cards.forEach(card => {
    let cardCategory = card.getAttribute('data-category');

    //  If category matches, SHOW it, else HIDE it
    if (category === 'all' || cardCategory === category) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

let bill = []; //-> THis is like a empty bag

// Hiding  all food when page opens
window.onload = function() {
  let cards = document.querySelectorAll('.food-card');
  cards.forEach(card => {
    card.style.display = 'none';
  });
};

//  ADD TO BILL
function addToBill(name, price) {
  price = Number(price);
  if (isNaN(price)) price = 0; // If price is "Free" or empty, make it 0!

  let found = bill.find(item => item.name === name);
  if (found) {
    found.qty = found.qty + 1;
  } else {
    bill.push({ name: name, price: price, qty: 1 });
  }
  showBill();
}

//  SHOW BILL
function showBill() {
  let billHTML = "";
  let total = 0;

  if (bill.length === 0) {
    billHTML = "<p>No items yet...</p>";
  } else {
    bill.forEach((item, index) => {
      let itemTotal = item.price * item.qty;
      total = total + itemTotal;
      billHTML += `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span>${item.name} x ${item.qty} - Rs. ${itemTotal}</span>
          <span>
            <button onclick="changeQty(${index}, -1)">-</button>
            <button onclick="changeQty(${index}, 1)">+</button>
            <button onclick="removeItem(${index})">X</button>
          </span>
        </div>
      `;
    });
  }

  document.getElementById("billItems").innerHTML = billHTML;
  document.getElementById("total").innerHTML = total;
}

// CHANGE QUANTITY
function changeQty(index, change) {
  bill[index].qty = bill[index].qty + change;

  // If qty becomes 0, remove it
  if (bill[index].qty <= 0) {
    bill.splice(index, 1);
  }
  showBill();
}

// REMOVE ITEM
function removeItem(index) {
  bill.splice(index, 1);
  showBill();
}

// CLEAR BILL
function clearBill() {
  bill = [];
  showBill();
}

// CATEGORY FILTER
function showProducts(category) {
  let cards = document.querySelectorAll('.food-card');
  let title = document.getElementById("menuTitle");

  if (category === 'burger') title.innerHTML = "🍔 Burgers";
  else if (category === 'fries') title.innerHTML = "🍟 Fries";
  else if (category === 'drink') title.innerHTML = "🥤 Drinks";

  cards.forEach(card => {
    if (card.getAttribute('data-category') === category) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

//  PAY - NEW
function payNow() {
  // Calculate total from bill
  let total = 0;
  bill.forEach(item => {
    total = total + (item.price * item.qty);
  });

  if (total == 0) {
    alert("Bill is empty!");
    return;
  }

  let itemsText = bill.map(item => item.name + " x " + item.qty).join(", ");

  let saved = localStorage.getItem("grillOrders");
  let orders = saved ? JSON.parse(saved) : [];

  let now = new Date();
  let newOrder = {
    id: "ORD" + String(orders.length + 1).padStart(3, '0'),
    items: itemsText,
    total: total,
    dateTime: now.toLocaleString(),
    dateOnly: now.toLocaleDateString()
  };

  orders.push(newOrder);
  localStorage.setItem("grillOrders", JSON.stringify(orders));

  alert("Total: Rs. " + total + " - Payment Successful!");
  bill = [];
  showBill();
  window.location.href = "orders.html";
}

/////////////////////////////////////////////////////////////////////





// Starting of the PRODUCTS PAGE

let products = [
  { name: "BBQ Burger", cat: "burger", price: 1250, stock: 25 },
  { name: " Double Cheese Burger", cat: "burger", price: 1450, stock: 30 },
  { name: "Avocado Burger", cat: "burger", price: 1350, stock: 20 },
  { name: "Veggie Burger", cat: "burger", price: 890, stock: 18 },
  { name: "Teriyaki Burger", cat: "burger", price: 1290, stock: 15 },
  { name: "Fish Burger", cat: "burger", price: 1190, stock: 22 },
  { name: "Patty Melt", cat: "burger", price: 1390, stock: 40 },
  { name: "HamBurger", cat: "burger", price: 950, stock: 35 },
  { name: "Bacon Burger", cat: "burger", price: 1450, stock: 28 },
  { name: "Greenbean Fries", cat: "fries", price: 950, stock: 32 },
  { name: "Sweet Fries", cat: "fries", price: 800, stock: 20 },
  { name: "onion fries", cat: "fries", price: 1250, stock: 50 },
  { name: "French Fries", cat: "fries", price: 750, stock: 45 },
  { name: "Coca-Cola", cat: "drink", price: 350, stock: 48 },
  { name: "Sprite", cat: "drink", price: 350, stock: 25 },
  { name: "chocalate Milkshake", cat: "drink", price: 850, stock: 20 },
 { name: "Vanila Milkshake", cat: "drink", price: 800, stock: 20 },
 { name: "Oreo Milkshake", cat: "drink", price: 900, stock: 20 },
 { name: "Mango Juice", cat: "drink", price: 650, stock: 20 },
 { name: "Iced coffee", cat: "drink", price: 690, stock: 20 },
 { name: "Bottled water", cat: "drink", price: 200, stock: 100 },
];

let currentFilter = 'all';

function renderProducts() {
  let searchText = document.getElementById("search").value.toLowerCase();
  let html = "";
  let count = 0;

  products.forEach((p, index) => {
    if (currentFilter !== 'all' && p.cat !== currentFilter) return;
    if (!p.name.toLowerCase().includes(searchText)) return;

    count++;
    let emoji = p.cat === 'burger' ? '🍔' : p.cat === 'fries' ? '🍟' : '🥤';
    html += `
      <tr>
        <td>${emoji} ${p.name}</td>
        <td>${p.cat}</td>
        <td>Rs. ${p.price}</td>
        <td>${p.stock}</td>
        <td><button class="del-btn" onclick="deleteProduct(${index})">Delete</button></td>
      </tr>
    `;
  });

  if (count === 0) html = `<tr><td colspan="5" style="text-align:center;">No products found!</td></tr>`;

  document.getElementById("productTable").innerHTML = html;
  document.getElementById("totalCount").innerHTML = products.length;
}

function setFilter(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts();
}

function addProduct() {
  let name = document.getElementById("pName").value;
  let cat = document.getElementById("pCat").value;
  let price = document.getElementById("pPrice").value;
  let stock = document.getElementById("pStock").value;

  if (name === "" || price === "" || stock === "") {
    alert("Please fill all fields!");
    return;
  }

  products.push({ name: name, cat: cat, price: Number(price), stock: Number(stock) });

  document.getElementById("pName").value = "";
  document.getElementById("pPrice").value = "";
  document.getElementById("pStock").value = "";

  renderProducts();
  alert(name + " Added!");
}

function deleteProduct(index) {
  if (confirm("Delete " + products[index].name + "?")) {
    products.splice(index, 1);
    renderProducts();
  }
}

///////////////////////////////////////////////////////////////////////





// Starting CUSTOMER PAGE


let editingRow = null;

// FIXED: Used addEventListener instead of window.onload
// So it does NOT delete your POS window.onload above!
window.addEventListener('load', function() {
  let table = document.getElementById("customerTable");
  if (!table) return;

  let saved = localStorage.getItem("grillCustomers");
  if (saved && saved !== "") {
    table.innerHTML = saved;
  }
  updateCount();
});

// FIXED: Added this save helper + added safety check if table not found
function saveToStorage() {
  let table = document.getElementById("customerTable");
  if (!table) return;
  localStorage.setItem("grillCustomers", table.innerHTML);
}

// ===== OPEN ADD FORM =====
function openAddForm() {
  editingRow = null;
  document.getElementById("formTitle").innerText = "Add Customer";
  document.getElementById("custId").value = "";
  document.getElementById("custName").value = "";
  document.getElementById("custEmail").value = "";
  document.getElementById("custPhone").value = "";
  document.getElementById("custSpent").value = "";
  document.getElementById("formPopup").style.display = "flex";
}

// ===== CLOSE FORM =====
function closeForm() {
  document.getElementById("formPopup").style.display = "none";
}

// ===== SAVE - FOR BOTH ADD & EDIT =====
function saveCustomer() {
  let id = document.getElementById("custId").value;
  let name = document.getElementById("custName").value;
  let email = document.getElementById("custEmail").value;
  let phone = document.getElementById("custPhone").value;
  let spent = document.getElementById("custSpent").value;

  if (id == "" || name == "") {
    alert("Please fill ID and Name!");
    return;
  }

  if (editingRow == null) {
    let table = document.getElementById("customerTable");
    let newRow = table.insertRow();
    newRow.innerHTML = `
      <td>${id}</td>
      <td>${name}</td>
      <td>${email}</td>
      <td>${phone}</td>
      <td>${spent}</td>
      <td>
        <button class="btn-edit" onclick="editCustomer(this)">Edit</button>
        <button class="btn-delete" onclick="deleteCustomer(this)">Delete</button>
      </td>`;
  } else {
    editingRow.cells[0].innerText = id;
    editingRow.cells[1].innerText = name;
    editingRow.cells[2].innerText = email;
    editingRow.cells[3].innerText = phone;
    editingRow.cells[4].innerText = spent;
  }

  closeForm();
  updateCount();
  saveToStorage(); // FIXED: Save after Add/Edit
}

// ===== EDIT =====
function editCustomer(btn) {
  editingRow = btn.parentElement.parentElement;
  document.getElementById("formTitle").innerText = "Edit Customer";
  document.getElementById("custId").value = editingRow.cells[0].innerText;
  document.getElementById("custName").value = editingRow.cells[1].innerText;
  document.getElementById("custEmail").value = editingRow.cells[2].innerText;
  document.getElementById("custPhone").value = editingRow.cells[3].innerText;
  document.getElementById("custSpent").value = editingRow.cells[4].innerText;
  document.getElementById("formPopup").style.display = "flex";
}

// ===== DELETE =====
function deleteCustomer(btn) {
  if (confirm("Are you sure you want to delete this customer?")) {
    let row = btn.parentElement.parentElement;
    row.remove();
    updateCount();
    saveToStorage(); // FIXED: Save after Delete too
  }
}

// ===== SEARCH =====
function searchCustomer() {
  let filter = document.getElementById("searchInput").value.toLowerCase();
  let rows = document.getElementById("customerTable").getElementsByTagName("tr");
  for (let row of rows) {
    let name = row.cells[1].innerText.toLowerCase();
    let phone = row.cells[3].innerText.toLowerCase();
    if (name.includes(filter) || phone.includes(filter)) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  }
}

// ===== UPDATE COUNT + TOTAL REVENUE =====
function updateCount() {
  let table = document.getElementById("customerTable");
  if (!table) return; // FIXED: Don't crash on POS / Products page
  let rows = table.getElementsByTagName("tr");
  document.getElementById("totalCount").innerText = rows.length;

  let total = 0;
  for (let row of rows) {
    let spent = Number(row.cells[4].innerText);
    total = total + spent;
  }
  document.getElementById("totalRevenue").innerText = "Rs. " + total.toLocaleString();
}

//////////////////////////////////////////////////////////////////////




// Starting  DASHBOARD PAGE

window.addEventListener('load', function() {
  loadDashboard();
});

function loadDashboard() {
  // --- 1. CUSTOMERS ---
  // Customers are saved as HTML in grillCustomers
  let savedCustomers = localStorage.getItem("grillCustomers");
  let customerCount = 0;
  if (savedCustomers && savedCustomers !== "") {
    
    customerCount = (savedCustomers.match(/<tr/g) || []).length;
  
  }
  
  if (!savedCustomers) customerCount = 3;

  let custEl = document.getElementById("dashCustomers");
  if (custEl) custEl.innerText = customerCount;

  // ---  ORDERS ---
  let savedOrders = localStorage.getItem("grillOrders");
  let orders = [];
  if (savedOrders && savedOrders !== "") {
    try {
      orders = JSON.parse(savedOrders);
    } catch(e) {
      orders = [];
    }
  }

  let totalRevenue = 0;
  let todayCount = 0;
  let today = new Date().toLocaleDateString();

  orders.forEach(order => {
    let t = Number(order.total);
    if (isNaN(t)) t = 0;
    totalRevenue += t;
    if (order.dateOnly === today) todayCount++;
  });

  document.getElementById("dashOrders").innerText = orders.length;
  document.getElementById("dashToday").innerText = todayCount;
  document.getElementById("dashRevenue").innerText = "Rs. " + totalRevenue.toLocaleString();

  // ---  RECENT ORDERS TABLE ---
  let table = document.getElementById("dashOrderTable");
  let noMsg = document.getElementById("dashNoOrders");

  if (orders.length === 0) {
    table.innerHTML = "";
    noMsg.style.display = "block";
    return;
  }

  noMsg.style.display = "none";
  let last5 = orders.slice(-5).reverse(); // Last 5, newest first
  let html = "";
  last5.forEach(order => {
    let t = Number(order.total);
    if (isNaN(t)) t = 0;
    html += `
      <tr>
        <td>${order.id}</td>
        <td>${order.items}</td>
        <td>Rs. ${t.toLocaleString()}</td>
        <td>${order.dateTime}</td>
        <td><span class="status">Completed</span></td>
      </tr>
    `;
  });
  table.innerHTML = html;
}



/////////////////////////////////////////////////////////////////// 

