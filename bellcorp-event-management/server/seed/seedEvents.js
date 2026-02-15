import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Event from "../models/Event.js";

dotenv.config();
await connectDB();

const events = [
  {
    name: "React Conference",
    organizer: "Bellcorp",
    location: "Hyderabad",
    date: new Date(),
    description: "React developer meetup",
    capacity: 50,
    category: "Tech"
  },
  {
    name: "Music Night",
    organizer: "Live Events",
    location: "Bangalore",
    date: new Date(),
    description: "Live concert",
    capacity: 100,
    category: "Music"
  }
];

await Event.deleteMany();
await Event.insertMany(events);

console.log("Events Seeded");
process.exit();