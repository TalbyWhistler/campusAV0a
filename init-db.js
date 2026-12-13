const sqlite3 = require('sqlite3');
const sqlite = require('sqlite');
const bcrypt = require("bcrypt");


async function openDB()
{
    return sqlite.open(
        {
            filename: './equipmentDB.db',
            driver: sqlite3.Database
        }
    );
}

async function initDB() 
{
    const db = await openDB();
    await db.exec(`
        DROP TABLE IF EXISTS equipment`);


        // EQUIPMENT table
    await db.exec(`
        CREATE TABLE IF NOT EXISTS equipment (
        eqId INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE,
        inOrOutStatus TEXT,
        description TEXT
        )
        `);
    await db.run(`
        INSERT INTO equipment(name,inOrOutStatus,description) values(?,?,?)
        `,["Telescope","In","For seeing things far away"]);
    await db.run(`
        INSERT INTO equipment(name,inOrOutStatus,description) values(?,?,?)
        `,["Microscope","In","For seeing things close up"]);
    await db.run(`
        INSERT INTO equipment(name,inOrOutStatus,description) values(?,?,?)
        `,["Stethescope","In","For seeing things of the heart"]);
    
        // REQUEST table 
    await db.exec(`
        DROP TABLE IF EXISTS request`);
    await db.exec(`
        CREATE TABLE IF NOT EXISTS request (
        reqId INTEGER PRIMARY KEY AUTOINCREMENT,
        requesterName TEXT,
        requestedEqId INTEGER,
        requestStartDate DATE,
        requestEndDate DATE,
        event TEXT,
        pickedUp BOOLEAN,
        returned BOOLEAN,
        status TEXT,
        notes TEXT

        )
        `);
    

    await db.run(`INSERT INTO REQUEST(requesterName,requestedEqId,requestStartDate,requestEndDate,event) values(?,?,?,?,?)`,[
        "Johnny Five",1,"2026-12-01","2026-12-02","party"]);
    

        // BOOKING table 
    await db.exec(`
        DROP TABLE IF EXISTS booking`);
    await db.exec(`
        CREATE TABLE IF NOT EXISTS booking (
        requestedItemId INTEGER,
        startDate DATE,
        endDate DATE)
        `);


    await db.exec(`
        DROP TABLE IF EXISTS users
        `);
    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
        userId INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE,
        password TEXT)
        `);

    await db.exec(`
        DROP TABLE IF EXISTS apiToggle`);

    await db.exec(`
        CREATE TABLE IF NOT EXISTS apiToggle (
        apiSetting BOOLEAN)
        `);
        
    await db.exec(`
        DELETE FROM apiToggle`);
        
    await db.exec(`
        INSERT INTO apiToggle(apiSetting) VALUES(false)
        `);
        
        
}

initDB();