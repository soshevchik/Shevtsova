import { Router } from "express";
import { all } from "../db/dbClient";

const router = Router();

router.get("/sqli-search", async (req, res, next) => {
  try {
    const q = String(req.query.q ?? "");

    const sql = `
      SELECT *
      FROM Shifts
      WHERE comment LIKE ?
      ORDER BY id DESC;
    `;

    const rows = await all(sql, [`%${q}%`]);

    res.status(200).json({
      data: rows,
      meta: {
        count: rows.length,
        protection: "SQL Injection fixed: query uses parameterized SQL"
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;