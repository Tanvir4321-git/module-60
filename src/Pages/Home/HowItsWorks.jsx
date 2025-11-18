import React from 'react';
import { BsCashCoin } from 'react-icons/bs';
import { TbTruckDelivery } from 'react-icons/tb';


const HowItsWorks = () => {

const data = [
  {
    id: 1,
    icon: TbTruckDelivery,
    title: "Booking Pick & Drop",
    description: "Experience ultra-fast loading and optimized performance for a smooth user experience."
  },
  {
    id: 2,
    icon:BsCashCoin  ,
    title: "Cash On Delivery",
    description: "From personal packages to business shipments — we deliver on time, every time."
  },
  {
    id: 3,
    icon: TbTruckDelivery,
    title: "Delivery Hub",
    description: "From personal packages to business shipments — we deliver on time, every time"
  },
  {
    id: 4,
    icon: TbTruckDelivery,
    title: "Booking SME & Corporate",
    description: "From personal packages to business shipments — we deliver on time, every time."
  }
];




    return (
        <div className='w-11/12 mx-auto my-10'>
            <h2 className='text-[03373D] font-semibold text-3xl my-5'>How it Works</h2>
            <div className='grid grid-cols-4 items-stretch gap-3'>

            {
                data.map(d=>  <div className='p-5 flex flex-col  gap-3 bg-white shadow-2xl'>
         <d.icon size={45} color="#0A73FF" />
            <h1 className='text-[03373D] font-bold  text-[20px]'>{d.title}</h1>
               <p className='text-[606060] font-bold grow'>{d.description}</p>
               
             </div> )
          
                
            }
            </div>
        </div>
    );
};

export default HowItsWorks;