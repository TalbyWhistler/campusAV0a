
"use client";

import { testActions,approveRequest,rejectRequest } from '../actions.js';

export default function CoordinatorRequestCard({requesterName,equipmentName,fromDate,toDate,pickedUp,returned})
{
    function testButton(inputMessage)
    {
        console.log("Test button " + inputMessage);
    }

    return(
        <div>
        <p>Co-ordinator request card</p>
        <p>Name:</p>
                <p>{requesterName}</p>
                <p>Equipment:</p>
                <p>{equipmentName}</p>
                <p>From:</p>
                <p>{fromDate}</p>
                <p>To:</p>
                <p>{toDate}</p>
                <button onClick={()=>approveRequest(requesterName,equipmentName,fromDate)}>Approve</button>
                 <button onClick={()=>rejectRequest(requesterName,equipmentName,fromDate)}>Reject</button>
       
        </div>
    )
}