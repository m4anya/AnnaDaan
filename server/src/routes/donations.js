const express = require("express");
const prisma = require("../db");
const { authenticate, authorize } = require("../middleware/auth");
const upload = require("../middleware/upload");
const { expireOverdueDonations } = require("../utils/expiry");

const router = express.Router();

router.get("/", authenticate, async (req, res) => {
  try {
    await expireOverdueDonations();

    const {
      city,
      area,
      foodType,
      diet,
      minQuantity,
      maxHoursLeft,
      verifiedOnly,
      sortBy
    } = req.query;

    const where = {
      status: "available",
      pickupBy: { gt: new Date() }
    };

    if (city && city.trim()) {
      where.city = { contains: city.trim(), mode: "insensitive" };
    }
    if (area && area.trim()) {
      where.area = { contains: area.trim(), mode: "insensitive" };
    }
    if (foodType && foodType !== "all") {
      where.foodType = foodType;
    }
    if (diet && diet !== "all") {
      where.diet = diet;
    }
    if (minQuantity && Number(minQuantity) > 0) {
      where.quantityServings = { gte: Number(minQuantity) };
    }
    if (maxHoursLeft && Number(maxHoursLeft) > 0) {
      const cutoff = new Date(Date.now() + Number(maxHoursLeft) * 60 * 60 * 1000);
      where.pickupBy = { gt: new Date(), lte: cutoff };
    }
    if (verifiedOnly === "true") {
      where.donor = { isVerified: true };
    }

    let orderBy = { createdAt: "desc" };
    if (sortBy === "expiring") {
      orderBy = { pickupBy: "asc" };
    } else if (sortBy === "quantity") {
      orderBy = { quantityServings: "desc" };
    }

    const donations = await prisma.donation.findMany({
      where,
      orderBy,
      include: {
        donor: {
          select: {
            id: true,
            name: true,
            organisationName: true,
            city: true,
            area: true,
            isVerified: true
          }
        }
      }
    });

    return res.json({ donations });
  } catch (err) {
    return res.status(500).json({ error: "Unable to load available donations." });
  }
});

router.get("/mine", authenticate, authorize("donor"), async (req, res) => {
  try {
    await expireOverdueDonations();

    const donations = await prisma.donation.findMany({
      where: { donorId: req.user.id },
      orderBy: { createdAt: "desc" },
      include: {
        claim: {
          include: {
            receiver: {
              select: {
                id: true,
                name: true,
                organisationName: true,
                phone: true,
                city: true,
                area: true,
                isVerified: true
              }
            }
          }
        }
      }
    });

    const summary = {
      total: donations.length,
      available: donations.filter((d) => d.status === "available").length,
      claimed: donations.filter((d) => d.status === "claimed").length,
      collected: donations.filter((d) => d.status === "collected").length,
      expired: donations.filter((d) => d.status === "expired").length,
      cancelled: donations.filter((d) => d.status === "cancelled").length,
      mealsShared: donations
        .filter((d) => d.status === "collected")
        .reduce((sum, d) => sum + d.quantityServings, 0)
    };

    return res.json({ donations, summary });
  } catch (err) {
    return res.status(500).json({ error: "Unable to load your donations." });
  }
});

router.get("/:id", authenticate, async (req, res) => {
  try {
    await expireOverdueDonations();

    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid donation identifier." });
    }

    const donation = await prisma.donation.findUnique({
      where: { id },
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
        },
        claim: {
          include: {
            receiver: {
              select: {
                id: true,
                name: true,
                organisationName: true,
                phone: true,
                isVerified: true
              }
            }
          }
        }
      }
    });

    if (!donation) {
      return res.status(404).json({ error: "Donation not found." });
    }

    const isOwner = donation.donorId === req.user.id;
    const isClaimer = donation.claim && donation.claim.receiverId === req.user.id;
    const isAdmin = req.user.role === "admin";
    const revealContact = isOwner || isClaimer || isAdmin;

    const responseData = {
      ...donation,
      pickupAddress: revealContact ? donation.pickupAddress : null,
      donor: {
        id: donation.donor.id,
        name: donation.donor.name,
        organisationName: donation.donor.organisationName,
        city: donation.donor.city,
        area: donation.donor.area,
        isVerified: donation.donor.isVerified,
        phone: revealContact ? donation.donor.phone : null,
        address: revealContact ? donation.donor.address : null
      }
    };

    return res.json({ donation: responseData });
  } catch (err) {
    return res.status(500).json({ error: "Unable to load donation details." });
  }
});

