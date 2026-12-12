const mongoose = require("mongoose");

// Shape of one project document stored in MongoDB
const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, default: "Web" }, // Web, Mobile, Data ...
    techStack: [String],                         // ["React", "Node", "MongoDB"]
    githubUrl: String,
    liveUrl: String,
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

module.exports = mongoose.model("Project", projectSchema);
