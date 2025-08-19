const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization');
  console.log("Incoming Auth Header:", token); // 🪵 log 1

  if (!token) return res.status(401).json({ error: 'Access denied. No token provided.' });

  try {
    const actualToken = token.startsWith("Bearer ") ? token.split(" ")[1] : token;
    console.log("Extracted Token:", actualToken); // 🪵 log 2

    const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);
    console.log("Decoded JWT Payload:", decoded); // 🪵 log 3

    req.user = decoded;
    next();
  } catch (err) {
    console.log("JWT Verify Error:", err.message); // 🪵 log 4
    res.status(400).json({ error: 'Invalid token' });
  }
};

module.exports = authMiddleware;
