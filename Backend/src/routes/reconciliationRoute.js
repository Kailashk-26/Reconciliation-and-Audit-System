import express from "express";
import protect from "../middleware/auth.js";
import { getReconciliationRec, updateRecord } from "../controllers/reconciliationController.js";
import authorize from "../middleware/authorize.js";

const reconciliationRoute = express.Router();

reconciliationRoute.get("/",protect,authorize("admin","analyst"), getReconciliationRec);
reconciliationRoute.put("/:recordId",protect,authorize("admin","analyst"),  updateRecord);

export default reconciliationRoute;
