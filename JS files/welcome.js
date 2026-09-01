if (localStorage.getItem('isLoggedIn') !== 'true') {
  window.location.href = "POS.html";
}

// Logout functionality
const logoutIcon = document.querySelector('.logout-icon');
if (logoutIcon) {
  logoutIcon.addEventListener('click', function () {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    window.location.href = "POS.html";
  });
}

// Display username on welcome page
const searchBar = document.getElementById("searchBar");
const items = document.querySelectorAll(".main1");
const searchMessage = document.getElementById("searchMessage");

if (searchBar) {
  searchBar.addEventListener("keyup", function () {
    const value = this.value.toLowerCase().trim();
    let found = false;
// Loop through each item and check if it matches the search query
    items.forEach(function (item) {
      const name = item.dataset.name ? item.dataset.name.toLowerCase() : "";
      // Show the item if it matches the search query or if the search bar is empty
      if (value === "" || name.includes(value)) {
        item.style.display = ""; 
        if (value !== "") found = true;
      } else {
        item.style.display = "none";
      }
    });

    if (searchMessage) {
      searchMessage.textContent = (value !== "" && !found) ? "No coffee found" : "";
    }
  });
}
// Function to bind event listeners for checkout and payment modal//
const searchForm = document.getElementById("searchForm");
if (searchForm) {
  searchForm.addEventListener("submit", function (e) { 
    e.preventDefault(); 
  });
}
// Render order history on page load
document.addEventListener("DOMContentLoaded", function () {
  renderOrderHistory();
});

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}
// Render cart items on page load
document.addEventListener("DOMContentLoaded", function () {
  renderCart();
});
// Function to render cart items
function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  if (!container) return;
  
  container.innerHTML = "";
  let total = 0;

  cart.forEach(function (item, index) {
    total += item.price * item.qty;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML =
      '<span class="cart-item-name">' + item.name + '</span>' +
      '<span class="cart-item-qty">' +
      '<button class="qty-btn minus" data-index="' + index + '">-</button> ' +
      item.qty +
      ' <button class="qty-btn plus" data-index="' + index + '">+</button>' +
      '</span>' +
      '<span class="cart-item-price">Rs.' + (item.price * item.qty) + '</span>' +
      '<button class="remove-btn" data-index="' + index + '">X</button>';
    container.appendChild(row);
  });
// Update total amount display
  const totalAmountEl = document.getElementById("totalAmount");
  if (totalAmountEl) {
    totalAmountEl.textContent = total;
  }
  saveCart();
}

// Add to Cart Button Click Logic
document.querySelectorAll(".main1").forEach(function (itemEl) {
  const btn = itemEl.querySelector(".addc");
  if (!btn) return;
  btn.addEventListener("click", function () {
    const name = itemEl.dataset.name;
    const priceHeading = itemEl.querySelector("h5");
    if (!name || !priceHeading) return;
    // Extract price from the heading text
    const priceText = priceHeading.textContent;
    const price = parseFloat(priceText.replace("Rs.", "").trim());

    const existing = cart.find(c => c.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name: name, price: price, qty: 1 });
    }
    renderCart();
  });
  // Add hover effect to the button
  btn.addEventListener("mouseover", function () {
    btn.style.backgroundColor = " linear-gradient(45deg, #4f1919, #ff3333);"; // Change to a lighter color on hover
  });
  btn.addEventListener("mouseout", function () {
    btn.style.backgroundColor = "  rgb(255, 153, 0);"; // Reset to original color when not hovering
  });
});
// Event delegation for cart item buttons
const cartContainer = document.getElementById("cartItemsContainer");
if (cartContainer) {
  cartContainer.addEventListener("click", function (e) {
    const index = e.target.dataset.index;
    if (index === undefined) return;

    if (e.target.classList.contains("plus")) {
      cart[index].qty += 1;
    } else if (e.target.classList.contains("minus")) {
      cart[index].qty -= 1;
      if (cart[index].qty <= 0) cart.splice(index, 1);
    } else if (e.target.classList.contains("remove-btn")) {
      cart.splice(index, 1);
    }
    renderCart();
  });
}

// Clear Cart Button Logic
const clearCartBtn = document.getElementById("clearCartBtn");
if (clearCartBtn) {
  clearCartBtn.addEventListener("click", function () {
    if (confirm("Are you sure you want to clear the cart?")) {
      cart = [];
      renderCart();
    }
  });
}

    




function showPaymentModal() { // USED: when checkoutBtn clicked
  if (cart.length === 0) {
    alert('Cart is empty!');
    return;
  }
  document.getElementById('paymentModal').style.display = 'flex';
  document.getElementById('cardForm').style.display = 'none'; // reset
}

function hidePaymentModal() { 
  document.getElementById('paymentModal').style.display = 'none';
}

function processCashOrder() { // USED: when Cash button clicked
  placeOrder("Cash", "N/A");
  hidePaymentModal();
}

function processCardOrder() { // USED: when Pay Now button clicked
  const name = document.getElementById('cardName').value.trim();
  const number = document.getElementById('cardNumber').value.trim();
  const expiry = document.getElementById('cardExpiry').value.trim();
  const cvv = document.getElementById('cardCVV').value.trim();

  if (!name || !number || !expiry || !cvv) {
    alert("Please fill all card details");
    return;
  }
  if (number.length !== 16 || cvv.length !== 3) {
    alert("Invalid card number or CVV");
    return;
  }

  const cardDetails = `Name: ${name}, ****${number.slice(-4)}, Exp: ${expiry}`;
  placeOrder("Card", cardDetails);
  hidePaymentModal();
}

function placeOrder(paymentMethod, cardDetails) { // UPDATED FUNCTION
  const orders = JSON.parse(localStorage.getItem('orders')) || [];
  const total = getCartTotal();

  orders.push({
    orderId: "SN-" + Math.floor(100000 + Math.random() * 900000),
    items: [...cart],
    total: total,
    paymentMethod: paymentMethod,
    cardDetails: cardDetails,
    date: new Date().toLocaleString()
  });

  localStorage.setItem('orders', JSON.stringify(orders));
  cart = [];
  renderCart();
  alert(`Order placed successfully! Payment: ${paymentMethod}`);
}

function getCartTotal() { 
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}


function bindEvents() {


  const checkoutBtn = document.getElementById('checkoutBtn');
  if (checkoutBtn) checkoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showPaymentModal();
  });

  // Bind modal close and payment buttons//
  document.getElementById('closePaymentModal').addEventListener('click', hidePaymentModal);
  document.getElementById('payCashBtn').addEventListener('click', processCashOrder);
  document.getElementById('payCardBtn').addEventListener('click', () => {
    document.getElementById('cardForm').style.display = 'block';
  });
  document.getElementById('confirmCardPayment').addEventListener('click', processCardOrder);
}

document.addEventListener("DOMContentLoaded", function () {
  bindEvents();
});