
if (localStorage.getItem('isLoggedIn') !== 'true') {
  window.location.href = "POS.html";
}


const logoutIcon = document.querySelector('.logout-icon');
if (logoutIcon) {
  logoutIcon.addEventListener('click', function () {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    window.location.href = "POS.html";
  });
}


const searchBar = document.getElementById("searchBar");
const items = document.querySelectorAll(".main1");
const searchMessage = document.getElementById("searchMessage");

if (searchBar) {
  searchBar.addEventListener("keyup", function () {
    const value = this.value.toLowerCase().trim();
    let found = false;

    items.forEach(function (item) {
      const name = item.dataset.name ? item.dataset.name.toLowerCase() : "";
      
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

const searchForm = document.getElementById("searchForm");
if (searchForm) {
  searchForm.addEventListener("submit", function (e) { 
    e.preventDefault(); 
  });
}


let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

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
      '<button class="remove-btn" data-index="' + index + '">&times;</button>';
    container.appendChild(row);
  });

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
});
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


document.querySelectorAll('input[name="paymentType"]').forEach(function(radio) {
  radio.addEventListener('change', function() {
    const cardContainer = document.getElementById('cardDetailsContainer');
    if (!cardContainer) return;

    if (this.value === 'Card') {
      cardContainer.style.display = 'block';
    } else {
      cardContainer.style.display = 'none';
      const cardNum = document.getElementById('cardNumber');
      const cardExp = document.getElementById('cardExpiry');
      const cardCvv = document.getElementById('cardCvv');
      
      if (cardNum) cardNum.value = '';
      if (cardExp) cardExp.value = '';
      if (cardCvv) cardCvv.value = '';
    }
  });
}); 


const checkoutBtn = document.getElementById('checkoutBtn');
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', function (event) {
    // Stop other hidden scripts from catching this click execution loop
    event.preventDefault();
    event.stopImmediatePropagation();

    if (cart.length === 0) {
      alert('Cart is empty!');
      return;
    } 

    const checkedPayment = document.querySelector('input[name="paymentType"]:checked');
    if (!checkedPayment) {
      alert('Please select a payment method!');
      return;
    }

    const paymentMethod = checkedPayment.value;
    let cardInfo = null; 

    if (paymentMethod === 'Card') {
      const cardNumberEl = document.getElementById('cardNumber');
      const cardExpiryEl = document.getElementById('cardExpiry');
      const cardCvvEl = document.getElementById('cardCvv');

      const cardNumber = cardNumberEl ? cardNumberEl.value.trim() : "";
      const cardExpiry = cardExpiryEl ? cardExpiryEl.value.trim() : "";
      const cardCvv = cardCvvEl ? cardCvvEl.value.trim() : ""; 

      if (!cardNumber || !cardExpiry || !cardCvv) {
        alert('Please fill thedetails');
        return;
      }

      cardInfo = {
        cardNumber: "**** **** **** " + cardNumber.slice(-4),
        cardExpiry: cardExpiry
      };
    } 

    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0); 

    orders.push({
      orderId: "SN-" + Math.floor(100000 + Math.random() * 900000),
      items: cart,
      total: total,
      paymentMethod: paymentMethod,
      cardDetails: cardInfo, 
      date: new Date().toLocaleString()
    }); 

    localStorage.setItem('orders', JSON.stringify(orders));
    
   
    cart = [];
    renderCart(); 

    // Reset UI fields
    const cardContainer = document.getElementById('cardDetailsContainer');
    if (cardContainer) {
      cardContainer.style.display = 'none'; 
      
      const cardNum = document.getElementById('cardNumber');
      const cardExp = document.getElementById('cardExpiry');
      const cardCvv = document.getElementById('cardCvv');
      
      if (cardNum) cardNum.value = '';
      if (cardExp) cardExp.value = '';
      if (cardCvv) cardCvv.value = '';
    }

    alert('Order placed successfully via ' + paymentMethod + '!');
    renderOrderHistory(); 
  });
}


function renderOrderHistory() {
  const tableBody = document.getElementById("ordersTableBody");
  const tableElement = document.getElementById("ordersTable");
  const emptyMessage = document.getElementById("emptyMessage");
  const clearBtn = document.getElementById("clearHistoryBtn");
  
  if (!tableBody) return; 

  const orders = JSON.parse(localStorage.getItem('orders')) || [];

  if (orders.length === 0) {
    if (tableElement) tableElement.style.display = "none";
    if (clearBtn) clearBtn.style.display = "none"; 
    if (emptyMessage) {
      emptyMessage.innerHTML = `
        <div class="order-history-empty">
          <i class="fas fa-history"></i>
          <p>No orders placed yet.</p>
        </div>`;
    }
    return;
  }

  tableBody.innerHTML = "";
  if (tableElement) tableElement.style.display = "table";
  if (clearBtn) clearBtn.style.display = "flex"; 
  if (emptyMessage) emptyMessage.innerHTML = "";

  [...orders].reverse().forEach(function (order) {
    let itemsSummary = order.items.map(item => `${item.name} (${item.qty}x)`).join(", ");
    
    const displayId = order.orderId ? order.orderId : "SN-" + Math.floor(100000 + Math.random() * 900000);
    const displayPayment = order.paymentMethod ? order.paymentMethod : "Cash";

    const row = document.createElement("tr");
    
    row.innerHTML = `
      <td class="order-id">#${displayId}</td>
      <td class="order-date">${order.date}</td>
      <td class="order-items" title="${itemsSummary}">${itemsSummary}</td>
      <td><span class="payment-badge">${displayPayment}</span></td>
      <td class="order-total">Rs. ${order.total}</td>
    `;
    
    tableBody.appendChild(row);
  });
}

