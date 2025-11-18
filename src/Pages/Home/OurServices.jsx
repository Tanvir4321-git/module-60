import React from 'react';
import img from '../../assets/service.png'

const OurServices = () => {


   const data = [
  {
    id: 1,
    img: img,
    title: 'Express  & Standard Delivery',
    description:
      "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
    bg: "white",
  },
  {
    id: 2,
    img: img,
    title: "Nationwide Delivery",
    description:
      "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
    bg: "#D2EB4E",
  },
  {
    id: 3,
    img: img,
    title: "Fulfillment Solution",
    description:
      "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
    bg: "white",
  },
  {
    id: 4,
    img: img,
    title: "Cash on Home Delivery",
    description:
      "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
    bg: "white",
  },
  {
    id: 5,
    img: img,
    title: "Corporate Service / Contract In Logistics",
    description:
      "Customized corporate services which includes warehouse and inventory management support.",
    bg: "white",
  },
  {
    id: 6,
    img: img,
    title: "Parcel Return",
    description:
      "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
    bg: "white",
  },
];



    return (
        <div className='bg-[#03373d] my-14 ' >
            <div className='w-11/12 mx-auto'>
                <h1 className='font-extrabold text-[40px] text-center py-4 text-white'>
                    Our Services
                </h1>
                <p className='text-center text-white pb-4'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to <br /> business shipments — we deliver on time, every time.</p>
                <div className="grid grid-cols-3 gap-5 py-8">
                    {data.map((item) => (
                        <div
                            key={item.id}
                            className="p-6 rounded-2xl shadow-lg h-full"
                            style={{ backgroundColor: item.bg }}
                        >
                            <img className='mx-auto mb-3 bg-[#deecba] rounded-full p-2' src={item.img} alt="" />
                            <h2 className="font-bold text-xl mb-3 text-center">{item.title}</h2>
                            <p className="text-gray-700 text-center">{item.description}</p>
                        </div>
                    ))}
                </div>

            </div>

        </div>
    );
};

export default OurServices;