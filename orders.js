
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
      emptyMessage.innerHTML = `
        <div style="text-align:center; padding:50px; background:#fff; border-radius:8px; box-shadow:0 2px 5px rgba(0,0,0,0.05); font-family: 'Poppins', sans-serif;">
          <i class="fas fa-history" style="font-size: 48px; color: #ccc; margin-bottom:15px;"></i>
          <p style="color:#7f8c8d; font-size:16px; margin:0;">No orders placed yet.</p>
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
    row.style.borderBottom = "1px solid #eee";
    
    row.innerHTML = `
      <td style="padding:15px; font-weight:bold; color:#e67e22;">#${displayId}</td>
      <td style="padding:15px; color:#555; font-size:14px;">${order.date}</td>
      <td style="padding:15px; color:#333; max-width:320px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${itemsSummary}">${itemsSummary}</td>
      <td style="padding:15px;"><span style="background:#e1f5fe; color:#0288d1; padding:4px 8px; border-radius:4px; font-size:12px; font-weight:bold;">${displayPayment}</span></td>
      <td style="padding:15px; font-weight:bold; color:#27ae60;">Rs. ${order.total}</td>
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
      
      const confirmClear = confirm("Are you sure you want to permanently delete all order history? This cannot be undone.");
      
      if (confirmClear) {
        localStorage.removeItem('orders'); // Wipes orders database array collection key
        renderOrderHistory(); // Updates UI immediately without hard reloading the webpage document
      }
    });
  }


  renderOrderHistory();
});
