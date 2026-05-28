import { Router } from "express";
import { all } from "../db/dbClient";

const router = Router();

router.get("/sqli-search", async (req, res, next) => {
  try {
    const q = String(req.query.q ?? "");

    const sql = `
      SELECT *
      FROM Shifts
      WHERE comment LIKE '%${q}%'
      ORDER BY id DESC;
    `;

    const rows = await all(sql);

    res.status(200).json({
      data: rows,
      meta: {
        count: rows.length,
        warning: "This endpoint intentionally uses string concatenation for SQLi demonstration"
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;