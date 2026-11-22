const express = require("express");
const prisma = require("../db");
const { authenticate, authorize } = require("../middleware/auth");
const { expireOverdueDonations } = require("../utils/expiry");

const router = express.Router();

router.get("/mine", authenticate, authorize("receiver"), async (req, res) => {
  try {
    await expireOverdueDonations();

    const claims = await prisma.claim.findMany({
      where: { receiverId: req.user.id },
      orderBy: { claimedAt: "desc" },
      include: {
        donation: {
          include: {
            donor: {
              select: {
                id: true,
                name: true,
                organisationName: true,
                phone: true,
                city: true,
                area: true,
                address: true,
                isVerified: true
              }
            }
          }
        }
      }
    });

    return res.json({ claims });
  } catch (err) {
    return res.status(500).json({ error: "Unable to load your claims." });
  }
});

router.post("/:donationId", authenticate, authorize("receiver"), async (req, res) => {
  try {
    await expireOverdueDonations();

    const donationId = Number(req.params.donationId);
    if (Number.isNaN(donationId)) {
      return res.status(400).json({ error: "Invalid donation identifier." });
    }

    const result = await prisma.$transaction(async (tx) => {
      const donation = await tx.donation.findUnique({
        where: { id: donationId }
      });

      if (!donation) {
        const err = new Error("Donation not found.");
        err.status = 404;
        throw err;
      }

      if (donation.status !== "available" || donation.pickupBy <= new Date()) {
        const err = new Error("This donation is no longer available to claim.");
        err.status = 409;
        throw err;
      }

      const claim = await tx.claim.create({
        data: {
          donationId,
          receiverId: req.user.id
        }
      });

      const updatedDonation = await tx.donation.update({
        where: { id: donationId },
        data: { status: "claimed" },
        include: {
          donor: {
            select: {
              id: true,
              name: true,
              organisationName: true,
              phone: true,
              city: true,
              area: true,
              address: true,
              isVerified: true
            }
          }
        }
      });

      return { claim, donation: updatedDonation };
    });

    return res.status(201).json(result);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ error: "Another organisation has already claimed this donation." });
    }
    if (err.status) {
      return res.status(err.status).json({ error: err.message });
    }
    return res.status(500).json({ error: "Unable to claim donation." });
  }
});

router.patch("/:claimId/collect", authenticate, authorize("receiver"), async (req, res) => {
  try {
    await expireOverdueDonations();

    const claimId = Number(req.params.claimId);
    const claim = await prisma.claim.findUnique({
      where: { id: claimId },
      include: { donation: true }
    });

    if (!claim) {
      return res.status(404).json({ error: "Claim record not found." });
    }
    if (claim.receiverId !== req.user.id) {
      return res.status(403).json({ error: "You can only update your own claims." });
    }
    if (claim.donation.status !== "claimed") {
      return res.status(400).json({ error: "Only active claimed donations can be marked as collected." });
    }

    const result = await prisma.$transaction(async (tx) => {
      const updatedClaim = await tx.claim.update({
        where: { id: claimId },
        data: { collectedAt: new Date() }
      });

      const updatedDonation = await tx.donation.update({
        where: { id: claim.donationId },
        data: { status: "collected" }
      });

      return { claim: updatedClaim, donation: updatedDonation };
    });

    return res.json(result);
  } catch (err) {
    return res.status(500).json({ error: "Unable to mark donation as collected." });
  }
});

router.delete("/:claimId/release", authenticate, authorize("receiver"), async (req, res) => {
  try {
    await expireOverdueDonations();

    const claimId = Number(req.params.claimId);
    const claim = await prisma.claim.findUnique({
      where: { id: claimId },
      include: { donation: true }
    });

    if (!claim) {
      return res.status(404).json({ error: "Claim record not found." });
    }
    if (claim.receiverId !== req.user.id) {
      return res.status(403).json({ error: "You can only release your own claims." });
    }
    if (claim.donation.status !== "claimed") {
      return res.status(400).json({ error: "Only active claims can be released." });
    }

    await prisma.$transaction(async (tx) => {
      await tx.claim.delete({ where: { id: claimId } });
      const nextStatus = claim.donation.pickupBy > new Date() ? "available" : "expired";
      await tx.donation.update({
        where: { id: claim.donationId },
        data: { status: nextStatus }
      });
    });

    return res.json({ message: "Claim released successfully." });
  } catch (err) {
    return res.status(500).json({ error: "Unable to release claim." });
  }
});

module.exports = router;
