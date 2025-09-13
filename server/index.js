require("dotenv").config();
const express = require('express');
const app = express();
const cors = require('cors');

// Port
const port = process.env.PORT || 4000;

// DB Connection
require("./db/connection");

// Routes
const workoutRoutes = require("./routes/workoutRoutes");
const userRoutes = require("./routes/userRoutes");

// Middlewares
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("API is running...");
});


// Use Routes
app.use("/api/Workouts", workoutRoutes);
app.use("/api/user", userRoutes); // ✅ fixed this line

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
