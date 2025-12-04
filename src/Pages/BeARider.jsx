import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import useAxiosHook from '../Components/CutomHooks/useAxiosHook';
import useContextHook from '../Components/CutomHooks/useContextHook';
import { useLoaderData } from 'react-router';
import img from '../assets/agent-pending.png'
import Swal from 'sweetalert2';

const BeARider = () => {


    const { register, handleSubmit,
        // formState: { errors },
        control } = useForm()

    const axioshook = useAxiosHook()
    const { user } = useContextHook()


    const serviceCenterData = useLoaderData()
    const modifyData = serviceCenterData.map(d => d.region)
    const Division = [...new Set(modifyData)]
    const watchsenderRegion = useWatch({ control, name: 'selectDevision' })



    const districtByRegion = (regi) => {
        const regionByDistrict = serviceCenterData.filter(c => c.region === regi)
        const district = regionByDistrict.map(reg => reg.district)
        return district
    }

    const handleRider = (data) => {
        axioshook.post('/riders', data)
            .then(res => {
                console.log(res.data)
                if (res.data.insertedId) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "your application has been submited",
                        showConfirmButton: false,
                        timer: 2000
                    })
                }
            })
    }

    return (
        <div className='w-11/12 mx-auto my-10'>

            <div className='flex items-center flex-col md:flex-row gap-10'>
                <form className='text-black font-semibold w-full md:w-1/2' onSubmit={handleSubmit(handleRider)}>
                    <p className='text-2xl  text-[03373D] '>Be a Rider</p>
                    <p className=' mb-8'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.</p>

                    {/* sender info */}
                    <div >

                        <fieldset className="fieldset ">


                            <label className="label">Your Name</label>
                            <input type="text" defaultValue={user?.displayName} className="input w-full" {...register('name')}
                                placeholder="your Name" />

                            <label className="label">Driving License Number</label>
                            <input type="number" className="input w-full" {...register('drivingLicenseNumber')}
                                placeholder="Driving License Number" />

                            <label className="label">Your Email</label>
                            <input type="email" defaultValue={user?.email} className="input w-full" {...register('email')}
                                placeholder="Your Email" />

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

                                <label className="label">Your Phone No</label>
                                <input type="number" className="input w-full" {...register('phoneNo')}
                                    placeholder="Your Phone No" />

                                <label className="label">Nid</label>
                                <input type="number" className="input w-full" {...register('nid')}
                                    placeholder="Nid No" />

                                <label className="label">Bike Brand Model and Year</label>
                                <input type="text" className="input w-full" {...register('bikeBrandModelandYear')}
                                    placeholder="Bike Brand Model and Year" />

                                <label className="label">Bike Registration Number</label>
                                <input type="number" className="input w-full" {...register('bikeRegistrationNumber')}
                                    placeholder="Bike Registration Number" />


                            </fieldset>


                            <label className="label">Tell Us About Yourself</label>
                            <textarea placeholder="Tell Us About Yourself" {...register('tellUsAboutYourself')} className="textarea textarea-md w-full"></textarea>

                        </fieldset>


                    </div>




                    <input type="submit" className='btn btn-secondary my-5 text-black' value='Apply now' />
                </form>

                <div className='md:w-1/2 w-full'>
                    <img src={img} alt="" />
                </div>
            </div>



        </div>
    );
};

export default BeARider;