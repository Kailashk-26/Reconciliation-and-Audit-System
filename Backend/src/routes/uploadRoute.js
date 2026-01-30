import express from "express";
import upload from "../utils/uploadFile.js";
import protect from "../middleware/auth.js";
import authorize from "../middleware/authorize.js"
import { uploadFile } from "../controllers/uploadController.js";

const uploadRoute=express.Router();

uploadRoute.post("/", protect,authorize("admin","analyst"),upload.single("file"), uploadFile);

export default uploadRoute;
