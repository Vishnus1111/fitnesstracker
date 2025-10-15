require("dotenv").config();
require("../db/connection");
const User = require("../models/userModel");

(async () => {
  try {
    const email = "demo@fitnesstracker.dev";
    const password = "demo1234";

    const existing = await User.findOne({ email });
    if (existing) {
      console.log(`User already exists: ${email}`);
    } else {
      await User.signup(email, password);
      console.log(`Seeded user: ${email} | password: ${password}`);
    }
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err?.message || err);
    process.exit(1);
  }
})();
