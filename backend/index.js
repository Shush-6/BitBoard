const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./db");
const Listing = require("./models/Listing");
const { syncAll } = require("./sync");

const app = express();
const PORT = process.env.PORT || 8000;

// Enable CORS for frontend interaction
app.use(cors());
app.use(express.json());

// Main listings retrieval endpoint with advanced filtering and search
app.get("/api/opportunities", async (req, res) => {
  try {
    const { q, location, types, difficulties, modes, sortBy } = req.query;
    let filter = {};

    // 1. Text Search Filter
    if (q) {
      const searchRegex = new RegExp(q, "i");
      filter.$or = [
        { title: searchRegex },
        { org: searchRegex },
        { source: searchRegex },
        { keywords: searchRegex }
      ];
    }

    // 2. Location (Mode) Filter (Remote / Onsite / City)
    if (location) {
      filter.mode = new RegExp(location, "i");
    }

    // 3. Category/Type Filter (Hackathon, Contest, Internship)
    if (types) {
      const typeList = Array.isArray(types) ? types : types.split(",");
      filter.type = { $in: typeList };
    }

    // 4. Difficulty Filter (Beginner, Intermediate, Advanced)
    if (difficulties) {
      const diffList = Array.isArray(difficulties) ? difficulties : difficulties.split(",");
      filter.difficulty = { $in: diffList };
    }

    // 5. Mode Filter (Remote, In-person)
    if (modes) {
      const modeList = Array.isArray(modes) ? modes : modes.split(",");
      filter.mode = { $in: modeList };
    }

    let dbQuery = Listing.find(filter);

    // 6. Sorting logic
    if (sortBy === "az") {
      dbQuery = dbQuery.sort({ title: 1 });
    } else if (sortBy === "deadline") {
      // Sort by start date (closest first)
      dbQuery = dbQuery.sort({ start: 1 });
    } else {
      // Default to "recent"
      dbQuery = dbQuery.sort({ createdAt: -1 });
    }

    const opportunities = await dbQuery.exec();
    res.json(opportunities);
  } catch (error) {
    console.error("Error fetching opportunities:", error);
    res.status(500).json({ error: "Failed to fetch opportunities from database" });
  }
});

// Endpoint to trigger manual API sync
app.all("/api/sync", async (req, res) => {
  try {
    console.log("Manual sync triggered via API");
    // Run sync in the background so request completes quickly
    syncAll().catch(err => console.error("Background sync error:", err));
    res.json({ message: "Sync process started in the background" });
  } catch (error) {
    res.status(500).json({ error: "Failed to trigger sync" });
  }
});

// Basic Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// Start Server and Database Connection
async function startServer() {
  await connectDB();
  
  // Start server
  app.listen(PORT, () => {
    console.log(`BitBoard Backend running on port ${PORT}`);
  });

  // Initial Sync on startup
  try {
    await syncAll();
  } catch (err) {
    console.error("Initial data sync failed:", err.message);
  }

  // Schedule Sync every 1 hour (3600000 ms)
  setInterval(() => {
    console.log("Running scheduled sync...");
    syncAll().catch(err => console.error("Scheduled sync error:", err));
  }, 3600000);
}

startServer();