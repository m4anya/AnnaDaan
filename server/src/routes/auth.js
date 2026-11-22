const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = require("../db");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    organisationName: user.organisationName,
    phone: user.phone,
    city: user.city,
    area: user.area,
    address: user.address,
    isVerified: user.isVerified,
    isActive: user.isActive,
    createdAt: user.createdAt
  };
}

router.post("/register", async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      organisationName,
      phone,
      city,
      area,
      address
    } = req.body;

    if (!name || !email || !password || !role || !organisationName || !phone || !city || !area || !address) {
      return res.status(400).json({ error: "All registration fields are required." });
    }

    if (!["donor", "receiver"].includes(role)) {
      return res.status(400).json({ error: "Role must be either donor or receiver." });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters long." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (existing) {
      return res.status(409).json({ error: "An account with this email already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: normalizedEmail,
        passwordHash,
        role,
        organisationName: organisationName.trim(),
        phone: phone.trim(),
        city: city.trim(),
        area: area.trim(),
        address: address.trim(),
        isVerified: false,
        isActive: true
      }
    });

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (err) {
    return res.status(500).json({ error: "Unable to complete registration right now." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const user = await prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() }
    });

    if (!user) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    if (!user.isActive) {
      return res.status(403).json({ error: "This account has been deactivated by an administrator." });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    return res.status(500).json({ error: "Unable to sign in right now." });
  }
});

router.get("/me", authenticate, async (req, res) => {
  return res.json({ user: req.user });
});

router.put("/profile", authenticate, async (req, res) => {
  try {
    const { name, organisationName, phone, city, area, address } = req.body;
    if (!name || !organisationName || !phone || !city || !area || !address) {
      return res.status(400).json({ error: "All profile fields are required." });
    }

    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        name: name.trim(),
        organisationName: organisationName.trim(),
        phone: phone.trim(),
        city: city.trim(),
        area: area.trim(),
        address: address.trim()
      }
    });

    return res.json({ user: sanitizeUser(updated) });
  } catch (err) {
    return res.status(500).json({ error: "Unable to update profile." });
  }
});

module.exports = router;
