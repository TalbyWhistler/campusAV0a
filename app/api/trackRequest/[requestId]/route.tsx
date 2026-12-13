 import sqlite3 from "sqlite3";
import { open } from "sqlite";

async function openDB() {
  return open({
    filename: "./equipmentDB.db",
    driver: sqlite3.Database
  });
}

export async function GET(request, { params })
{
  const { requestId } = await params;
  const parsed = Number(requestId);

  if (isNaN(parsed))
  {
    return Response.json({ error: `${number} is not a valid number` }, { status: 400 });
  }
 
  const db=await openDB();
  const requests = await db.get("select * from request where reqId=?",[parsed]);
  if(!requests)
  {
     //return Response.json({ result: `It doesn't look like there's a request for requestId ${requestId}`});
     return Response.json({ result: null});
  }
  else 
  {
    return Response.json(requests);
  }
  
}
