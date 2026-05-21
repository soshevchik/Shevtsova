import { migrate } from "./migrate";
import { run } from "./dbClient";

async function seed(): Promise<void> {
  await migrate();

  const now = new Date().toISOString();

  await run(`
    INSERT OR IGNORE INTO Users (email, name, createdAt)
    VALUES ('anna@example.com', 'Анна', '${now}');
  `);

  await run(`
    INSERT OR IGNORE INTO Users (email, name, createdAt)
    VALUES ('max@example.com', 'Максим', '${now}');
  `);

  await run(`
    INSERT INTO Shifts (userId, date, time, status, comment, createdAt)
    VALUES (1, '2026-05-23', '10:00', 'planned', 'Тестове чергування', '${now}');
  `);

  await run(`
    INSERT INTO Shifts (userId, date, time, status, comment, createdAt)
    VALUES (2, '2026-05-24', '12:00', 'completed', 'Чергування виконано', '${now}');
  `);

  console.log("Seed completed");
}

seed().catch((error) => {
  console.error("Seed error:", error);
  process.exit(1);
});