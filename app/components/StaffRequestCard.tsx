"use client";

import { useState } from 'react';
import { testActions,updatePickup,updateReturned } from '../actions.js';

export default function StaffRequestCard({requesterName,equipmentName,fromDate,toDate,pickedUp,returned})
{
    const [ localPickedUp,setLocalPickedUp ] = useState(pickedUp);
    const [ localPutBack,setLocalPutBack  ] = useState(returned);  

    async function handlePickupChange(event,requesterName,equipmentName,fromDate)
    {
        console.log("Handle Pick-up change " + event.target.checked);
        console.log("Target is " + requesterName + " " + equipmentName + " at " + fromDate);
        updatePickup(event.target.checked,requesterName,equipmentName,fromDate);

        
    }

    async function handleReturnChange(event,requesterName,equipmentName,fromDate)
    {
        console.log("Handle Return change " + event.target.checked); 
        console.log("Target is " + requesterName + " " + equipmentName + " at " + fromDate);
        updateReturned(event.target.checked,requesterName,equipmentName,fromDate);

    }

    return (
        <div>
            
            <form>
                <p>Name:</p>
                <p>{requesterName}</p>
                <p>Equipment:</p>
                <p>{equipmentName}</p>
                <p>From:</p>
                <p>{fromDate}</p>
                <p>To:</p>
                <p>{toDate}</p>
            
                <p>Picked Up: {localPickedUp ? "Yes" : "No"}</p>
                <label>
                <input
                    type="checkbox"
                    checked={localPickedUp?true:false}
                    onChange={(event) => {setLocalPickedUp(event.target.checked);handlePickupChange(event,requesterName,equipmentName,fromDate)}}
                />
                Picked up
                </label>

                <p>Returned: {localPutBack ? "Yes" : "No"}</p>
                <label>
                <input
                    type="checkbox"
                    checked={localPutBack?true:false}
                    onChange={(event) => {setLocalPutBack(event.target.checked);handleReturnChange(event,requesterName,equipmentName,fromDate)}}
                />
                Returned
                </label>
            </form>
       </div>
                    )
}



/*
  CREATE TABLE IF NOT EXISTS request (
        reqId INTEGER PRIMARY KEY AUTOINCREMENT,
        requesterName TEXT,
        equipmentName TEXT,
        requestStartDate DATE,
        requestEndDate DATE,
        event TEXT,
        pickedUp BOOLEAN,
        returned BOOLEAN,
        status TEXT,
        notes TEXT
        */