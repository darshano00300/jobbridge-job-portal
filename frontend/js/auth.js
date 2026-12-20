
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        document.getElementById("registerMessage").textContent =
            "Registration form is valid. Backend connection coming next.";

        document.getElementById("registerMessage").style.color = "green";
    });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        document.getElementById("loginMessage").textContent =
            "Login form is ready. Backend connection coming next.";

        document.getElementById("loginMessage").style.color = "green";
    });
}
