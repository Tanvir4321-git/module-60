import React, { useRef } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css'
import { useLoaderData } from 'react-router';

const Map = () => {
    const position = [23.8103, 90.4125]
    const serviceCenter=useLoaderData()
    const mafRef=useRef(null)

    const handlesearch=(e)=>{
        e.preventDefault()
        const search=e.target.search.value

        const Searchlocation=serviceCenter.find(fi=>fi.district.toLowerCase().includes(search.toLowerCase()))
        if(Searchlocation){
            const cord= [Searchlocation.latitude,Searchlocation.longitude]
            mafRef.current.flyTo(cord,10)
        }
    }
    

    return (
        <div className='w-11/12 mx-auto my-20'>
            <h1 className='font-bold text-3xl'>We are available in 64 districts</h1>

<div>
<form onSubmit={handlesearch} >

    <label className="input">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input  name='search' type="search" required placeholder="Search" />
</label>
</form>

</div>

            <div className='h-[800px]'>
        <MapContainer ref={mafRef} className='h-full' center={position} zoom={8} scrollWheelZoom={false}>
<TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />

{
    serviceCenter.map(center=>    <Marker position={[center.latitude,center.longitude]}>
      <Popup>
       <strong>{center.district}</strong> <br /> <p>{center.covered_area
.join(',')}</p>
      </Popup>
    </Marker> )
}


 


        </MapContainer>
            </div>
        </div>
    );
};

export default Map;