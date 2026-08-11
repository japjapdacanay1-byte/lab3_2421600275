document.getElementById("loginButton").addEventListener("click", function () {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const rememberMe = document.getElementById("rememberMe").checked;
    const message = document.getElementById("loginMessage");

    // Demo login credentials
    const correctUsername = "admin";
    const correctPassword = "password123";

    if (username === correctUsername && password === correctPassword) {

        // Save login status
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("username", username);

        if (rememberMe) {
            localStorage.setItem("rememberMe", "true");
        }

        message.innerHTML =
            '<div class="alert alert-success">Login successful!</div>';

        setTimeout(function () {
            window.location.href = "dashboard.html";
        }, 1000);

    } else {

        message.innerHTML =
            '<div class="alert alert-danger">Invalid username or password.</div>';
    }

});