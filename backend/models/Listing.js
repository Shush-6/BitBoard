const mongoose = require("mongoose");

const ListingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    org: { type: String, required: true },
    type: { type: String, required: true, enum: ["Hackathon", "Contest", "Internship"] },
    difficulty: { type: String, required: true, enum: ["Beginner", "Intermediate", "Advanced"] },
    mode: { type: String, required: true, enum: ["Remote", "In-person"] },
    source: { type: String, required: true },
    color: { type: String, default: "#5B4FE3" },
    deadline: { type: String, default: "open" },
    soon: { type: Boolean, default: false },
    keywords: { type: String, default: "" },
    link: { type: String, default: "" },
    start: { type: Date },
    end: { type: Date },
    externalId: { type: String, unique: true, sparse: true }
  },
  { timestamps: true }
);

// Auto-generate keywords before saving if not provided
ListingSchema.pre("save", function (next) {
  if (!this.keywords) {
    const terms = [
      this.title,
      this.org,
      this.type,
      this.difficulty,
      this.mode,
      this.source
    ];
    this.keywords = terms.join(" ").toLowerCase();
  }
  next();
});

module.exports = mongoose.model("Listing", ListingSchema);
