const mongoose = require("mongoose");
require("dotenv").config();
const Question = require("./models/Question");

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

const questions = [
  { question: "What is the leave policy?" },
  { question: "How can I apply for maternity/paternity leave?" },
  { question: "What are the health benefits?" },
  { question: "What is the grievance redressal procedure?" },
  { question: "How can I request work from home?" }
];

async function seed() {
  try {
    await Question.deleteMany({});
    await Question.insertMany(questions);
    console.log("Sample questions added!");
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.disconnect();
  }
}

seed();
