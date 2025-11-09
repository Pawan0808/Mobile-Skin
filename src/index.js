const express = require("express");
const app = express();
const path = require("path");
const bcrypt = require("bcrypt");
const session = require("express-session");
const Razorpay = require("razorpay");
const bodyParser = require("body-parser");
const User = require("./mongodb"); // Import MongoDB model
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

// ✅ Check if MONGO_URI is loaded
if (!process.env.MONGO_URI) {
    console.error("❌ Error: MONGO_URI is undefined. Check your .env file.");
    process.exit(1);
}

// ✅ Set up template path
const templatePath = path.join(__dirname, "templates");
app.use(express.static(path.join(__dirname, "templates")));

// 🔹 Middleware
app.use(express.json());  // ✅ Parses JSON request bodies
app.use(express.urlencoded({ extended: true }));  // ✅ Parses form-urlencoded data

// ✅ Set Handlebars as the view engine
app.set("view engine", "html");
app.set("views", templatePath);

// 🔹 Session Management (More Secure)
app.use(session({
    secret: process.env.SESSION_SECRET || "your_secret_key", // Secure key
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, httpOnly: true, maxAge: 24 * 60 * 60 * 1000 } // 1 day expiry
}));

// ✅ Initialize Razorpay
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID, // Your Razorpay API Key
    key_secret: process.env.RAZORPAY_KEY_SECRET // Your Razorpay API Secret
});

// 🔹 Routes
app.get("/login", (req, res) => res.sendFile(path.join(templatePath, "login.html")));
app.get("/signup", (req, res) => res.sendFile(path.join(templatePath, "signup.html")));
app.get("/profile", (req, res) => {
    if (!req.session.user) {
        return res.redirect("/login"); // Redirect if not logged in
    }
    res.send(`<h2>Welcome, ${req.session.user.name}!</h2> <a href="/logout">Logout</a>`);
});

// ✅ Signup Route
app.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user already exists
        if (await User.findOne({ email })) {
            return res.status(400).send("❌ User already exists. Please login.");
        }

        // ✅ Hash password before saving
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser  = new User({ name, email, password: hashedPassword });

        await newUser .save();
        res.redirect("/login"); // Redirect to login page

    } catch (error) {
        console.error("❌ Error during signup:", error);
        res.status(500).send("❌ Internal Server Error");
    }
});

// ✅ Login Route
app.post("/login", async (req, res) => {
    console.log("🔹 Login Request Body:", req.body);

    if (!req.body.email || !req.body.password) {
        return res.status(400).json({ success: false, message: "❌ Email and Password are required." });
    }

    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ success: false, message: "❌ User not found!" });
        }

        // Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: "❌ Incorrect password!" });
        }

        // Store user session
        req.session.user = { name: user.name, email: user.email };

        res.json({ success: true, message: "✅ Login successful!", user: req.session.user });
    } catch (error) {
        console.error("❌ Error during login:", error);
        res.status(500).json({ success: false, message: "❌ Internal Server Error" });
    }
});

// ✅ Logout Route
app.get("/logout", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/login");
    });
});

// ✅ Endpoint to create an order
app.post('/create-order', async (req, res) => {
    const { amount, currency } = req.body; // Corrected line: Removed the extra parenthesis

    const options = {
        amount: amount * 100, // Amount in paise
        currency: currency,
        receipt: 'receipt#1'
    };

    try {
        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (error) {
        console.error("❌ Error creating order:", error);
        res.status(500).send('Error creating order');
    }
});

// ✅ Logout Route
app.get("/logout", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/index");
    });
});

// ✅ Start the server
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
