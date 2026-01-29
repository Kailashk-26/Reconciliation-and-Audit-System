import express from "express";
import protect from "../middleware/auth.js";
import { getAuditLogs } from "../controllers/auditController.js";

const auditRoute = express.Router();

auditRoute.get("/:recordId", protect, getAuditLogs);

export default auditRoute;
