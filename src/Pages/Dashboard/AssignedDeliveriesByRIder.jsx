import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useContextHook from '../../Components/CutomHooks/useContextHook';
import useAxiosHook from '../../Components/CutomHooks/useAxiosHook';

const AssignedDeliveriesByRIder = () => {
     const { user } = useContextHook()
    const axioshook = useAxiosHook()

  const { data: parcels = [],refetch} = useQuery({

       
        queryKey: ['deliveryparcel', user?.email,'driver-assigned'],
        queryFn: async () => {
            const res = await axioshook.get(`/asignedpercel/rider?riderEmail=${user?.email}&daliveryStatus=driver-assigned`)
            return res.data
        }
    })

const handleupdateDeliveryStatus=(parcel,status)=>{
    const Statusinfo={daliveryStatus:status,riderId:parcel.riderId,trackingId:parcel.trackingId}
    axioshook.patch(`/parcels/${parcel._id}/status`,Statusinfo)
    .then(res=>{
        refetch()
        console.log(res.data)
    })

}


    return (
        <div>
          <h1 className='text-2xl font-bold'>Percel pending pick up:{parcels.length}</h1>
          <div className="overflow-x-auto">
  <table className="table table-zebra">
    {/* head */}
    <thead>
      <tr>
        <th>No</th>
        <th>Name</th>
        <th>Confirm</th>
        <th>Other action</th>
      </tr>
    </thead>
    <tbody>
    {parcels.map((parcel,i)=><tr key={parcel._id}>
        <th>{i+1}</th>
        <td>{parcel.ParcelName}</td>
        <td>
            {
              parcel.daliveryStatus==='driver-assigned' ? 
                
               <> <button onClick={()=>handleupdateDeliveryStatus(parcel,'rider_arriving')}  className='btn mr-4'>Accept</button>
            <button className='btn mr-4'>Reject</button></>:<span>Parcel Accepted</span>}
        </td>
        <td><button onClick={()=>handleupdateDeliveryStatus(parcel,'parcel_pickedup')}  className='btn mr-4'>Mark as picked up</button>
            <button onClick={()=>handleupdateDeliveryStatus(parcel,'parcel_delivered')}  className='btn mr-4'>Mark as delivered</button></td>
      </tr>
    )}
      

    
    </tbody>
  </table>
</div>

        </div>
    );
};

export default AssignedDeliveriesByRIder;