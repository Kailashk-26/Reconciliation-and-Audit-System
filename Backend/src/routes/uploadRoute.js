import express from "express";
import upload from "../utils/uploadFile.js";
import protect from "../middleware/auth.js";
import { uploadFile } from "../controllers/uploadController.js";

const uploadRoute=express.Router();

uploadRoute.post("/", protect, upload.single("file"), uploadFile);

export default uploadRoute;
