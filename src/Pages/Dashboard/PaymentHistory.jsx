import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useContextHook from '../../Components/CutomHooks/useContextHook';
import useAxiosHook from '../../Components/CutomHooks/useAxiosHook';

const PaymentHistory = () => {
    const { user } = useContextHook()
    const axioshook = useAxiosHook()

    const { data: payment = [] } = useQuery({
        queryKey: ['payment', user?.email],
        queryFn: async () => {
            const res = await axioshook.get(`/payments?email=${user?.email}`)

            return (res.data)
        }

    })


    return (
        <div className='w-11/12 mx-auto'>
            <h1 className='font-bold text-3xl my-5'>Payment History:{payment.length}</h1>
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>parcel info</th>
                            <th>Tracking NUmber</th>
                            <th>Payment info</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}

                  {
                    payment.map((pay,i)=> <tr key={pay._id}>
                            <th>{i+1}</th>
                            <td>{pay.ParcelName}</td>
                            <td>{pay.trackingId}</td>
                            <td>${pay.amount}({pay.paymentStatus})</td>
                        </tr>)
                  }

                       
                    
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default PaymentHistory;