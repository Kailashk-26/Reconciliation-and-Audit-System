import express from "express";
import protect from "../middleware/auth.js";
import { getAuditLogs } from "../controllers/auditController.js";
import authorize from "../middleware/authorize.js";

const auditRoute = express.Router();

auditRoute.get("/:recordId",protect,authorize("admin"),getAuditLogs);

export default auditRoute;
