const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") }); // Load .env from parent folder

const mongoose = require("mongoose");

// Debugging: Print MONGO_URI to check if it is loaded
console.log("MONGO_URI from .env:", process.env.MONGO_URI);

// Check if MONGO_URI is defined
if (!process.env.MONGO_URI) {
    console.error("❌ Error: MONGO_URI is undefined. Check your .env file.");
    process.exit(1);
}

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log("✅ MongoDB connected successfully"))
    .catch(err => console.error("❌ MongoDB connection failed:", err));

// Define Schema for User Login
const LoginSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true, // Trim whitespace
        lowercase: true, // Convert to lowercase
    },
    password: {
        type: String,
        required: true,
        minlength: 6, // Minimum length for password
    }
}, { timestamps: true }); // Automatically add createdAt and updatedAt fields

// Create and Export User Model
const User = mongoose.model("User ", LoginSchema); // Use singular name for model

module.exports = User;