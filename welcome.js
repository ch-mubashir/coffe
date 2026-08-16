
if (localStorage.getItem('isLoggedIn') !== 'true') {
  window.location.href = "POS.html";
}

document.querySelector('.logout-icon').addEventListener('click', function () {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('username');
  window.location.href = "POS.html";
});


const searchBar = document.getElementById("searchBar");
const items = document.querySelectorAll(".main1");
const searchMessage = document.getElementById("searchMessage");

searchBar.addEventListener("keyup", function () {
  const value = this.value.toLowerCase().trim();
  let found = false;

  items.forEach(function (item) {
    const name = item.dataset.name.toLowerCase();
    if (value === "" || name.includes(value)) {
    
      if (value !== "") found = true;
    } else {
      item.style.display = "none";
    }
  });

  if (searchMessage) {
    searchMessage.textContent = (value !== "" && !found) ? "No coffee found" : "";
  }
});

document.getElementById("searchForm").addEventListener("submit", function (e) { e.preventDefault(); });


let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer");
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
      '<button class="remove-btn" data-index="' + index + '">&times;</button>';
    container.appendChild(row);
  });

  document.getElementById("totalAmount").textContent = total;
  saveCart();
}

document.querySelectorAll(".main1").forEach(function (itemEl) {
  const btn = itemEl.querySelector(".addc");
  if (!btn) return;
  btn.addEventListener("click", function () {
    const name = itemEl.dataset.name;
    const priceText = itemEl.querySelector("h5").textContent;
    const price = parseFloat(priceText.replace("Rs.", "").trim());

    const existing = cart.find(c => c.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name: name, price: price, qty: 1 });
    }
    renderCart();
  });
});

document.getElementById("cartItemsContainer").addEventListener("click", function (e) {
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

document.getElementById("checkoutBtn").addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

 
  const paymentMethod = document.querySelector('input[name="paymentType"]:checked').value;
  const orders = JSON.parse(localStorage.getItem('orders')) || [];
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  
  
  orders.push({
    orderId: "SN-" + Math.floor(100000 + Math.random() * 900000),
    items: cart,
    total: total,
    paymentMethod: paymentMethod,
    date: new Date().toLocaleString()
  });

  localStorage.setItem('orders', JSON.stringify(orders));
  cart = [];
  renderCart();
  alert("Order placed successfully via " + paymentMethod + "!");
});

renderCart();
// 1. Listen for changes on payment methods to toggle the fields visibility
document.querySelectorAll('input[name="paymentType"]').forEach(function(radio) {
radio.addEventListener('change', function() {
const cardContainer = document.getElementById('cardDetailsContainer');
if (this.value === 'Card') {
cardContainer.style.display = 'block';
} else {
cardContainer.style.display = 'none';
// Clear inputs if they switch back to cash
document.getElementById('cardNumber').value = '';
document.getElementById('cardExpiry').value = '';
document.getElementById('cardCvv').value = '';
}
});
}); 

// 2. Updated Checkout Event Listener with Validation
document.getElementById('checkoutBtn').addEventListener('click', function () {
if (cart.length === 0) {
alert('Cart is empty!');
return;
} 

const paymentMethod = document.querySelector('input[name="paymentType"]:checked').value;
let cardInfo = null; 

// Validate card details if "Card" is selected
if (paymentMethod === 'Card') {
const cardNumber = document.getElementById('cardNumber').value.trim();
const cardExpiry = document.getElementById('cardExpiry').value.trim();
const cardCvv = document.getElementById('cardCvv').value.trim(); 

if (!cardNumber || !cardExpiry || !cardCvv) {
alert('Please fill out all card details before checking out!');
return;
}

// Mask card number for security before saving (shows only last 4 digits)
cardInfo = {
cardNumber: "**** **** **** " + cardNumber.slice(-4),
cardExpiry: cardExpiry
};

} 

const orders = JSON.parse(localStorage.getItem('orders')) || [];
const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0); 

// Push new order with optional card data tracking
orders.push({
orderId: "SN-" + Math.floor(100000 + Math.random() * 900000),
items: cart,
total: total,
paymentMethod: paymentMethod,
cardDetails: cardInfo, // Will be null for Cash, or contain masked data for Card
date: new Date().toLocaleString()
}); 

localStorage.setItem('orders', JSON.stringify(orders));
cart = [];
renderCart(); 

// Reset card container display view after order placement
document.getElementById('cardDetailsContainer').style.display = 'none'; 

alert('Order placed successfully via ' + paymentMethod + '!');
});