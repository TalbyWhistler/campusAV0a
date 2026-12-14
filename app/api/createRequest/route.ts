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

  const result= await db.run(
    `INSERT INTO request
     (requesterName, equipmentName, requestStartDate, requestEndDate, event,pickedUp,returned)
     VALUES (?, ?, ?, ?, ?,?,?)`,
    [
      body.requesterName,
      body.equipmentName,
      body.requestStartDate,
      body.requestEndDate,
      body.event,
      'false',
      'false'
    ]
  );
  if(!result)
  {
    return Response.json({result:"no result"});
  }
  return Response.json({ result: "Insert record successful" });
}