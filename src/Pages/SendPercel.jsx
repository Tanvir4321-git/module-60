import React from 'react';
import { useForm, useWatch, Watch } from 'react-hook-form';
import { useLoaderData, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import useAxiosHook from '../Components/CutomHooks/useAxiosHook';
import useContextHook from '../Components/CutomHooks/useContextHook';

const SendPercel = () => {
    const navigate=useNavigate()
    const { register, handleSubmit,
        // formState: { errors },
        control } = useForm()

    const axioshook = useAxiosHook()
    const { user } = useContextHook()

    //set holo Set হলো JavaScript-এর একটা built-in ডাটা স্ট্রাকচার, যেটা repeat / duplicate value রাখে না।মানে, একই ভ্যালু যদি বারবার থাকে — Set সেগুলোকে একবারই রাখবে। aikhane protita district ar jonno protiver division/region ase . orthat protita divison akadik bar ase but amra to division gulo akver kore dekhavo. tai set use kora and agulo k abar map korvo tai array ar mode rakha

    // watch('selectDevision') হল react-hook-form এর একটি ফাংশন
    // তুমি input change করলে watch তা সাথে সাথে detect করে।
    // মানে, ইউজার কোন division select করলো → সেই value watchRegion-এ instant পাওয়া যাবে।

    const serviceCenterData = useLoaderData()
    const modifyData = serviceCenterData.map(d => d.region)
    const Division = [...new Set(modifyData)]
    const watchsenderRegion = useWatch({ control, name: 'selectDevision' })
    const watchreciverRegion = useWatch({ control, name: 'receiverDevision' })


    const districtByRegion = (regi) => {
        const regionByDistrict = serviceCenterData.filter(c => c.region === regi)
        const district = regionByDistrict.map(reg => reg.district)
        return district
    }



    const handleSend = (data) => {
        console.log(data)
        const similardistrict = data.selectDistrict === data.receiverDistrict;
        const isdocument = data.parcelType === 'document'

        let cost = 0
        const Weight = parseFloat(data.ParcelWeight)

        if (isdocument) {
            cost = similardistrict ? 60 : 80
        }
        else {
            if (Weight <= 3) {
                cost = similardistrict ? 110 : 150
            }
            else {
                const extraweight = Weight - 3
                cost = similardistrict ? 110 + extraweight * 40 : 150 + extraweight * 40 + 40
            }
        }

        data.cost = cost
        Swal.fire({
            title: "Are you want to go ahead?",
            text: `you have to pay ${cost}!`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "confirm and go for pay!"
        }).then((result) => {
            if (result.isConfirmed) {

                axioshook.post('/parcels', data)
                    .then(() => {
                     navigate('/dashboard/myParcel')

                        Swal.fire({
                            position: "top-end",
                            icon: "success",
                            title: "Please pay your amount",
                            showConfirmButton: false,
                            timer: 1500
                        })

                    })


            }
        });
    }

    return (
        <div className='w-11/12 mx-auto  bg-white p-12 my-14 rounded-[10px]'>

            <h1 className='text-[56px] font-extrabold text-[03373D]'>Send A Parcel</h1>
            <p className='text-[24px] font-extrabold text-[03373D] pb-8 mb-8 border-b-2 border-gray-200'>Enter your parcel details</p>

            <form className='text-black font-semibold' onSubmit={handleSubmit(handleSend)}>

                {/* document */}
                <div>
                    <label className="label mr-4">
                        <input type="radio" value='document' {...register('parcelType')} className='radio' defaultChecked />
                        Document</label>
                    <label className="label">
                        <input type="radio" value='non-document' {...register('parcelType')} className='radio' />
                        Non-Document</label>
                </div>

                {/* parcel info */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
                    <fieldset className="fieldset ">
                        <label className="label"> Parcel Name</label>
                        <input type="text" className="input w-full" {...register('ParcelName')}
                            placeholder=" Parcel Name" />
                    </fieldset>
                    <fieldset className="fieldset ">
                        <label className="label"> Parcel Weight (KG)</label>
                        <input type="number" className="input w-full" {...register('ParcelWeight')}
                            placeholder=" Parcel Weight (KG)" />
                    </fieldset>
                </div>

                {/* two column */}

                {/* sender info */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>

                    <fieldset className="fieldset ">
                        <p className='text-[16px]  text-[03373D] '>Sender Details</p>

                        <label className="label">Sender Name</label>
                        <input type="text" defaultValue={user?.displayName} className="input w-full" {...register('SenderName')}
                            placeholder="Sender Name" />

                        <label className="label">Sender Email</label>
                        <input type="email" defaultValue={user?.email} className="input w-full" {...register('Senderemail')}
                            placeholder="Sender Email" />

                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Select your Division</legend>
                            <select defaultValue="Pick a Division" {...register('selectDevision')} className="select w-full">
                                <option disabled={true}>Pick a Division</option>

                                {
                                    Division.map((div, i) => <option key={i}>{div}</option>)
                                }

                            </select>

                        </fieldset>

                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Select your District</legend>
                            <select defaultValue="Pick a District" {...register('selectDistrict')} className="select w-full">
                                <option disabled={true}>Pick a District</option>

                                {
                                    districtByRegion(watchsenderRegion).map((rig, i) => <option key={i}>{rig}</option>)
                                }

                            </select>

                        </fieldset>



                        <label className="label">Sender Phone No</label>
                        <input type="number" className="input w-full" {...register('SenderPhoneNo')}
                            placeholder="Sender Phone No" />


                        <label className="label">Pickup Instruction</label>
                        <textarea placeholder="Pickup Instruction" {...register('PickupInstruction')} className="textarea textarea-md w-full"></textarea>

                    </fieldset>

                    {/* reciver info */}
                    <fieldset className="fieldset ">
                        <p className='text-[16px]  text-[03373D] '>Receiver Details</p>

                        <label className="label">Receiver Name</label>
                        <input type="text" className="input w-full" {...register('ReceiverName')}
                            placeholder="Receiver Name" />

                        <label className="label">Receiver Email</label>
                        <input type="text" className="input w-full" {...register('Receiveemail')}
                            placeholder="Receive Email" />


                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Receiver Division</legend>
                            <select defaultValue="Pick a Division" {...register('receiverDevision')} className="select w-full">
                                <option disabled={true}>Pick a Division</option>

                                {
                                    Division.map((div, i) => <option key={i}>{div}</option>)
                                }

                            </select>

                        </fieldset>


                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Receiver District</legend>
                            <select defaultValue="Pick a District" {...register('receiverDistrict')} className="select w-full">
                                <option disabled={true}>Pick a District</option>

                                {
                                    districtByRegion(watchreciverRegion).map((rig, i) => <option key={i}>{rig}</option>)
                                }

                            </select>

                        </fieldset>


                        <label className="label">Receiver Phone No</label>
                        <input type="number" className="input w-full" {...register('ReceiverPhoneNo')}
                            placeholder="Receiver Phone No" />



                        <label className="label">Delivery Instruction</label>
                        <textarea placeholder="Delivery Instruction" {...register('DeliveryInstruction')} className="textarea textarea-md w-full"></textarea>


                    </fieldset>
                </div>



                <p className='text-[14px] font-normal mt-3'>* PickUp Time 4pm-7pm Approx</p>

                <input type="submit" className='btn btn-secondary my-5 text-black' value='Proceed to Confirm Booking' />
            </form>

        </div>
    );
};

export default SendPercel;