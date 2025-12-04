import { useQuery } from '@tanstack/react-query';
import React, { useRef, useState } from 'react';
import useAxiosHook from '../../Components/CutomHooks/useAxiosHook';

const AssignPercel = () => {
    const axioshook=useAxiosHook()
    const assignRef=useRef()
    const [seletPercel,setselectPercel]=useState(null)

const {data:assignPercel=[],refetch}=useQuery({
    queryKey:['assign-percel','percel-pickup'],
    queryFn:async ()=>{
        const res=await axioshook.get(`/parcels?daliveryStatus=pending-pickup`)
        return res.data
    }

})


const {data:riders=[]}=useQuery({
    queryKey:['riders',seletPercel?.selectDistrict,'avaiable'],
    enabled: !!seletPercel,
    queryFn:async()=>{
        const result=await axioshook.get(`/riders?status=approved&district=${seletPercel?.selectDistrict}&workStatus=available`)
        
        return result.data
    }
    
})
  


const assignPercelModal=percel=>{
    setselectPercel(percel)
    assignRef.current.showModal()
}

const handleassignPercel=(rider)=>{
    const assignpercelInfo={
        riderId: rider._id,
        riderEmail:rider.email,
        riderName:rider.name,
        parcelId:seletPercel._id,
        trackingId:seletPercel.trackingId
    }
    axioshook.patch(`/parcels/${seletPercel._id}`,assignpercelInfo)
    .then(res=>{
        refetch()
        console.log(res.data)
    })
}


    return (
        <div>
            <h1 className='text-2xl font-bold'>Assign percel:{assignPercel.length}</h1>
            <div className="overflow-x-auto">
  <table className="table table-zebra">

    {/* head */}
    <thead>
      <tr>
        <th>No</th>
        <th>Name</th>
        <th>Cost</th>
        <th>Time</th>
        <th>Pick up loction</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
      {
        assignPercel.map((asp,i)=><tr key={asp._id}>
        <th>{i+1}</th> 
        <td>{asp.ParcelName}</td>
        <td>{asp.cost}</td>
        <td>{asp.createdAt}</td>
        <td>{asp.selectDistrict}</td>
        <td><button onClick={()=>assignPercelModal(asp)} className='btn btn-secondary text-black'>Assign rider</button></td>
      </tr>)
      }
      
   
    </tbody>
  </table>
  
  {/* Open the modal using document.getElementById('ID').showModal() method */}

<dialog ref={assignRef} className="modal modal-bottom sm:modal-middle">
  <div className="modal-box">
    <h3 className="font-bold text-lg">Riders available:{riders.length}</h3>

    <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th>No</th>
        <th>Name</th>
        <th>Email</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
    {riders.map((ride,i)=> <tr key={ride._id} className="bg-base-200">
        <th>{i+1}</th>
        <td>{ride.name}</td>
        <td>{ride.email}</td>
        <td><button onClick={()=>handleassignPercel(ride)} className='btn btn-secondary text-black'>Assign rider</button></td>
      </tr>)}
     
     
    </tbody>
  </table>
</div>

    <div className="modal-action">
      <form method="dialog">
        {/* if there is a button in form, it will close the modal */}
        <button className="btn">Close</button>
      </form>
    </div>
  </div>
</dialog>

</div>
        </div>
    );
};

export default AssignPercel;