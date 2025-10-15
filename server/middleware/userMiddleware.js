// Import jwt library to verify the token
const jwt = require("jsonwebtoken");

// Import User model to fetch user data from DB
const User = require("../models/userModel");

const authUser = async (req, res, next) => {
  // Extract the 'Authorization' header from the request
  const { authorization } = req.headers;

  // If the header is missing, reject the request
  if (!authorization) {
    return res.status(401).json({ error: "Auth token required!" });
  }

  // Split the header: "Bearer <token>" → get the token part only
  const token = authorization.split(" ")[1];

  try {
    // Verify the token using your JWT secret and extract the payload (_id)
    const JWT_SECRET = process.env.JWT_SECRET || "dev_super_secret_change_me";
    const { _id } = jwt.verify(token, JWT_SECRET);

    // Use the _id from token to find the corresponding user in the database
    // `.select("_id")` ensures only the _id field is returned (secure)
    const user = await User.findById(_id).select("_id");

    // If no user is found for the given ID, reject the request
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    // Attach the authenticated user to the request object for use in controllers
    req.user = user;

    // Call next() to pass control to the next middleware or route handler
    next();

  } catch (error) {
    // If token is invalid or expired, send unauthorized error
    return res.status(401).json({ error: "Request is not authorized" });
  }
};

module.exports = authUser;
