import { getSummaryStats, SummaryStats } from "../repositories/stats.repository";

export class StatsService {
  async getSummary(): Promise<SummaryStats> {
    return getSummaryStats();
  }
}