// KahaniCraft/server/server.js
require('dotenv').config();   // load .env first

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();        // <- app must be created BEFORE using routes

app.use(cors());
app.use(express.json());

// MongoDB connect
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/kahanicraft";
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch((err) => console.error("MongoDB connection error:", err));

// --- Import routes AFTER app is created to avoid "app before initialization" ---
const scriptRoutes = require('./routes/scriptRoutes');
const authRoutes = require('./routes/authRoutes');

app.use('/api/scripts', scriptRoutes);
app.use('/api/auth', authRoutes);

// simple root
app.get('/', (req, res) => res.send('KahaniCraft Server Running...'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
