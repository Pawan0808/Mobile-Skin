document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("login-form");

    if (loginForm) {
        loginForm.addEventListener("submit", async function (event) {
            event.preventDefault(); // Prevent default form submission

            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();

            if (!email || !password) {
                alert("❌ Please enter both email and password!");
                return;
            }

            try {
                const response = await fetch("http://localhost:4001/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password }) // Ensure correct JSON format
                });

                if (!response.ok) {
                    throw new Error("Invalid credentials! Please try again.");
                }

                const data = await response.json();

                if (data.success) {
                    alert("✅ Login Successful!");
                    
                    // 🔹 Store user securely (Use sessionStorage)
                    sessionStorage.setItem("user", JSON.stringify(data.user));

                    // 🔹 Redirect based on role
                    if (data.user.role === "admin") {
                        window.location.href = "admin-dashboard.html";
                    } else {
                        window.location.href = "index.html";
                    }
                } else {
                    alert(data.message || "❌ Login Failed. Please try again.");
                }
            } catch (error) {
                console.error("Error:", error);
                alert("❌ Network issue or incorrect credentials. Try again.");
            }
        });
    }
});
