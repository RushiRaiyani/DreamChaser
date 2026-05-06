const jwt = require("jsonwebtoken");
const User = require("../models/user");

const protect = async (req, res, next) => {
    try {
        // Get token from cookies
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({ message: "Not authorized, no token" });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach user to request
        req.user = await User.findById(decoded.userId).select("-password");
        
        if (!req.user) {
            return res.status(401).json({ message: "User not found" });
        }

        // Move to next middleware/controller
        next();

    } catch (error) {
        return res.status(401).json({ message: "Token invalid or expired" });
    }
};

module.exports = protect;
