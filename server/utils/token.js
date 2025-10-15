const jwt = require("jsonwebtoken");

// Use a fallback secret in development to prevent crashes if env is missing
const JWT_SECRET = process.env.JWT_SECRET || "dev_super_secret_change_me";

const createToken = (_id) => {
    return jwt.sign({ _id }, JWT_SECRET, {
        expiresIn: "3d", // token expires in 3 days to improve security
    });
};

module.exports = createToken