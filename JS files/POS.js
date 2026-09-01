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
  //it is a simple login form that checks for a specific username and password. If the credentials match, it sets a flag in localStorage to indicate that the user is logged in and redirects them to the welcome page. If the credentials are incorrect, it shows an alert message.
