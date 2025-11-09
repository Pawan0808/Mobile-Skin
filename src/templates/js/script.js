// Function to switch to the login form
function showLogin() {
    document.getElementById('signup-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
}

// Function to switch to the signup form
function showSignup() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('signup-form').style.display = 'block';
}

// Function to handle signup
function signup() {
    const username = document.getElementById('signup-username').value;
    const password = document.getElementById('signup-password').value;

    if (username && password) {
        // Save user data to local storage
        localStorage.setItem(username, password);
        alert('Signup successful! Please login.');
        showLogin();
    } else {
        alert('Please fill in all fields.');
    }
}

// Function to handle login
function login() {
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    // Retrieve stored password from local storage
    const storedPassword = localStorage.getItem(username);

    if (storedPassword === password) {
        alert('Login successful!');
        // Redirect or perform other actions after login
    } else {
        alert('Invalid username or password.');
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const userData = JSON.parse(sessionStorage.getItem("user")); // 🔹 Get user data from sessionStorage
    const profileMenu = document.getElementById("profile-menu");
    const authButtons = document.getElementById("auth-buttons");
    const profileImg = document.getElementById("profile-img");
    const profileName = document.getElementById("profile-name");

    if (userData) {
        // 🔹 Show Profile Dropdown
        profileMenu.style.display = "block";
        authButtons.style.display = "none"; // Hide login/signup

        // 🔹 Set User Info
        profileName.textContent = userData.name;
        profileImg.src = userData.profilePic || "images/default-profile.png"; // Default profile pic

        // 🔹 Logout Event
        document.getElementById("logout-btn").addEventListener("click", function () {
            sessionStorage.removeItem("user"); // Clear session
            window.location.href = "index.html"; // Reload page
        });
    } else {
        // 🔹 Show Login/Signup
        profileMenu.style.display = "none";
        authButtons.style.display = "block";
    }
});
