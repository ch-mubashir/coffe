// Authentication Protection Route
if (localStorage.getItem('isLoggedIn') !== 'true') {
  window.location.href = "POS.html";
}

document.querySelector('.logout-icon').addEventListener('click', function () {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('username');
  window.location.href = "POS.html";
});

// Render Past System Orders History List Data Lookups
function renderOrderHistory() {
  const container = document.getElementById("orders-container") || document.getElementById("orders-list");
  if (!container) return;

  const orders = JSON.parse(localStorage.getItem('orders')) || [];

  if (orders.length === 0) {
    container.innerHTML = `
      <div class="empty-history" style="text-align:center; padding:40px;">
        <i class="fas fa-history" style="font-size: 48px; color: #ccc; margin-bottom:15px;"></i>
        <p>No orders placed yet.</p>
      </div>`;
    return;
  }

  // Build clean, scannable data list table representation output structures
  let html = `
    <table class="orders-table" style="width:100%; border-collapse: collapse; text-align: left; background:#fff; border-radius:8px; overflow:hidden; box-shadow:0 2px 5px rgba(0,0,0,0.05);">
      <thead>
        <tr style="background: #2c3e50; color: #fff;">
          <th style="padding:15px;">Order ID</th>
          <th style="padding:15px;">Date & Time</th>
          <th style="padding:15px;">Items Details</th>
          <th style="padding:15px;">Payment Type</th>
          <th style="padding:15px;">Total Price</th>
        </tr>
      </thead>
      <tbody>
  `;

  orders.reverse().forEach(function (order) {
    // Compile summary string lines representation for the inner nested arrays items list columns
    let itemsSummary = order.items.map(item => `${item.name} (${item.qty}x)`).join(", ");
    const fallbackId = order.orderId ? order.orderId : "N/A";
    const fallbackPayment = order.paymentMethod ? order.paymentMethod : "Cash";

    html += `
      <tr style="border-bottom: 1px solid #eee;">
        <td style="padding:15px; font-weight:bold; color:#e67e22;">#${fallbackId}</td>
        <td style="padding:15px; color:#555;">${order.date}</td>
        <td style="padding:15px; color:#333; max-width:300px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${itemsSummary}">${itemsSummary}</td>
        <td style="padding:15px;"><span style="background:#e1f5fe; color:#0288d1; padding:4px 8px; border-radius:4px; font-size:13px; font-weight:bold;">${fallbackPayment}</span></td>
        <td style="padding:15px; font-weight:bold; color:#27ae60;">Rs. ${order.total}</td>
      </tr>
    `;
  });

  html += `</tbody></table>`;
  container.innerHTML = html;
}

// Fire render on page visibility mount state initialization run
document.addEventListener("DOMContentLoaded", renderOrderHistory);
