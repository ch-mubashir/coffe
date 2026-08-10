if (localStorage.getItem("isLoggedIn") === "true") {
  window.location.href = "welcome.html";
}
document
  .getElementById("secureForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    const userField = document.getElementById("username").value;
    const passField = document.getElementById("password").value;
    if (userField === "mubashir" && passField === "password123") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", userField);
      window.location.href = "welcome.html";
    } else {
      alert("Invalid username or password. Please try again.");
    }
  });
