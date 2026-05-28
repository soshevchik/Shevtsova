import { all, get, run } from "../db/dbClient";
import { ShiftComment } from "../models/shift-comment.model";

function escapeSqlString(value: string): string {
  return String(value).replace(/'/g, "''");
}

export async function getAllShiftComments(): Promise<ShiftComment[]> {
  return all<ShiftComment>(`
    SELECT *
    FROM ShiftComments
    ORDER BY id DESC;
  `);
}

export async function getShiftCommentById(id: string): Promise<ShiftComment | undefined> {
  return get<ShiftComment>(`
    SELECT *
    FROM ShiftComments
    WHERE id = ${Number(id)};
  `);
}

export async function createShiftComment(
  shiftId: number,
  userId: number,
  comment: string
): Promise<ShiftComment | undefined> {
  const safeComment = escapeSqlString(comment);
  const now = new Date().toISOString();

  const result = await run(`
    INSERT INTO ShiftComments (shiftId, userId, comment, createdAt)
    VALUES (${shiftId}, ${userId}, '${safeComment}', '${now}');
  `);

  return getShiftCommentById(String(result.lastID));
}

export async function updateShiftComment(
  id: string,
  comment: string
): Promise<ShiftComment | null> {
  const safeComment = escapeSqlString(comment);

  const result = await run(`
    UPDATE ShiftComments
    SET comment = '${safeComment}'
    WHERE id = ${Number(id)};
  `);

  if (result.changes === 0) {
    return null;
  }

  const updated = await getShiftCommentById(id);
  return updated ?? null;
}

export async function deleteShiftComment(id: string): Promise<boolean> {
  const result = await run(`
    DELETE FROM ShiftComments
    WHERE id = ${Number(id)};
  `);

  return result.changes > 0;
}