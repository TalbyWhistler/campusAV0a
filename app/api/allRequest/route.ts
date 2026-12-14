import sqlite3 from "sqlite3";
import { open } from "sqlite";

async function openDB() {
  return open({
    filename: "./equipmentDB.db",
    driver: sqlite3.Database
  });
}


export async function GET()
{
    const db = await openDB();
    const equipment = await db.all("select * FROM request");

    return Response.json({equipment})
}