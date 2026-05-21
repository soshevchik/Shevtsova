import { all, get, run } from "../db/dbClient";
import { User } from "../models/user.model";

function escapeSqlString(value: string): string {
  return String(value).replace(/'/g, "''");
}

export async function getAllUsers(): Promise<User[]> {
  return all<User>(`
    SELECT id, email, name, createdAt
    FROM Users
    ORDER BY id DESC;
  `);
}

export async function getUserById(id: string): Promise<User | undefined> {
  const userId = Number(id);

  return get<User>(`
    SELECT id, email, name, createdAt
    FROM Users
    WHERE id = ${userId};
  `);
}

export async function createUser(email: string, name: string): Promise<User | undefined> {
  const safeEmail = escapeSqlString(email);
  const safeName = escapeSqlString(name);
  const now = new Date().toISOString();

  const result = await run(`
    INSERT INTO Users (email, name, createdAt)
    VALUES ('${safeEmail}', '${safeName}', '${now}');
  `);

  return getUserById(String(result.lastID));
}

export async function updateUser(
  id: string,
  email: string,
  name: string
): Promise<User | null> {
  const userId = Number(id);
  const safeEmail = escapeSqlString(email);
  const safeName = escapeSqlString(name);

  const result = await run(`
    UPDATE Users
    SET email = '${safeEmail}', name = '${safeName}'
    WHERE id = ${userId};
  `);

  if (result.changes === 0) {
    return null;
  }

  const updated = await getUserById(id);
  return updated ?? null;
}

export async function deleteUser(id: string): Promise<boolean> {
  const userId = Number(id);

  const result = await run(`
    DELETE FROM Users
    WHERE id = ${userId};
  `);

  return result.changes > 0;
}