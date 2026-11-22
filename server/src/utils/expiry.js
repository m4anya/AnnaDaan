const prisma = require("../db");

async function expireOverdueDonations() {
  const now = new Date();
  await prisma.donation.updateMany({
    where: {
      status: { in: ["available", "claimed"] },
      pickupBy: { lt: now }
    },
    data: {
      status: "expired"
    }
  });
}

module.exports = { expireOverdueDonations };
