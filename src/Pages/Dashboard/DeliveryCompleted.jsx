import React from 'react';
import useContextHook from '../../Components/CutomHooks/useContextHook';
import useAxiosHook from '../../Components/CutomHooks/useAxiosHook';
import { useQuery } from '@tanstack/react-query';

const DeliveryCompleted = () => {

  const { user } = useContextHook()
    const axioshook = useAxiosHook()

  const { data: parcels = [],refetch} = useQuery({

       
        queryKey: ['deliveryparcel', user?.email,'driver-assigned'],
        queryFn: async () => {
            const res = await axioshook.get(`/asignedpercel/rider?riderEmail=${user?.email}&daliveryStatus=parcel_delivered`)
            return res.data
        }
    })

const calculatePayout=parcel=>{
    if(parcel.
selectDistrict===parcel.receiverDistrict){
    return parcel.cost*0.8
}
else{
    return parcel.cost*0.6
}
}
    return (
        <div>
             <h1 className='text-2xl font-bold'>Total complete Delivery:{parcels.length}</h1>
             <div className="overflow-x-auto">
  <table className="table table-zebra">

    {/* head */}
    <thead>
      <tr>
        <th>No</th>
        <th>Name</th>
       
        <th>Time</th>
        <th>Pick up loction</th>
         <th>Cost</th>
         <th>Pay out</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
      {
        parcels.map((asp,i)=><tr key={asp._id}>
        <th>{i+1}</th> 
        <td>{asp.ParcelName}</td>
       
        <td>{asp.createdAt}</td>
        <td>{asp.selectDistrict}</td>
         <td>{asp.cost}</td>
         <td>{calculatePayout(asp)}</td>
        <td><button  className='btn btn-secondary text-black'>Cash out</button></td>
      </tr>)
      }
      
   
    </tbody>
  </table>
  




</div>
        </div>
    );
};

export default DeliveryCompleted;