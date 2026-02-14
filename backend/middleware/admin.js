const { Admin } = require("../db");

function adminMiddleware(req, res, next) {
  const username = req.headers.username;
  const password = req.headers.password;

  if (!username || !password) {
    return res.status(401).json({ msg: "Missing credentials" });
  }

  Admin.findOne({ username, password })
    .then((admin) => {
      if (admin) next();
      else res.status(403).json({ msg: "Invalid admin credentials" });
    })
    .catch((err) => {
      console.error("Admin auth error:", err);
      res.status(500).json({ msg: "Authentication failed" });
    });
}

module.exports = adminMiddleware;
