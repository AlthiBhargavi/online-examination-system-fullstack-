import db from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const register = (req, res) => {
  const { name, email, password } = req.body;

  const hashed = bcrypt.hashSync(password, 10);

  db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, hashed],
    (err) => {
      if (err) return res.status(400).json({ message: "User already exists" });
      res.json({ message: "Registered successfully" });
    }
  );
};

export const login = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    (err, result) => {
      if (err || result.length === 0)
        return res.status(404).json({ message: "User not found" });

      const user = result[0];

      const valid = bcrypt.compareSync(password, user.password);
      if (!valid) return res.status(401).json({ message: "Wrong password" });

      const token = jwt.sign({ id: user.id }, "secretkey");

      res.json({ message: "Login successful", token });
    }
  );
};
