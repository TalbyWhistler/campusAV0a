export const revalidate = 60;
import {EquipmentCard} from '../components/EquipmentCard.tsx';


export default async function Equipment()
{
    const results= await fetch('http://localhost:3000/api/allEquipment');
    const data = await results.json();
    return (
        <div>
                <h3>Available Equipment</h3>
                   <ul>
                    {
                        data.equipment.map(function(item){
                                return(<li key={item.eqId}>
                                <EquipmentCard
                                        key={item.eqId}
                                        eqId={item.eqId}
                                        name={item.name}
                                        inOrOutStatus={item.inOrOutStatus}
                                        description={item.description}
                                    />
                                
                               
                                </li>)
                        })
                    }
                    </ul>
   
            </div>
    )
}