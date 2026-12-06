
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("registerName").value;
        const email = document.getElementById("registerEmail").value;
        const password = document.getElementById("registerPassword").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const userExists = users.find(function(user) {
            return user.email === email;
        });

        if (userExists) {
            alert("ეს მომხმარებელი უკვე არსებობს!");
            return;
        }

        const newUser = {
            name: name,
            email: email,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        alert("რეგისტრაცია წარმატებულია!");
        registerForm.reset();
    });
}

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(function(user) {
            return user.email === email && user.password === password;
        });

        if (user) {
            localStorage.setItem("loggedInUser", JSON.stringify(user));

            alert("წარმატებით შეხვედით!");
            window.location.href = "index.html";
        } else {
            alert("ელფოსტა ან პაროლი არასწორია!");
        }
    });
}

const userInfo = document.getElementById("userInfo");

const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (loggedInUser && userInfo) {
    userInfo.innerHTML = `
        <p>Welcome, ${loggedInUser.name}!</p>
        <button id="logoutBtn">Logout</button>
    `;

    document.getElementById("logoutBtn").addEventListener("click", function() {
        localStorage.removeItem("loggedInUser");
        window.location.reload();
    });
}
