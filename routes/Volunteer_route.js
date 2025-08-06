import express from "express";
import Volunteer from "../models/Volunteer_model.js";

const router = express.Router();

// Register a new volunteer
router.post("/", async (req, res) => {
  try {
    const newVolunteer = new Volunteer(req.body);
    await newVolunteer.save();
    res.status(201).json({ message: "Volunteer registered successfully!" });
  } catch (error) {
    console.error("Error saving volunteer:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
});

// Fetch all volunteers
router.get("/", async (req, res) => {
  try {
    const volunteers = await Volunteer.find();
    res.status(200).json(volunteers);
  } catch (error) {
    console.error("Error fetching volunteers:", error.message);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
});

export default router;
