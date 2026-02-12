import React, { useEffect, useState } from 'react';
import { getPlacePhoto } from '../../service/GlobalApi.jsx';

const DailyPlan = ({ trip }) => {
  return (
    <div className='mt-10'>
      <h2 className="font-bold text-2xl mb-5">Itinerary</h2>
      <div className="flex flex-col gap-8">
        {trip?.tripData?.itinerary?.map((day, index) => (
          <div key={index} className="border-l-4 border-blue-100 pl-4">
            <h2 className="font-bold text-lg text-blue-600 mb-4 italic">
              Day {day.day}
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              {day.places.map((place, idx) => (
                <PlaceCardItem key={idx} place={place} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

function PlaceCardItem({ place }) {
  const [photoUrl, setPhotoUrl] = useState('/placeholder.jpg');
  const [isEnlarged, setIsEnlarged] = useState(false);

  useEffect(() => {
    const fetchPhoto = async () => {
      // Assuming getPlacePhoto returns a URL string
      const url = await getPlacePhoto(place?.placeName);
      if (url) setPhotoUrl(url);
    };
    fetchPhoto();
  }, [place]);

  // Toggle modal state
  const toggleEnlarge = () => setIsEnlarged(!isEnlarged);

  return (
    <>
      {/* --- Small Card View --- */}
      <div 
        onClick={toggleEnlarge}
        className="border rounded-xl p-3 flex gap-5 shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all cursor-pointer bg-white h-full group"
      >
        <div className="relative overflow-hidden rounded-xl shrink-0">
          <img 
            src={photoUrl} 
            className="w-[110px] h-[110px] md:w-[130px] md:h-[130px] object-cover transition-transform duration-300 group-hover:scale-110" 
            alt={place.placeName} 
          />
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="font-bold text-md md:text-lg text-gray-800">{place.placeName}</h2>
            <p className="text-xs md:text-sm text-gray-500 line-clamp-2">{place.placeDetails}</p>
          </div>
          <div className='mt-2'>
            <p className="text-xs font-medium text-orange-600">⏳ {place.travelTime}</p>
          </div>
        </div>
      </div>

      {/* --- Enlarged Modal View --- */}
      {isEnlarged && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-md p-4 transition-all"
          onClick={toggleEnlarge}
        >
          <div 
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()} // Prevents closing when clicking inside the card
          >
            {/* Close Button */}
            <button 
              onClick={toggleEnlarge}
              className="absolute top-4 right-4 bg-white/80 backdrop-blur-md hover:bg-white p-2 rounded-full shadow-md z-10"
            >
              ✕
            </button>

            <img 
              src={photoUrl} 
              className="w-full h-64 md:h-80 object-cover" 
              alt={place.placeName} 
            />
            
            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <h2 className="font-extrabold text-2xl md:text-3xl text-gray-900">
                  {place.placeName}
                </h2>
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                  Featured Destination
                </span>
              </div>

              <p className="text-gray-600 leading-relaxed text-md md:text-lg mb-6">
                {place.placeDetails}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-50 rounded-lg text-xl">⏳</div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">Duration</p>
                    <p className="font-semibold text-gray-700">{place.travelTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-50 rounded-lg text-xl">🎟️</div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">Pricing</p>
                    <p className="font-semibold text-gray-700">{place.ticketPricing}</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={toggleEnlarge}
                className="w-full mt-8 bg-black text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DailyPlan;