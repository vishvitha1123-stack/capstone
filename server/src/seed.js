require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const User = require("./models/User");
const Resource = require("./models/Resource");

const sampleResources = [
  {
    title: "Protection from Domestic Violence",
    category: "Rights",
    description: "The Protection of Women from Domestic Violence Act, 2005 lets a woman ask for protection orders, the right to stay in the shared household, and monetary relief. Contact an appropriate local authority for guidance.",
    contactNumber: "181",
    websiteLink: "https://wcd.gov.in"
  },
  {
    title: "Safe Workplace: The POSH Act",
    category: "Rights",
    description: "The Sexual Harassment of Women at Workplace Act, 2013 provides a framework for addressing workplace sexual harassment. Eligible workplaces are required to establish an Internal Committee.",
    contactNumber: "",
    websiteLink: "https://shebox.wcd.gov.in"
  },
  {
    title: "Beti Bachao Beti Padhao",
    category: "Scheme",
    description: "A national campaign launched to improve the welfare, protection and education of girls through awareness and coordination between government departments. Check official sources for current programme details.",
    contactNumber: "",
    websiteLink: "https://wcd.gov.in"
  },
  {
    title: "Pradhan Mantri Matru Vandana Yojana",
    category: "Scheme",
    description: "A maternity benefit scheme for eligible pregnant and breastfeeding women. Eligibility, benefit amounts and application procedures can change, so verify current details on the official government website.",
    contactNumber: "",
    websiteLink: "https://wcd.gov.in"
  },
  {
    title: "Women Helpline 181",
    category: "Helpline",
    description: "The Women Helpline may provide support and referrals for women in distress. Availability and service arrangements can vary by state; verify the current local service details.",
    contactNumber: "181",
    websiteLink: "https://wcd.gov.in"
  },
  {
    title: "Emergency Response: 112",
    category: "Helpline",
    description: "India's single emergency number for police, fire and ambulance assistance. Call 112 when someone is in immediate danger.",
    contactNumber: "112",
    websiteLink: "https://112.gov.in"
  },
  {
    title: "National Commission for Women",
    category: "Organization",
    description: "A statutory body that reviews safeguards for women and handles complaints about violations of women's rights. Visit the official website for current complaint procedures and contact information.",
    contactNumber: "7827170170",
    websiteLink: "https://ncw.gov.in"
  },
  {
    title: "SEWA: Self Employed Women's Association",
    category: "Organization",
    description: "A trade union of women working in the informal economy. It supports members through organizing, training, access to services and collective representation.",
    contactNumber: "",
    websiteLink: "https://www.sewa.org"
  }
];

async function seed() {
  await connectDB();

  const email = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = String(process.env.ADMIN_PASSWORD || "");
  const name = process.env.ADMIN_NAME || "HerSpace Admin";

  if (!email || password.length < 10) {
    throw new Error("Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 10 characters in .env");
  }

  let admin = await User.findOne({ email });
  if (!admin) {
    const hashedPassword = await bcrypt.hash(password, 12);
    admin = await User.create({ name, email, password: hashedPassword, role: "admin" });
    console.log("Admin account created.");
  } else {
    console.log("Admin account already exists; it was not changed.");
  }

  if (await Resource.countDocuments() === 0) {
    await Resource.insertMany(sampleResources);
    console.log("Sample resources inserted.");
  } else {
    console.log("Resources already exist; sample data was not inserted again.");
  }

  await mongoose.disconnect();
  console.log("Seed completed.");
}

seed().catch(async (error) => {
  console.error(error.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
