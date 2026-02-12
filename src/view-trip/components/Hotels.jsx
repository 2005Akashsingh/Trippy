import React, { useEffect, useState } from 'react';
import { getPlacePhoto } from '../../service/GlobalApi.jsx';

const Hotels = ({ trip }) => {
  return (
    <div>
      <h2 className="font-bold text-xl mt-5 mb-5">Hotel Recommendations</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {trip?.tripData?.hotels?.map((hotel, index) => (
          <HotelCardItem key={index} hotel={hotel} />
        ))}
      </div>
    </div>
  );
};

function HotelCardItem({ hotel }) {
  const [photoUrl, setPhotoUrl] = useState('/placeholder.jpg');

  useEffect(() => {
    const fetchPhoto = async () => {
      // Searching for hotel photo
      const url = await getPlacePhoto(hotel?.hotelName);
      if (url) setPhotoUrl(url);
    };
    hotel && fetchPhoto();
  }, [hotel]);

  return (
    <div 
      onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.hotelName + ' ' + hotel.address)}`, '_blank')}
      className="hover:scale-105 transition-all cursor-pointer border rounded-xl p-3 shadow-sm h-full bg-white flex flex-col justify-between"
    >
      <img 
        src={photoUrl} 
        className="rounded-xl h-[180px] w-full object-cover" 
        alt={hotel?.hotelName} 
      />
      <div className="my-2 flex flex-col gap-1">
        <h2 className="font-bold text-black line-clamp-1">{hotel?.hotelName}</h2>
        <h2 className="text-xs text-gray-500 line-clamp-2">📍 {hotel?.address}</h2>
        <h2 className="text-sm font-semibold text-green-700 mt-1">💰 {hotel?.pricePerNight}</h2>
        <h2 className="text-sm font-medium">⭐ {hotel?.rating} stars</h2>
      </div>
    </div>
  );
}

export default Hotels;