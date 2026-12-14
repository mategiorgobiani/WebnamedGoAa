const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

const registerTab = document.getElementById("registerTab");
const loginTab = document.getElementById("loginTab");

const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");
const authMessage = document.getElementById("authMessage");

function showMessage(message, success = false) {
    authMessage.textContent = message;
    authMessage.className = success
        ? "message success"
        : "message";
}

registerTab.addEventListener("click", function () {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    formTitle.textContent = "Create account";
    formSubtitle.textContent = "Join GoA Academy!";
    showMessage("");
});

loginTab.addEventListener("click", function () {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    formTitle.textContent = "Welcome back";
    formSubtitle.textContent = "Sign in to your account.";
    showMessage("");
});

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(user => user.email === email)) {
        showMessage("ეს ელფოსტა უკვე რეგისტრირებულია!");
        return;
    }

    const newUser = {
        name,
        email,
        password
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    showMessage("ანგარიში წარმატებით შეიქმნა!", true);

    registerForm.reset();

    setTimeout(() => {
        loginTab.click();
        document.getElementById("loginEmail").value = email;
    }, 1000);
});

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(user =>
        user.email === email && user.password === password
    );

    if (!user) {
        showMessage("ელფოსტა ან პაროლი არასწორია!");
        return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify({
        name: user.name,
        email: user.email
    }));

    showMessage("წარმატებით შეხვედით!", true);

    window.location.href = "index.html";
});
