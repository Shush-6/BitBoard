const axios = require("axios");
const Listing = require("./models/Listing");

const INITIAL_MOCK_LISTINGS = [
  { title: "Hack the North 2026", org: "University of Waterloo", type: "Hackathon", difficulty: "Beginner", mode: "In-person", source: "Devpost", color: "#5B4FE3", deadline: "3 days", soon: true, keywords: "frontend hackathon remote", link: "https://hackthenorth.com", externalId: "mock-1" },
  { title: "Codeforces Round 1023 (Div 2)", org: "Codeforces", type: "Contest", difficulty: "Intermediate", mode: "Remote", source: "Codeforces", color: "#B45309", deadline: "tomorrow", soon: true, keywords: "algorithms contest remote", link: "https://codeforces.com", externalId: "mock-2" },
  { title: "SWE Intern, Summer 2027", org: "Notion", type: "Internship", difficulty: "Intermediate", mode: "Remote", source: "Greenhouse", color: "#16A34A", deadline: "12 days", soon: false, keywords: "backend frontend remote", link: "https://notion.so/careers", externalId: "mock-3" },
  { title: "LeetCode Weekly Contest 412", org: "LeetCode", type: "Contest", difficulty: "Beginner", mode: "Remote", source: "LeetCode", color: "#B45309", deadline: "2 days", soon: true, keywords: "algorithms remote", link: "https://leetcode.com", externalId: "mock-4" },
  { title: "MLH Local Hack Day", org: "Major League Hacking", type: "Hackathon", difficulty: "Beginner", mode: "In-person", source: "MLH", color: "#5B4FE3", deadline: "9 days", soon: false, keywords: "hackathon ml", link: "https://mlh.io", externalId: "mock-5" },
  { title: "ML Research Intern", org: "Cohere", type: "Internship", difficulty: "Advanced", mode: "Remote", source: "Lever", color: "#16A34A", deadline: "20 days", soon: false, keywords: "ml backend remote", link: "https://cohere.com/careers", externalId: "mock-6" },
  { title: "AtCoder Beginner Contest 402", org: "AtCoder", type: "Contest", difficulty: "Beginner", mode: "Remote", source: "AtCoder", color: "#B45309", deadline: "5 days", soon: true, keywords: "algorithms contest remote", link: "https://atcoder.jp", externalId: "mock-7" },
  { title: "Frontend Intern", org: "Linear", type: "Internship", difficulty: "Intermediate", mode: "Remote", source: "Ashby", color: "#16A34A", deadline: "15 days", soon: false, keywords: "frontend remote", link: "https://linear.app/careers", externalId: "mock-8" },
  { title: "ETHGlobal Online", org: "ETHGlobal", type: "Hackathon", difficulty: "Advanced", mode: "Remote", source: "Devpost", color: "#5B4FE3", deadline: "6 days", soon: true, keywords: "hackathon backend remote", link: "https://ethglobal.com", externalId: "mock-9" },
  { title: "Google Kickstart Round G", org: "Google", type: "Contest", difficulty: "Intermediate", mode: "Remote", source: "HackerEarth", color: "#B45309", deadline: "18 days", soon: false, keywords: "algorithms contest remote", link: "https://google.com", externalId: "mock-10" },
  { title: "Backend Intern, Infra Team", org: "Vercel", type: "Internship", difficulty: "Advanced", mode: "Remote", source: "Greenhouse", color: "#16A34A", deadline: "22 days", soon: false, keywords: "backend remote", link: "https://vercel.com/careers", externalId: "mock-11" },
  { title: "HackMIT 2026", org: "MIT", type: "Hackathon", difficulty: "Intermediate", mode: "In-person", source: "Devpost", color: "#5B4FE3", deadline: "30 days", soon: false, keywords: "hackathon frontend", link: "https://hackmit.org", externalId: "mock-12" }
];

// Helper to calculate human readable deadline and "soon" status
function calculateDeadline(dateStr) {
  if (!dateStr) return { deadline: "open", soon: false };
  const targetDate = new Date(dateStr);
  const now = new Date();
  const diffTime = targetDate - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { deadline: "ended", soon: false };
  } else if (diffDays === 0) {
    return { deadline: "today", soon: true };
  } else if (diffDays === 1) {
    return { deadline: "tomorrow", soon: true };
  } else {
    return { deadline: `${diffDays} days`, soon: diffDays <= 5 };
  }
}

// Map resource hostnames to human-friendly organization names and sources
function getContestMeta(host, eventTitle) {
  const lowercaseHost = host.toLowerCase();
  const lowercaseTitle = eventTitle.toLowerCase();
  
  let org = host;
  let source = "Clist";
  let color = "#B45309"; // Contest color
  let type = "Contest";

  if (lowercaseHost.includes("codeforces")) {
    org = "Codeforces";
    source = "Codeforces";
  } else if (lowercaseHost.includes("leetcode")) {
    org = "LeetCode";
    source = "LeetCode";
  } else if (lowercaseHost.includes("atcoder")) {
    org = "AtCoder";
    source = "AtCoder";
  } else if (lowercaseHost.includes("hackerearth")) {
    org = "HackerEarth";
    source = "HackerEarth";
  } else if (lowercaseHost.includes("devpost")) {
    org = "Devpost";
    source = "Devpost";
  } else if (lowercaseHost.includes("mlh")) {
    org = "MLH";
    source = "MLH";
  }

  // Determine if it's a hackathon
  if (lowercaseTitle.includes("hackathon") || lowercaseTitle.includes("hack ")) {
    type = "Hackathon";
    color = "#5B4FE3"; // Hackathon color
  }

  return { org, source, color, type };
}

