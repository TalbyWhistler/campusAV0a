"use client";

import { useState } from 'react';

async function handleChange(e)
{
    console.log("handle change " + e.target.value);

}
export function RequestTrackerForm()
{
    const [ requestId,setRequestId ] = useState("");

    const [request, setRequest] = useState(null);
   // const [error, setError] = useState("");

    async function handleSubmit(e)
    {
        e.preventDefault();
        setRequest(null);
        //console.log(requestId); 
        // api all and request card output?
        console.log("Handle submit has fired with value " + requestId);
        const response = await fetch(`/api/trackRequest/${requestId}`);
        if (!response.ok) {
            console.log("Request not found.");
            
            return;
        }

        const data = await response.json();
        setRequest(data);
        console.log(data);
      //  const rawRequest=await fetch(`http://localhost:3000/api/trackRequest/${requestId}`);
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="requestIdInput">Request Id:</label>
                <input 
                type="number"
                min="1"
                value={requestId}
                id="requestIdInput"
                name="requestIdInput"
                onChange={(e)=>{setRequestId(e.target.value);console.log(e.target.value)}}
                />
                <button type="submit">
                Submit</button>
                
                </form>
                 {request && (
                <div >
                    <p>Request #{request.reqId}</p>
                    <p>Requester: {request.requesterName}</p>
                    <p>Equipment: {request.equipmentName}</p>
                    <p>Event: {request.event}</p>
                    <p>Start: {request.requestStartDate}</p>
                    <p>End: {request.requestEndDate}</p>
                    <p>Picked-up:{request.pickedUp?"Yes":"No"}</p>
                    <p>Returned:{request.returned?"Yes":"No"}</p>
                    <p>Status:{request.status}</p>
                    <p>Notes:{request.notes}</p>
                </div>
            )}
            </div>
    )
}