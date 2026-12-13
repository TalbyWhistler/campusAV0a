export const revalidate = 60;
import {RequestTrackerForm} from '../components/RequestTrackerForm.tsx';



export default async function RequestTracker()
{
   // const results= await fetch('http://localhost:3000/api/allEquipment');
  //  const data = await results.json();
    return (
        <div>
                <h3>Request Tracker</h3>
                <RequestTrackerForm/>
            </div>
    )
}