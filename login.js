
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(function(user) {
        return user.email === email && user.password === password;
    });

    if (user) {
        localStorage.setItem("loggedInUser", JSON.stringify(user));

        alert("Welcome to GOA Academy!");

        window.location.href = "index.html";
    } else {
        alert("Email ან Password არასწორია!");
    }
});
