import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosHook from '../../Components/CutomHooks/useAxiosHook';
import { IoTrashBin } from "react-icons/io5";
import { MdGroupRemove } from "react-icons/md";
import { LuUserRoundCheck } from "react-icons/lu";
import Swal from 'sweetalert2';

const ApproveRiders = () => {
    const axioshook = useAxiosHook()

    const { data: riders = [], refetch } = useQuery({
        queryKey: ['riders', 'pending'],
        queryFn: async () => {
            const res = await axioshook.get('/riders')
            return res.data
        }
    })

    const upadtaStatus = (rider, status) => {
        const updateinfo = {
            status: status,
            email:rider.email
        }
        axioshook.patch(`/riders/${rider._id}`, updateinfo)
            .then(res => {
                if (res.data.modifiedCount) {
                console.log(res.data)
                  
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: `you are ${status}` ,
                        showConfirmButton: false,
                        timer: 2000
                    })
  refetch()


                }
            })
    }


    const handleapprove = (rider) => {
        upadtaStatus(rider, 'approved')
    }

    const handlerejecte = (rider) => {
        upadtaStatus(rider, 'rejected')
    }

    return (
        <div className='w-11/12 mx-auto my-10'>
            <h1 className='font-semibold text-2xl'>Pending Approval: {riders.length}</h1>
            <div className="overflow-x-auto">
                <table className="table text-center">
                    {/* head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>District</th>
                            <th>Application Status</th>
                            <th>Work Status Status</th>
                            <th>Action</th>

                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}

                        {
                            riders.map((rid, i) => <tr key={rid._id}>
                                <th>{i + 1}</th>
                                <td>{rid.name}</td>
                                <td>{rid.email}</td>
                                <td>{rid.selectDistrict}</td>
                                <td className={`${rid.status === 'approved' ? 'text-green-500' : rid.status === 'rejected' ? 'text-red-600' : ''}`}  >{rid.status}</td>
                                <td>{rid.workStatus}</td>
                                <td>
                                    <button onClick={() => { handleapprove(rid) }} className='btn ml-4'><LuUserRoundCheck /></button>
                                    <button onClick={() => { handlerejecte(rid) }} className='btn ml-4'> <MdGroupRemove /> </button>
                                    <button className='btn ml-4'> <IoTrashBin /> </button>
                                </td>
                            </tr>)
                        }



                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ApproveRiders;