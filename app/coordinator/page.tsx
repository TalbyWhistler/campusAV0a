import CoordinatorRequestCard from '../components/CoordinatorRequestCard.tsx';


export default async  function CoOrdinator()
{
    const rawData = await fetch('http://localhost:3000/api/allRequest');
    const data = await rawData.json();
    return(
        <div>
            <h3>Co ordinator Page</h3>
          
            <ul>
                {
                    data.equipment.map(function(item){
                        if (item.status=='approved' || item.status == 'rejected')
                        {
                            return;
                        }
                        return (
                            <li key={item.reqId}>
                              
                              
                                <CoordinatorRequestCard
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