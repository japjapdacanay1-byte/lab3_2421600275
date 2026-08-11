const username = localStorage.getItem("username");

const welcomeMessage = document.getElementById("welcomeMessage");

if (username) {
    welcomeMessage.textContent = "Welcome, " + username + "!";
} else {
    welcomeMessage.textContent = "Welcome!";
}


// Logout
document.getElementById("logoutButton").addEventListener("click", function () {

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");

    window.location.href = "index.html";

});