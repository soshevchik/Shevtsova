import { all, get, run } from "../db/dbClient";
import { Shift } from "../models/shift.model";

export type ShiftListQuery = {
  status?: string;
  userId?: string;
  sort?: string;
  order?: string;
  limit?: string;
};

export async function getAllShifts(query: ShiftListQuery = {}): Promise<Shift[]> {
  const where: string[] = [];
  const params: (string | number)[] = [];

  if (query.status) {
    where.push("status = ?");
    params.push(query.status);
  }

  if (query.userId) {
    where.push("userId = ?");
    params.push(Number(query.userId));
  }

  const allowedSort = ["id", "date", "time", "status", "createdAt"];
  const sort =
    query.sort && allowedSort.includes(query.sort) ? query.sort : "id";

  const order = query.order === "asc" ? "ASC" : "DESC";

  const limit =
    query.limit && Number(query.limit) > 0 ? Number(query.limit) : 100;

  params.push(limit);

  const whereSql = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";

  return all<Shift>(
    `
      SELECT *
      FROM Shifts
      ${whereSql}
      ORDER BY ${sort} ${order}
      LIMIT ?;
    `,
    params
  );
}

export async function getShiftById(id: string): Promise<Shift | undefined> {
  const shiftId = Number(id);

  return get<Shift>(
    `
      SELECT *
      FROM Shifts
      WHERE id = ?;
    `,
    [shiftId]
  );
}

export async function createShift(
  userId: number,
  date: string,
  time: string,
  status: string,
  comment: string
): Promise<Shift | undefined> {
  const now = new Date().toISOString();

  const result = await run(
    `
      INSERT INTO Shifts (
        userId,
        date,
        time,
        status,
        comment,
        createdAt
      )
      VALUES (?, ?, ?, ?, ?, ?);
    `,
    [userId, date, time, status, comment, now]
  );

  return getShiftById(String(result.lastID));
}

export async function deleteShift(id: string): Promise<boolean> {
  const shiftId = Number(id);

  const result = await run(
    `
      DELETE FROM Shifts
      WHERE id = ?;
    `,
    [shiftId]
  );

  return result.changes > 0;
}

export async function getShiftsWithUsers(): Promise<any[]> {
  return all(`
    SELECT
      Shifts.id,
      Shifts.date,
      Shifts.time,
      Shifts.status,
      Shifts.comment,
      Shifts.createdAt,
      Users.id AS userId,
      Users.name AS userName,
      Users.email AS userEmail
    FROM Shifts
    JOIN Users ON Users.id = Shifts.userId
    ORDER BY Shifts.id DESC;
  `);
}

export async function getShiftStats(): Promise<any[]> {
  return all(`
    SELECT
      status,
      COUNT(*) AS count
    FROM Shifts
    GROUP BY status
    ORDER BY count DESC;
  `);
}

export async function updateShift(
  id: string,
  userId: number,
  date: string,
  time: string,
  status: string,
  comment: string
): Promise<Shift | null> {
  const shiftId = Number(id);

  const result = await run(
    `
      UPDATE Shifts
      SET
        userId = ?,
        date = ?,
        time = ?,
        status = ?,
        comment = ?
      WHERE id = ?;
    `,
    [userId, date, time, status, comment, shiftId]
  );

  if (result.changes === 0) {
    return null;
  }

  const updated = await getShiftById(id);
  return updated ?? null;
}