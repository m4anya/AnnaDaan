const express = require("express");
const prisma = require("../db");
const { expireOverdueDonations } = require("../utils/expiry");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    await expireOverdueDonations();

    const [mealsAgg, completedDonations, activeDonors, activeReceivers, availableNow] = await Promise.all([
      prisma.donation.aggregate({
        where: { status: "collected" },
        _sum: { quantityServings: true }
      }),
      prisma.donation.count({ where: { status: "collected" } }),
      prisma.user.count({ where: { role: "donor", isActive: true } }),
      prisma.user.count({ where: { role: "receiver", isActive: true } }),
      prisma.donation.count({ where: { status: "available" } })
    ]);

    return res.json({
      mealsShared: mealsAgg._sum.quantityServings || 0,
      completedDonations,
      activeDonors,
      activeReceivers,
      availableNow
    });
  } catch (err) {
    return res.status(500).json({ error: "Unable to load platform statistics." });
  }
});

module.exports = router;
