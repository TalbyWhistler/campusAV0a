 import sqlite3 from "sqlite3";
import { open } from "sqlite";

async function openDB() {
  return open({
    filename: "./equipmentDB.db",
    driver: sqlite3.Database
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const db = await openDB();

  await db.run(
    `INSERT INTO request
     (requesterName, equipmentName, event, requestStartDate, requestEndDate)
     VALUES (?, ?, ?, ?, ?)`,
    [
      body.requesterName,
      body.equipmentName,
      body.event,
      body.requestStartDate,
      body.requestEndDate
    ]
  );

  return Response.json({ result: "Insert record successful" });
}
