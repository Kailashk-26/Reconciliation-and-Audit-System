import express from "express";
import protect from "../middleware/auth.js";
import { getReconciliationRec, updateRecord } from "../controllers/reconciliationController.js";

const reconciliationRoute = express.Router();

reconciliationRoute.get("/", protect, getReconciliationRec);
reconciliationRoute.put("/:recordId", protect, updateRecord);

export default reconciliationRoute;
