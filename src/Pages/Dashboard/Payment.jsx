// import { useQuery } from '@tanstack/react-query';
// import React from 'react';
// import { useParams } from 'react-router';
// import useAxiosHook from '../../Components/CutomHooks/useAxiosHook';

// const Payment = () => {
//     const { parcelId } = useParams()
//     const axioshook = useAxiosHook()
//     const { data: parcel, isLoading } = useQuery({

//         queryKey: ['parcel', parcelId],
//         queryFn: async () => {
//             const res = await axioshook.get(`/parcelPayment/${parcelId}`)
//             return res.data

//         }

//     })

// const handlePay=async()=>{
//     const paymentinfo={
//         cost:parcel.cost,
//         parcelId:parcel._id,
//         ParcelName:parcel.ParcelName,
//         Senderemail:parcel.Senderemail,

//     }
//     const res=await axioshook.post('/create-checkout-session',paymentinfo)
//     window.location.href=res.data.url  // assa window location href dia kono link dile amader oi link onjaea nia jave. orthat jekhane react ar controll thakve na
// }



//     if (isLoading) {
//         return <p className='min-h-screen flex items-center justify-center'>loading</p>
//     }

//     return (
//         <div>
//             <h1>parcel name:{parcel?.
//                 ParcelName}</h1>
//             <p>cost : {parcel?.cost}</p>
//             <button className='btn btn-secondary text-black' onClick={handlePay}>pay</button>
//         </div>
//     );
// };

// export default Payment;