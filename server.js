require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const projectRoutes = require("./routes/projects");
const contactRoutes = require("./routes/contact");

const app = express();

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL })); // allow only our frontend
app.use(express.json());                           // read JSON request bodies

// Routes
app.get("/", (req, res) => res.send("Portfolio API is running"));
app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);

// Connect to the database first, then start the server
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log("Server running on port " + PORT));
  })
  .catch((err) => console.log("MongoDB connection failed:", err.message));
