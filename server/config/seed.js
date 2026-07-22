// Run with: npm run seed
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./db");
const User = require("../models/User");
const Project = require("../models/Project");

const projectsData = [
  {
    title: "ProConnect - Trusted Home Service Booking Platform",
    description:
      "A full-stack platform connecting clients with verified service professionals. Implemented role-based modules for Clients, Workers, and Administrators, with worker verification and admin approval workflows for trusted onboarding. Designed REST APIs and MongoDB schemas for bookings, ratings, and user management, and integrated a review system linked to completed bookings to prevent fake feedback.",
    techStack: ["Node.js", "Express.js", "MongoDB", "REST API", "HTML5", "CSS3", "JavaScript"],
    githubLink: "https://github.com/thangarajmuthu2",
    liveLink: "",
    duration: "Jan 2024 - Mar 2024",
    featured: true,
    order: 1,
  },
  {
    title: "Movie Recommendation System",
    description:
      "A full-stack movie recommendation application built using React and Node.js. Stored user profiles and movie information using MongoDB, built REST APIs for search, recommendations, and user management, tested API endpoints using Postman, and followed MVC architecture.",
    techStack: ["React.js", "Node.js", "MongoDB", "REST API"],
    githubLink: "https://github.com/thangarajmuthu2",
    liveLink: "",
    duration: "",
    featured: true,
    order: 2,
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A responsive portfolio website built using React.js with component-based design and smooth navigation, showcasing skills, projects, and experience.",
    techStack: ["React.js", "JavaScript", "CSS3", "HTML5"],
    githubLink: "https://github.com/thangarajmuthu2",
    liveLink: "",
    duration: "",
    featured: false,
    order: 3,
  },
];

const seedData = async () => {
  try {
    await connectDB();

    // Seed Admin User
    const existingAdmin = await User.findOne({ email: process.env.ADMIN_EMAIL });

    if (!existingAdmin) {
      await User.create({
        name: process.env.ADMIN_NAME || "Admin",
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
        role: "admin",
      });
      console.log("✅ Admin user created successfully");
      console.log(`   Email: ${process.env.ADMIN_EMAIL}`);
      console.log(`   Password: ${process.env.ADMIN_PASSWORD}`);
    } else {
      console.log("ℹ️  Admin user already exists, skipping...");
    }

    // Seed Projects
    const existingProjects = await Project.countDocuments();

    if (existingProjects === 0) {
      await Project.insertMany(projectsData);
      console.log(`✅ ${projectsData.length} projects seeded successfully`);
    } else {
      console.log("ℹ️  Projects already exist, skipping...");
    }

    console.log("\n🎉 Seed complete!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed error:", error.message);
    process.exit(1);
  }
};

seedData();
