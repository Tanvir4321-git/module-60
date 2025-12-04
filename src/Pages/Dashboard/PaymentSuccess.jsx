import React from 'react';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import useAxiosHook from '../../Components/CutomHooks/useAxiosHook';
import { useState } from 'react';

const PaymentSuccess = () => {
    //     ✅ useSearchParams() কীভাবে কাজ করে?

    // এটা দুটি জিনিস return করে:

    // 1️⃣ searchParams → URL এর বর্তমান query parameter গুলো পড়তে
    // 2️⃣ setSearchParams → URL এর query parameter গুলো আপডেট করতে

// payment success howar por amader success page a nia ashve.akhono succeess page ar url a akta session id tahkeve amra oi session id thke onek kichu nite parvo jemon tracking id transection id etc. akhon oi session id ta newar jonno useSearchparam use kortese

    const [paymentinfo, setpaymentinfo] = useState({})
    const [searchParams] = useSearchParams()
    const sessionId = searchParams.get('session_id')
    const axioshook = useAxiosHook()

    useEffect(() => {
        if (sessionId) {
            axioshook.patch(`/payment-success?session_id=${sessionId}`)
                .then(res => {
                    console.log(res.data)
                    setpaymentinfo({
                        trackingId: res.data.trackingId,
                transactionId: res.data.transactionId

                    })
                })
        }
    }, [sessionId, axioshook])

    return (
        <div>
            payment successfull
            <p>Trackig id : {paymentinfo.trackingId}</p>
            <p>Transaction id : {paymentinfo.transactionId}</p>
        </div>
    );
};

export default PaymentSuccess;