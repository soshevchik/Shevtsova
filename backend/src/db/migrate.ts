import fs from "fs";
import path from "path";
import { all, run } from "./dbClient";

type MigrationRow = {
  filename: string;
};

export async function migrate(): Promise<void> {
  await run("PRAGMA foreign_keys = ON;");

  await run(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id INTEGER PRIMARY KEY,
      filename TEXT NOT NULL UNIQUE,
      appliedAt TEXT NOT NULL
    );
  `);

  const migrationsDir = path.join(__dirname, "..", "migrations");

  const files = fs
    .readdirSync(migrationsDir)
    .filter((file) => file.endsWith(".sql"))
    .sort();

  const applied = await all<MigrationRow>(
    "SELECT filename FROM schema_migrations;"
  );

  const appliedSet = new Set(applied.map((m) => m.filename));

  for (const file of files) {
    if (appliedSet.has(file)) {
      continue;
    }

    const sql = fs.readFileSync(
      path.join(migrationsDir, file),
      "utf8"
    );

    const statements = sql
      .split(";")
      .map((s) => s.trim())
      .filter(Boolean);

    for (const statement of statements) {
      await run(statement);
    }

    await run(`
      INSERT INTO schema_migrations (filename, appliedAt)
      VALUES ('${file}', '${new Date().toISOString()}');
    `);

    console.log(`Migration applied: ${file}`);
  }
}