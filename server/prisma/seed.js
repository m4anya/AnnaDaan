require("dotenv").config();
const bcrypt = require("bcryptjs");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Demo@123", 10);
  const adminHash = await bcrypt.hash("Admin@123", 10);

  await prisma.claim.deleteMany();
  await prisma.donation.deleteMany();
  await prisma.user.deleteMany();

  await prisma.user.create({
    data: {
      name: "Anushka Singh Jaat",
      email: "admin@annadaan.org",
      passwordHash: adminHash,
      role: "admin",
      organisationName: "AnnaDaan Platform Team",
      phone: "9811000001",
      city: "New Delhi",
      area: "Kashmere Gate",
      address: "IGDTUW Campus, Kashmere Gate, New Delhi",
      isVerified: true,
      isActive: true
    }
  });

  const donor1 = await prisma.user.create({
    data: {
      name: "Rajesh Sharma",
      email: "donor@annadaan.org",
      passwordHash,
      role: "donor",
      organisationName: "Saffron Spice Kitchen",
      phone: "9811223344",
      city: "New Delhi",
      area: "Connaught Place",
      address: "Block M 42, Outer Circle, Connaught Place, New Delhi",
      isVerified: true,
      isActive: true
    }
  });

  const donor2 = await prisma.user.create({
    data: {
      name: "Meera Nair",
      email: "bakery@annadaan.org",
      passwordHash,
      role: "donor",
      organisationName: "Golden Crumb Bakery",
      phone: "9811334455",
      city: "New Delhi",
      area: "Saket",
      address: "Shop 14, District Centre, Saket, New Delhi",
      isVerified: true,
      isActive: true
    }
  });

  const donor3 = await prisma.user.create({
    data: {
      name: "Vikram Malhotra",
      email: "caterers@annadaan.org",
      passwordHash,
      role: "donor",
      organisationName: "Royal Banquets and Caterers",
      phone: "9811445566",
      city: "Noida",
      area: "Sector 18",
      address: "Plot 8, Commercial Complex, Sector 18, Noida",
      isVerified: false,
      isActive: true
    }
  });

  const receiver1 = await prisma.user.create({
    data: {
      name: "Sunita Verma",
      email: "receiver@annadaan.org",
      passwordHash,
      role: "receiver",
      organisationName: "Asha Kiran Shelter Home",
      phone: "9811556677",
      city: "New Delhi",
      area: "Lajpat Nagar",
      address: "House 29, Central Market Road, Lajpat Nagar 2, New Delhi",
      isVerified: true,
      isActive: true
    }
  });

  const receiver2 = await prisma.user.create({
    data: {
      name: "Deepak Joshi",
      email: "sewa@annadaan.org",
      passwordHash,
      role: "receiver",
      organisationName: "Jan Sewa Community Kitchen",
      phone: "9811667788",
      city: "New Delhi",
      area: "Dwarka",
      address: "Sector 10 Community Hall, Dwarka, New Delhi",
      isVerified: true,
      isActive: true
    }
  });

  await prisma.user.create({
    data: {
      name: "Kavita Rao",
      email: "newngo@annadaan.org",
      passwordHash,
      role: "receiver",
      organisationName: "Nayi Roshni Bal Ashram",
      phone: "9811778899",
      city: "Gurugram",
      area: "DLF Phase 2",
      address: "Lane 4, M Block, DLF Phase 2, Gurugram",
      isVerified: false,
      isActive: true
    }
  });

  const now = Date.now();
  const hour = 60 * 60 * 1000;

  await prisma.donation.create({
    data: {
      donorId: donor1.id,
      title: "Fresh Dal Makhani, Jeera Rice and Roti Trays",
      description: "Clean stainless steel catering trays from our afternoon corporate buffet. Sealed while hot and stored properly.",
      foodType: "cooked_meals",
      diet: "veg",
      quantityServings: 45,
      pickupAddress: "Block M 42, Outer Circle, Connaught Place, New Delhi",
      city: "New Delhi",
      area: "Connaught Place",
      preparedAt: new Date(now - 2 * hour),
      pickupBy: new Date(now + 6 * hour),
      imageUrl: "/uploads/sample-meals.png",
      status: "available"
    }
  });

  await prisma.donation.create({
    data: {
      donorId: donor2.id,
      title: "Assorted Whole Wheat Loaves, Pav Buns and Muffins",
      description: "Freshly baked today morning. Unsold retail batch packed cleanly in food grade cartons.",
      foodType: "bakery_items",
      diet: "veg",
      quantityServings: 35,
      pickupAddress: "Shop 14, District Centre, Saket, New Delhi",
      city: "New Delhi",
      area: "Saket",
      preparedAt: new Date(now - 3 * hour),
      pickupBy: new Date(now + 10 * hour),
      imageUrl: "/uploads/sample-bakery.png",
      status: "available"
    }
  });

  await prisma.donation.create({
    data: {
      donorId: donor3.id,
      title: "Fresh Seasonal Vegetables and Fruit Crates",
      description: "Surplus tomatoes, spinach, okra, and ripe mangoes left after weekend event prep. Uncut and washed.",
      foodType: "fruits_vegetables",
      diet: "veg",
      quantityServings: 60,
      pickupAddress: "Plot 8, Commercial Complex, Sector 18, Noida",
      city: "Noida",
      area: "Sector 18",
      preparedAt: new Date(now - 1 * hour),
      pickupBy: new Date(now + 14 * hour),
      imageUrl: "/uploads/sample-produce.png",
      status: "available"
    }
  });

  const claimedDonation = await prisma.donation.create({
    data: {
      donorId: donor1.id,
      title: "Paneer Butter Masala and Pulao Family Packs",
      description: "Packed in 25 hygienic takeaway boxes after lunch service.",
      foodType: "cooked_meals",
      diet: "veg",
      quantityServings: 25,
      pickupAddress: "Block M 42, Outer Circle, Connaught Place, New Delhi",
      city: "New Delhi",
      area: "Connaught Place",
      preparedAt: new Date(now - 1 * hour),
      pickupBy: new Date(now + 5 * hour),
      imageUrl: "/uploads/sample-meals.png",
      status: "claimed"
    }
  });

  await prisma.claim.create({
    data: {
      donationId: claimedDonation.id,
      receiverId: receiver1.id,
      claimedAt: new Date(now - 30 * 60 * 1000)
    }
  });

  const collected1 = await prisma.donation.create({
    data: {
      donorId: donor1.id,
      title: "Rajma Chawal and Mixed Vegetable Thali Trays",
      description: "Evening banquet surplus collected promptly for shelter dinner.",
      foodType: "cooked_meals",
      diet: "veg",
      quantityServings: 80,
      pickupAddress: "Block M 42, Outer Circle, Connaught Place, New Delhi",
      city: "New Delhi",
      area: "Connaught Place",
      preparedAt: new Date(now - 28 * hour),
      pickupBy: new Date(now - 22 * hour),
      imageUrl: "/uploads/sample-meals.png",
      status: "collected"
    }
  });

  await prisma.claim.create({
    data: {
      donationId: collected1.id,
      receiverId: receiver1.id,
      claimedAt: new Date(now - 26 * hour),
      collectedAt: new Date(now - 24 * hour)
    }
  });

  const collected2 = await prisma.donation.create({
    data: {
      donorId: donor2.id,
      title: "Packaged Sandwich Boxes and Multigrain Buns",
      description: "Sealed snack boxes from a conference catering order.",
      foodType: "packaged_food",
      diet: "veg",
      quantityServings: 50,
      pickupAddress: "Shop 14, District Centre, Saket, New Delhi",
      city: "New Delhi",
      area: "Saket",
      preparedAt: new Date(now - 50 * hour),
      pickupBy: new Date(now - 44 * hour),
      imageUrl: "/uploads/sample-bakery.png",
      status: "collected"
    }
  });

  await prisma.claim.create({
    data: {
      donationId: collected2.id,
      receiverId: receiver2.id,
      claimedAt: new Date(now - 48 * hour),
      collectedAt: new Date(now - 46 * hour)
    }
  });

  console.log("AnnaDaan database seeded successfully with Delhi NCR demo data.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
