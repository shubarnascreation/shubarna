function updateDateTime() {
  var clock = document.getElementById("date-time");
  if (!clock) {
    return;
  }

  var now = new Date();
  clock.textContent = now.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "long",
    year: "numeric"
  }) + " | " + now.toLocaleTimeString();
}

updateDateTime();
setInterval(updateDateTime, 1000);

var loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var username = document.getElementById("username").value.trim();
    var password = document.getElementById("password").value;

    if (username === "" || password === "") {
      alert("Please enter username and password.");
      return;
    }

    alert("Login successful for " + username + ".");
  });
}
