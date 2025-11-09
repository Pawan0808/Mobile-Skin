async function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();
        if (data.success) {
            window.location.href = "/index.html";
        } else {
            alert(data.error);
        }
    } catch (error) {
        console.error("Login Error:", error);
    }
}

async function logout() {
    await fetch("/logout", { method: "POST" });
    window.location.href = "/login.html";
}

async function checkUserSession() {
    try {
        const response = await fetch("/profile-data");
        if (!response.ok) throw new Error("Not logged in");

        const user = await response.json();

        // Replace Login/Signup with Profile Dropdown
        document.getElementById("auth-buttons").style.display = "none"; // Hide login/signup
        document.getElementById("profile-menu").style.display = "block"; // Show profile

        // Set user details
        document.getElementById("profile-img").src = user.profilePic || "/images/default-profile.png";
        document.getElementById("profile-name").textContent = user.name;
    } catch (error) {
        console.log("User not logged in.");
    }
}

// Login Function
async function login(event) {
    event.preventDefault();
    
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();
        if (data.success) {
            window.location.href = "/index.html"; // Redirect to homepage
        } else {
            alert(data.error);
        }
    } catch (error) {
        console.error("Login Error:", error);
    }
}

// Logout Function
async function logout() {
    await fetch("/logout", { method: "POST" });
    window.location.href = "/login.html"; // Redirect to login page
}

// Run session check on page load
window.onload = checkUserSession;

// Attach login function to form submission
document.getElementById("login-form")?.addEventListener("submit", login);
document.getElementById("logout-btn")?.addEventListener("click", logout);



document.addEventListener("DOMContentLoaded", function () {
    const profileMenu = document.getElementById("profile-menu");
    const authButtons = document.getElementById("auth-buttons");
    const profileImg = document.getElementById("profile-img");
    const profileName = document.getElementById("profile-name");

    // Check if user is logged in (Modify according to your authentication system)
    const user = JSON.parse(localStorage.getItem("user")); // Example storage method

    if (user) {
        profileMenu.style.display = "block";  // Show profile dropdown
        authButtons.style.display = "none";   // Hide login/signup buttons
        profileName.textContent = user.name;  // Set user name
        profileImg.src = user.profilePic || "default-profile.png"; // Set profile image
    } else {
        profileMenu.style.display = "none";  // Hide profile dropdown
        authButtons.style.display = "block"; // Show login/signup buttons
    }

    // Logout functionality
    document.getElementById("logout-btn").addEventListener("click", function () {
        localStorage.removeItem("user"); // Clear stored user data
        window.location.href = "index.html"; // Redirect to home page
    });
});
