if (localStorage.getItem('isLoggedIn') !== 'true') {
  window.location.href = "POS.html";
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
      // Clean HTML using the new CSS classes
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
  if (clearBtn) tableElement.style.display = "table"; // Keeps visibility logic consistent
  if (clearBtn) clearBtn.style.display = "flex";
  if (emptyMessage) emptyMessage.innerHTML = "";

  [...orders].reverse().forEach(function (order)
  //mistake 
  {
    let itemsSummary = order.items.map(item => `${item.name} (${item.qty}x)`).join(", ");
    
    const displayId = order.orderId ? order.orderId : "SN-" + Math.floor(100000 + Math.random() * 900000);
    const displayPayment = order.paymentMethod ? order.paymentMethod : "Cash";

    const row = document.createElement("tr");
    
    // Clean innerHTML mapping directly to CSS classes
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

document.addEventListener("DOMContentLoaded", function() {
  const logoutIcon = document.querySelector('.logout-icon');
  if (logoutIcon) {
    logoutIcon.addEventListener('click', function () {
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('username');
      window.location.href = "POS.html";
    });
  }

  const clearBtn = document.getElementById("clearHistoryBtn");
  if (clearBtn) {
    clearBtn.addEventListener("click", function() {
      const confirmClear = confirm("Are you sure you want to permanently delete all order history?");
      if (confirmClear) {
        localStorage.removeItem('orders'); 
        renderOrderHistory(); 
      }
    });
  }

  renderOrderHistory();
});
