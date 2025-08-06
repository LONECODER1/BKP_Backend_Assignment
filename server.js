import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import { connectDB } from "./lib/db.js";
import volunteerRoutes from "./routes/Volunteer_route.js";

const app = express();
app.use(express.json());
app.use(cors());
connectDB();

const PORT = process.env.PORT || 5000;

app.use("/api/volunteer", volunteerRoutes);

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