router.post("/", authenticate, authorize("donor"), upload.single("image"), async (req, res) => {
  try {
    const {
      title,
      description,
      foodType,
      diet,
      quantityServings,
      pickupAddress,
      city,
      area,
      preparedAt,
      pickupBy
    } = req.body;

    if (!title || !description || !foodType || !diet || !quantityServings || !pickupAddress || !city || !area || !preparedAt || !pickupBy) {
      return res.status(400).json({ error: "All donation fields are required." });
    }

    const qty = Number(quantityServings);
    if (Number.isNaN(qty) || qty < 1) {
      return res.status(400).json({ error: "Quantity must be at least 1 serving." });
    }

    const preparedDate = new Date(preparedAt);
    const pickupDate = new Date(pickupBy);
    if (Number.isNaN(preparedDate.getTime()) || Number.isNaN(pickupDate.getTime())) {
      return res.status(400).json({ error: "Please provide valid preparation and pickup times." });
    }
    if (pickupDate <= new Date()) {
      return res.status(400).json({ error: "Pickup time must be in the future." });
    }

    const imageUrl = req.file ? "/uploads/" + req.file.filename : null;

    const donation = await prisma.donation.create({
      data: {
        donorId: req.user.id,
        title: title.trim(),
        description: description.trim(),
        foodType,
        diet,
        quantityServings: qty,
        pickupAddress: pickupAddress.trim(),
        city: city.trim(),
        area: area.trim(),
        preparedAt: preparedDate,
        pickupBy: pickupDate,
        imageUrl,
        status: "available"
      }
    });

    return res.status(201).json({ donation });
  } catch (err) {
    return res.status(500).json({ error: "Unable to create donation." });
  }
});

router.put("/:id", authenticate, authorize("donor"), upload.single("image"), async (req, res) => {
  try {
    await expireOverdueDonations();

    const id = Number(req.params.id);
    const existing = await prisma.donation.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Donation not found." });
    }
    if (existing.donorId !== req.user.id) {
      return res.status(403).json({ error: "You can only edit your own donations." });
    }
    if (existing.status !== "available") {
      return res.status(400).json({ error: "Only available donations can be edited." });
    }

    const {
      title,
      description,
      foodType,
      diet,
      quantityServings,
      pickupAddress,
      city,
      area,
      preparedAt,
      pickupBy
    } = req.body;

    const data = {};
    if (title) data.title = title.trim();
    if (description) data.description = description.trim();
    if (foodType) data.foodType = foodType;
    if (diet) data.diet = diet;
    if (quantityServings) {
      const qty = Number(quantityServings);
      if (Number.isNaN(qty) || qty < 1) {
        return res.status(400).json({ error: "Quantity must be at least 1 serving." });
      }
      data.quantityServings = qty;
    }
    if (pickupAddress) data.pickupAddress = pickupAddress.trim();
    if (city) data.city = city.trim();
    if (area) data.area = area.trim();
    if (preparedAt) data.preparedAt = new Date(preparedAt);
    if (pickupBy) {
      const nextPickup = new Date(pickupBy);
      if (nextPickup <= new Date()) {
        return res.status(400).json({ error: "Pickup time must be in the future." });
      }
      data.pickupBy = nextPickup;
    }
    if (req.file) {
      data.imageUrl = "/uploads/" + req.file.filename;
    }

    const updated = await prisma.donation.update({
      where: { id },
      data
    });

    return res.json({ donation: updated });
  } catch (err) {
    return res.status(500).json({ error: "Unable to update donation." });
  }
});

router.patch("/:id/cancel", authenticate, authorize("donor"), async (req, res) => {
  try {
    await expireOverdueDonations();

    const id = Number(req.params.id);
    const existing = await prisma.donation.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Donation not found." });
    }
    if (existing.donorId !== req.user.id) {
      return res.status(403).json({ error: "You can only cancel your own donations." });
    }
    if (!["available", "claimed"].includes(existing.status)) {
      return res.status(400).json({ error: "This donation can no longer be cancelled." });
    }

    const updated = await prisma.donation.update({
      where: { id },
      data: { status: "cancelled" }
    });

    return res.json({ donation: updated });
  } catch (err) {
    return res.status(500).json({ error: "Unable to cancel donation." });
  }
});

module.exports = router;
