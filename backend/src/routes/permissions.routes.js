import express from "express";
import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";
import { requireAuth } from "../middleware/auth.middleware.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const mockDataPath = path.resolve(
  __dirname,
  "../../mock-data/permissions.json",
);
const permissionsData = JSON.parse(fs.readFileSync(mockDataPath, "utf-8"));

const router = express.Router();

router.get("/", requireAuth, (req, res) => {
  res.json(permissionsData);
});

export default router;
