
const userInfo = document.getElementById("userInfo");

function updateUserInfo() {
    if (!userInfo) return;

    const loggedInUser = JSON.parse(
        localStorage.getItem("loggedInUser")
    );

    if (loggedInUser) {
        userInfo.innerHTML = `
            <span>გამარჯობა, ${loggedInUser.name}!</span>
            <button id="logoutBtn">Logout</button>
        `;

        document.getElementById("logoutBtn").addEventListener("click", function () {
            localStorage.removeItem("loggedInUser");
            window.location.reload();
        });
    } else {
        userInfo.innerHTML = `
            <a href="login.html">LOGIN / REGISTER</a>
        `;
    }
}

updateUserInfo();
