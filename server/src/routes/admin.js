const express = require("express");
const prisma = require("../db");
const { authenticate, authorize } = require("../middleware/auth");
const { expireOverdueDonations } = require("../utils/expiry");

const router = express.Router();

router.use(authenticate, authorize("admin"));

router.get("/dashboard", async (req, res) => {
  try {
    await expireOverdueDonations();

    const [
      totalUsers,
      activeDonors,
      activeReceivers,
      pendingVerifications,
      totalDonations,
      availableDonations,
      claimedDonations,
      collectedDonations,
      mealsAgg
    ] = await Promise.all([
      prisma.user.count({ where: { role: { not: "admin" } } }),
      prisma.user.count({ where: { role: "donor", isActive: true } }),
      prisma.user.count({ where: { role: "receiver", isActive: true } }),
      prisma.user.findMany({
        where: { role: { not: "admin" }, isVerified: false, isActive: true },
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          organisationName: true,
          phone: true,
          city: true,
          area: true,
          createdAt: true
        }
      }),
      prisma.donation.count(),
      prisma.donation.count({ where: { status: "available" } }),
      prisma.donation.count({ where: { status: "claimed" } }),
      prisma.donation.count({ where: { status: "collected" } }),
      prisma.donation.aggregate({
        where: { status: "collected" },
        _sum: { quantityServings: true }
      })
    ]);

    return res.json({
      stats: {
        totalUsers,
        activeDonors,
        activeReceivers,
        pendingCount: pendingVerifications.length,
        totalDonations,
        availableDonations,
        claimedDonations,
        collectedDonations,
        mealsShared: mealsAgg._sum.quantityServings || 0
      },
      pendingVerifications
    });
  } catch (err) {
    return res.status(500).json({ error: "Unable to load admin dashboard." });
  }
});

router.get("/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      where: { role: { not: "admin" } },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        organisationName: true,
        phone: true,
        city: true,
        area: true,
        address: true,
        isVerified: true,
        isActive: true,
        createdAt: true
      }
    });

    return res.json({ users });
  } catch (err) {
    return res.status(500).json({ error: "Unable to load users." });
  }
});

router.patch("/users/:id/verify", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { isVerified } = req.body;

    const user = await prisma.user.update({
      where: { id },
      data: { isVerified: Boolean(isVerified) },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        organisationName: true,
        isVerified: true,
        isActive: true
      }
    });

    return res.json({ user });
  } catch (err) {
    return res.status(500).json({ error: "Unable to update verification status." });
  }
});

router.patch("/users/:id/status", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { isActive } = req.body;

    const user = await prisma.user.update({
      where: { id },
      data: { isActive: Boolean(isActive) },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        organisationName: true,
        isVerified: true,
        isActive: true
      }
    });

    return res.json({ user });
  } catch (err) {
    return res.status(500).json({ error: "Unable to update account status." });
  }
});

router.get("/donations", async (req, res) => {
  try {
    await expireOverdueDonations();

    const donations = await prisma.donation.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        donor: {
          select: {
            id: true,
            name: true,
            organisationName: true,
            isVerified: true
          }
        },
        claim: {
          include: {
            receiver: {
              select: {
                id: true,
                organisationName: true
              }
            }
          }
        }
      }
    });

    return res.json({ donations });
  } catch (err) {
    return res.status(500).json({ error: "Unable to load donations." });
  }
});

router.patch("/donations/:id/remove", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const donation = await prisma.donation.update({
      where: { id },
      data: { status: "cancelled" }
    });

    return res.json({ donation });
  } catch (err) {
    return res.status(500).json({ error: "Unable to remove donation." });
  }
});

module.exports = router;
