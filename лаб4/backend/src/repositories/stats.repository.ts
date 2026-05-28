import { get } from "../db/dbClient";

export type SummaryStats = {
  usersCount: number;
  shiftsCount: number;
  commentsCount: number;
  plannedShifts: number;
  completedShifts: number;
  cancelledShifts: number;
};

export async function getSummaryStats(): Promise<SummaryStats> {
  const result = await get<SummaryStats>(`
    SELECT
      (SELECT COUNT(*) FROM Users) AS usersCount,
      (SELECT COUNT(*) FROM Shifts) AS shiftsCount,
      (SELECT COUNT(*) FROM ShiftComments) AS commentsCount,
      (SELECT COUNT(*) FROM Shifts WHERE status = 'planned') AS plannedShifts,
      (SELECT COUNT(*) FROM Shifts WHERE status = 'completed') AS completedShifts,
      (SELECT COUNT(*) FROM Shifts WHERE status = 'cancelled') AS cancelledShifts;
  `);

  return result as SummaryStats;
}