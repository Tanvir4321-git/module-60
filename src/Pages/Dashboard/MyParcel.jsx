import React from 'react';
import useContextHook from '../../Components/CutomHooks/useContextHook';
import { useQuery } from '@tanstack/react-query';
import useAxiosHook from '../../Components/CutomHooks/useAxiosHook';
import { HiTrash } from "react-icons/hi";
import { FaEdit } from "react-icons/fa";
import Swal from 'sweetalert2';
import { Link } from 'react-router';

const MyParcel = () => {
    const { user } = useContextHook()
    const axioshook = useAxiosHook()

    // aikhane amra transtak query theke useQuery use kortese data fetch ar jonno . aitar onek benifit ase jemon alada kore state dia loading dewa lage na va error set kora lage na aro onek

    // aikhane usequery thek data k distructure kore newa hoise and datar nam parcel dewa hoise and kono vlaue na thekke empty array dewa hoise
    const { data: parcel = [], refetch } = useQuery({

        // muloto amra data load ar shomoi tanstack tar akta memory te data save kore oi save kora file ar name amrwa querykey te diaci myparcel and email dewar karon hoose jate jar jar email onujae data dekte pare
        queryKey: ['myparcel', user?.email],
        queryFn: async () => {
            const res = await axioshook.get(`/parcels?email=${user?.email}`)
            return res.data
        }
    })

    const handledelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {

                axioshook.delete(`/parcelDelete/${id}`)
                    .then(res => {
                        if (res.data.deletedCount) {
                            refetch()
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                        }
                    })

            }
        });
    }

    const handlePay = async (parcel) => {
        const paymentinfo = {
            cost: parcel.cost,
            parcelId: parcel._id,
            ParcelName: parcel.ParcelName,
            Senderemail: parcel.Senderemail,
            trackingId:parcel.trackingId

        }
        const res = await axioshook.post('/create-checkout-session', paymentinfo)
        window.location.assign(res.data.url)  // assa window location href dia kono link dile amader oi link onjaea nia jave. orthat jekhane react ar controll thakve na
    }


    return (
        <div>
            all of my parcel {parcel.length}


            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>Name</th>
                            <th>ParcelWeight</th>
                            <th>cost</th>
                            <th>Payment </th>
                            <th>Delivery status </th>
                            <th>Tracking ID </th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}

                        {
                            parcel.map((pr, i) => <tr key={pr._id}>
                                <th>{i + 1}</th>
                                <td>{pr.
                                    ParcelName}</td>
                                <td>{pr.ParcelWeight}</td>
                                <td>{pr.cost}</td>
                                <td>
                                    {
                                        pr.paymentStatus === 'paid' ? <button className='btn btn-sm text-black   '>Paid</button> : <Link onClick={() => handlePay(pr)} className='btn btn-secondary btn-sm text-black'>Pay</Link>
                                    }
                                </td>
                                <td>{pr.daliveryStatus}</td>
                                <td><Link to={`/parcelTracking/${pr.trackingId}`}>{pr.trackingId}</Link></td>


                                <td>
                                    <button className="btn btn-square hover:bg-secondary">
                                        <FaEdit />
                                    </button>
                                    <button onClick={() => handledelete(pr._id)} className="btn btn-square hover:bg-secondary ml-4">
                                        <HiTrash />
                                    </button>
                                </td>
                            </tr>)
                        }



                    </tbody>
                </table>
            </div>


        </div>
    );
};

export default MyParcel;