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

  // Empty State Logic
  if (orders.length === 0) {
    if (tableElement) tableElement.style.display = "none";
    if (clearBtn) clearBtn.style.display = "none"; 
    
    if (emptyMessage) {
      emptyMessage.style.display = "block"; // Explicitly reveal the container text block
      emptyMessage.innerHTML = `
        <div class="order-history-empty" style="text-align: center;">
          <i class="fas fa-history" style="font-size: 2em; color: #bdc3c7; margin-bottom: 10px; display: block;"></i>
          <p class="no-orders-text" style="margin: 0; font-weight: 500;">No orders placed yet</p>
        </div>`;
    }
    return;
  }

  // Active History Presentation Grid Logic
  tableBody.innerHTML = "";
  if (tableElement) tableElement.style.display = "table";
  if (clearBtn) clearBtn.style.display = "block"; // Fixed the redundant table visibility assignment bug
  
  if (emptyMessage) {
    emptyMessage.innerHTML = "";
    emptyMessage.style.display = "none"; // Hide empty container framework to save clean borders layout
  }

  // Injecting grid data collection sets
  [...orders].reverse().forEach(function (order) {
    let itemsSummary = order.items.map(item => `${item.name} (${item.qty}x)`).join(", ");
    
    const displayId = order.orderId ? order.orderId : "SN-" + Math.floor(100000 + Math.random() * 900000);
    const displayPayment = order.paymentMethod ? order.paymentMethod : "Cash";

    const row = document.createElement("tr");
    
    // Explicit padding overrides matching your updated HTML inline style constraints
    row.innerHTML = `
      <td class="order-id" style="padding: 16px;">#${displayId}</td>
      <td class="order-date" style="padding: 16px;">${order.date}</td>
      <td class="order-items" style="padding: 16px;" title="${itemsSummary}">${itemsSummary}</td>
      <td style="padding: 16px;"><span class="payment-badge">${displayPayment}</span></td>
      <td class="order-total" style="padding: 16px; font-weight: bold; color: #2c3e50;">Rs. ${order.total}</td>
    `;
    
    tableBody.appendChild(row);
  });
}
// Function to bind event listeners for checkout and payment modal//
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
