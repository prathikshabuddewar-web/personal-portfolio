// Run once with:  npm run seed
// Puts some sample projects in the database. Replace them with YOUR projects.
require("dotenv").config();
const mongoose = require("mongoose");
const Project = require("./models/Project");

const sampleProjects = [
  {
    title: "Student Attendance Tracker",
    description: "Web app for teachers to mark attendance and download monthly reports.",
    category: "Web",
    techStack: ["React", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/your-username/attendance-tracker",
    liveUrl: "https://example.com",
  },
  {
    title: "Weather Now",
    description: "Shows live weather for any city using a public weather API.",
    category: "Web",
    techStack: ["JavaScript", "REST API", "CSS"],
    githubUrl: "https://github.com/your-username/weather-now",
  },
  {
    title: "Expense Manager",
    description: "Mobile friendly app to record daily expenses and see charts.",
    category: "Mobile",
    techStack: ["React", "Express", "Chart.js"],
    githubUrl: "https://github.com/your-username/expense-manager",
  },
  {
    title: "Sales Data Dashboard",
    description: "Cleans a sales CSV file and shows trends using Python and charts.",
    category: "Data",
    techStack: ["Python", "Pandas", "Matplotlib"],
    githubUrl: "https://github.com/your-username/sales-dashboard",
  },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  await Project.deleteMany({});          // clear old data
  await Project.insertMany(sampleProjects);
  console.log("Sample projects added");
  process.exit();
}

run();
