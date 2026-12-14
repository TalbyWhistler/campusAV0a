import StaffRequestCard from '../components/StaffRequestCard.tsx';

export default async function Staff()
{
    const rawData = await fetch('http://localhost:3000/api/allRequest');
    const data = await rawData.json();
    return (
        <div>
            <h3>Staff Page</h3>
            <ul>
                {
                    data.equipment.map(function(item){
                        return (
                            <li key={item.reqId}>
                              
                              
                                <StaffRequestCard 
                                    requesterName={item.requesterName} 
                                    equipmentName={item.equipmentName}
                                    fromDate={item.requestStartDate}
                                    toDate={item.requestEndDate}
                                    pickedUp={item.pickedUp}
                                    returned={item.returned}                                    
                                    />
                                </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}