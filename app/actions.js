
"use server";


import { revalidatePath } from 'next/cache';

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


export async function testActions(input)
{
    console.log("Test actions has fired with value " + input);
}

export async function approveRequest(requesterName,equipmentName,fromDate)
{
    console.log(`Approve request with ${requesterName} ${equipmentName} ${fromDate}`);
    const db = await openDB();
    await db.run(
        `UPDATE request
        SET status = 'approved'
        where requesterName=?
        and equipmentName=?
        and requestStartDate=?`,[requesterName,equipmentName,fromDate ]
    );



      revalidatePath('/coordinator');
}

export async function rejectRequest(requesterName,equipmentName,fromDate)
{
    console.log(`Reject request with ${requesterName} ${equipmentName} ${fromDate}`);
    const db = await openDB();
    await db.run(
        `UPDATE request
        SET status = 'rejected'
        where requesterName=?
        and equipmentName=?
        and requestStartDate=?`,[requesterName,equipmentName,fromDate ]
    );
    revalidatePath('/coordinator');
}

export async function updatePickup(value,requester,equipment,fromDate)
{
    console.log(`updatePick has fired with ${value} requester ${requester} equipment ${equipment} fromDate ${fromDate}`);
    const db = await openDB();
    await db.run(
                `UPDATE request
                SET pickedUp = ?
                WHERE requesterName = ?
                    AND equipmentName = ?
                    AND requestStartDate = ?`,
                [value, requester, equipment, fromDate]
                );
    // return Response.json("Record updated");
    //const equipment = await db.all("select * FROM equipment");
}



export async function updateReturned(value,requester,equipment,fromDate)
{
    console.log(`updateReturned has fired with ${value} requester ${requester} equipment ${equipment} fromDate ${fromDate}`);
     const db = await openDB();
    await db.run(
                `UPDATE request
                SET returned = ?
                WHERE requesterName = ?
                    AND equipmentName = ?
                    AND requestStartDate = ?`,
                [value, requester, equipment, fromDate]
                );
}