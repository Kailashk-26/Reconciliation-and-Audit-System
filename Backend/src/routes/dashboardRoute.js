import express from "express";
import protect from "../middleware/auth.js";
import { getDashboardStats } from "../controllers/dashboardController.js";

const dashboardRoute=express.Router();

dashboardRoute.get("/", protect, getDashboardStats);

export default dashboardRoute;
