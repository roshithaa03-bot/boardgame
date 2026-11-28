
const API_BASE = "http://localhost:8082/api/auth";

// REGISTER
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const user = {
            name: document.getElementById("registerName").value,
            email: document.getElementById("registerEmail").value,
            password: document.getElementById("registerPassword").value
        };

        const message = document.getElementById("registerMessage");

        try {
            const response = await fetch(`${API_BASE}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(user)
            });

            const result = await response.json();

            if (response.ok) {
                message.textContent = "Registration successful! Please login.";
                message.style.color = "green";
            } else {
                message.textContent = result.message || "Registration failed.";
                message.style.color = "red";
            }
        } catch (error) {
            message.textContent = "Unable to connect to authentication server.";
            message.style.color = "red";
        }
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const user = {
            email: document.getElementById("loginEmail").value,
            password: document.getElementById("loginPassword").value
        };

        const message = document.getElementById("loginMessage");

        try {
            const response = await fetch(`${API_BASE}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(user)
            });

            const result = await response.json();

            if (response.ok) {
                message.textContent = "Login successful!";
                message.style.color = "green";

                setTimeout(() => {
                    window.location.href = "games.html";
                }, 1000);
            } else {
                message.textContent = result.message || "Login failed.";
                message.style.color = "red";
            }
        } catch (error) {
            message.textContent = "Unable to connect to authentication server.";
            message.style.color = "red";
        }
    });
}

// LOGOUT
async function logout() {
    try {
        const response = await fetch(`${API_BASE}/logout`, {
            method: "POST",
            credentials: "include"
        });

        if (response.ok) {
            alert("Logged out successfully!");
            window.location.href = "login.html";
        } else {
            alert("Logout failed.");
        }
    } catch (error) {
        alert("Unable to connect to authentication server.");
    }
}
