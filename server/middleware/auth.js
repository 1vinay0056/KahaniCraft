const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ success: false, msg: "No token provided" });

  jwt.verify(token, process.env.JWT_SECRET || "secret123", (err, decoded) => {
    if (err) return res.status(401).json({ success: false, msg: "Invalid token" });

    req.userId = decoded.userId;
    next();
  });
};
