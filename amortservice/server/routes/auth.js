import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// --- Регистрация ---
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const candidate = await User.findOne({ email });
    if (candidate) return res.status(400).json({ message: "Такой email уже зарегистрирован" });

    const hashedPass = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPass });
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.json({ message: "Регистрация успешна", token, name: user.name });
  } catch (err) {
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

// --- Вход ---
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Пользователь не найден" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Неверный пароль" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.json({ message: "Вход успешен", token, name: user.name });
  } catch (err) {
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

export default router;
