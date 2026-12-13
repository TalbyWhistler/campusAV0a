'use client';

// import { useState } from 'react';

interface ECardProps{
    eqId: number,
    name: string,
    inOrOutStatus: string,
    description: string
}


export function EquipmentCard({eqId,name,inOrOutStatus,description}:ECardProps)
{
    return(
        <div>
            <p><strong>Item:</strong></p>         
            <p>{name}</p>
            <p><strong>Description:</strong></p>
            <p>{description}</p>
            <p><strong>Availability:</strong></p>
            <p>{inOrOutStatus}</p>
        </div>
    )
}