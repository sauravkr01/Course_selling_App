const { User } = require("../db");

function userMiddleware(req, res, next) {
  const username = req.headers.username;
  const password = req.headers.password;

  if (!username || !password) {
    return res.status(401).json({ msg: "Missing credentials" });
  }

  User.findOne({ username, password })
    .then((user) => {
      if (user) next();
      else res.status(403).json({ msg: "Invalid user credentials" });
    })
    .catch((err) => {
      console.error("User auth error:", err);
      res.status(500).json({ msg: "Authentication failed" });
    });
}

module.exports = userMiddleware;