async function syncClistContests() {
  const username = process.env.CLIST_USERNAME;
  const apiKey = process.env.CLIST_API_KEY;

  if (!username || !apiKey) {
    console.log("Clist API credentials missing. Skipping Clist sync.");
    return [];
  }

  try {
    console.log("Fetching contests from Clist.by...");
    const nowStr = new Date().toISOString();
    const response = await axios.get("https://clist.by/api/v2/contest/", {
      headers: {
        Authorization: `ApiKey ${username}:${apiKey}`,
      },
      params: {
        limit: 100,
        start__gt: nowStr,
      },
      timeout: 8000,
    });

    const objects = response.data.objects || [];
    console.log(`Fetched ${objects.length} contests from Clist.`);

    let count = 0;
    for (const obj of objects) {
      const { org, source, color, type } = getContestMeta(obj.host || obj.resource || "", obj.event);
      const { deadline, soon } = calculateDeadline(obj.start);

      // Determine difficulty
      let difficulty = "Intermediate";
      if (obj.event.toLowerCase().includes("beginner") || obj.event.toLowerCase().includes("div 3") || obj.event.toLowerCase().includes("div. 3") || obj.event.toLowerCase().includes("div 4")) {
        difficulty = "Beginner";
      } else if (obj.event.toLowerCase().includes("advanced") || obj.event.toLowerCase().includes("grandmaster") || obj.event.toLowerCase().includes("div 1") || obj.event.toLowerCase().includes("div. 1")) {
        difficulty = "Advanced";
      }

      const listingData = {
        title: obj.event,
        org,
        type,
        difficulty,
        mode: "Remote",
        source,
        color,
        deadline,
        soon,
        link: obj.href || "https://clist.by",
        start: new Date(obj.start),
        end: new Date(obj.end),
        externalId: `clist-${obj.id}`
      };

      await Listing.findOneAndUpdate(
        { externalId: listingData.externalId },
        listingData,
        { upsert: true, new: true }
      );
      count++;
    }
    console.log(`Successfully synced/upserted ${count} contests from Clist.`);
  } catch (error) {
    console.error("Error syncing Clist contests:", error.message);
  }
}

async function syncRapidApiInternships() {
  const apiKey = process.env.RAPIDAPI_KEY;
  const apiHost = process.env.RAPIDAPI_HOST;

  if (!apiKey || !apiHost) {
    console.log("RapidAPI credentials missing. Skipping internships sync.");
    return [];
  }

  try {
    console.log("Fetching internships from RapidAPI...");
    const response = await axios.get("https://internships-api.p.rapidapi.com/active-jb-7d", {
      headers: {
        "x-rapidapi-key": apiKey,
        "x-rapidapi-host": apiHost
      },
      timeout: 8000,
    });

    const jobs = response.data || [];
    console.log(`Fetched ${jobs.length} jobs from RapidAPI.`);

    let count = 0;
    for (const job of jobs) {
      // We only want internships or junior/apprentice jobs
      const isIntern = job.employment_type && job.employment_type.some(t => t.toLowerCase() === "intern" || t.toLowerCase() === "internship");
      const titleLower = job.title.toLowerCase();
      const isJuniorOrStudent = titleLower.includes("intern") || titleLower.includes("student") || titleLower.includes("junior") || titleLower.includes("trainee") || titleLower.includes("co-op");

      if (!isIntern && !isJuniorOrStudent) {
        continue;
      }

      const { deadline, soon } = calculateDeadline(job.date_validthrough);
      
      // Determine difficulty
      let difficulty = "Intermediate";
      if (titleLower.includes("senior") || titleLower.includes("lead") || titleLower.includes("principal")) {
        difficulty = "Advanced";
      } else if (titleLower.includes("junior") || titleLower.includes("beginner") || titleLower.includes("freshman") || titleLower.includes("sophomore")) {
        difficulty = "Beginner";
      }

      const mode = job.remote_derived ? "Remote" : "In-person";
      const source = job.source || "LinkedIn";

      const listingData = {
        title: job.title,
        org: job.organization || "Various Companies",
        type: "Internship",
        difficulty,
        mode,
        source,
        color: "#16A34A", // Internship color
        deadline: deadline === "open" ? "open" : deadline,
        soon,
        link: job.url || "https://www.linkedin.com/jobs",
        start: job.date_created ? new Date(job.date_created) : new Date(),
        end: job.date_validthrough ? new Date(job.date_validthrough) : null,
        externalId: `rapidapi-${job.id || job.linkedin_id}`
      };

      await Listing.findOneAndUpdate(
        { externalId: listingData.externalId },
        listingData,
        { upsert: true, new: true }
      );
      count++;
    }
    console.log(`Successfully synced/upserted ${count} internships from RapidAPI.`);
  } catch (error) {
    console.error("Error syncing RapidAPI internships:", error.message);
  }
}

async function seedInitialData() {
  try {
    const count = await Listing.countDocuments();
    if (count === 0) {
      console.log("Database is empty. Seeding initial mock listings...");
      for (const item of INITIAL_MOCK_LISTINGS) {
        await Listing.create(item);
      }
      console.log(`Seeded ${INITIAL_MOCK_LISTINGS.length} mock listings.`);
    } else {
      console.log(`Database already has ${count} listings. Skipping seed.`);
    }
  } catch (error) {
    console.error("Error seeding initial data:", error.message);
  }
}

async function syncAll() {
  console.log("--- Starting Full BitBoard Sync ---");
  await seedInitialData();
  await syncClistContests();
  await syncRapidApiInternships();
  console.log("--- Full BitBoard Sync Complete ---");
}

module.exports = {
  syncAll,
  seedInitialData
};
