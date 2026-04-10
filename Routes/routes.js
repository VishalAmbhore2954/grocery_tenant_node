import express from "express";
import { createTenant } from "../controllers/tenantController.js"; // adjust path if needed
import { login } from "../controllers/loginController.js";

const router = express.Router();

//Login route
router.post("/login",login);

// ✅ Create Tenant Route
router.post("/tenant", createTenant);

export default router;