import React, { useRef } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css'
import { useLoaderData } from 'react-router';
const Coverage = () => {
    const position = [23.6850, 90.3563]
    const serviceCenter = useLoaderData()
    const mapRef = useRef(null)
    const handleSearch = (e) => {
        e.preventDefault()
        const location = e.target.place.value
        const district = serviceCenter.find(c => c.district.toLowerCase().includes(location.toLowerCase()))
        if(district){
            const coord = [district.latitude, district.longitude]
            console.log(coord)
            mapRef.current.flyTo(coord, 14)
        }
    }

    return (
        <div className='space-y-5 p-8 lg:p-15'>
            <h1 className='text-secondary text-5xl font-bold'>We are available in 64 districts</h1>

            <form onSubmit={handleSearch} className="join">
                <input className="input join-item" name="place" type='text' placeholder="Area" />
                <button className="btn join-item rounded-r-full bg-[#CAEB66]">Search</button>
            </form>

            <div className='w-full h-[600px]'>
                <MapContainer center={position} zoom={8} scrollWheelZoom={false} className='h-[600px]' ref={mapRef}>
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {
                        serviceCenter.map(center => <Marker key={center.district} position={[center.latitude ,center.longitude]}>
                            <Popup>
                                <strong>{center.district}</strong> <br /> Service Area: {center.covered_area.join(',')}
                            </Popup>
                        </Marker>)
                    }
                </MapContainer>
            </div>
        </div>
    );
};

export default Coverage;