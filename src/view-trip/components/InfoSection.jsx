import React, { useEffect, useState } from 'react';
import { getPlacePhoto } from '../../service/GlobalApi.jsx';

const InfoSection = ({ trip }) => {
  const [photoUrl, setPhotoUrl] = useState('/placeholder.jpg');

  useEffect(() => {
    const fetchPhoto = async () => {
      const locationName = trip?.userSelection?.location;
      if (locationName) {
        const url = await getPlacePhoto(locationName);
        if (url) setPhotoUrl(url);
      }
    };
    fetchPhoto();
  }, [trip]);

  // Handle both naming variations from the AI response
  const approxBudget = trip?.tripData?.totalApproxBudget || trip?.tripData?.totalApproxBudgetWithoutTravel;

  return (
    <div>
      {/* Dynamic Banner Image */}
      <img 
        src={photoUrl} 
        className='h-[340px] w-full object-cover rounded-xl shadow-md' 
        alt={trip?.userSelection?.location || "Trip Banner"} 
      />
      
      <div className='flex flex-col gap-5 mt-5'>
        <div className='flex justify-between items-center'>
            <div className='flex flex-col gap-3'>
            <h2 className='font-bold text-3xl text-gray-800'>
                {trip?.userSelection?.location}
            </h2>
            <div className='flex flex-wrap gap-3'>
                <span className='p-2 px-4 bg-blue-50 text-blue-600 rounded-full text-xs md:text-sm font-medium'>
                📅 {trip?.userSelection?.noOfDays} Days
                </span>
                <span className='p-2 px-4 bg-green-50 text-green-600 rounded-full text-xs md:text-sm font-medium'>
                💰 {trip?.userSelection?.budget} Budget
                </span>
                <span className='p-2 px-4 bg-purple-50 text-purple-600 rounded-full text-xs md:text-sm font-medium'>
                🥂 {trip?.userSelection?.traveler}
                </span>
            </div>
            </div>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            {/* Note to Remember Section */}
            {trip?.tripData?.bestTimeToVisitDestination && (
                <div className='bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-xl shadow-sm animate-in fade-in slide-in-from-left-4 duration-500'>
                    <div className='flex items-center gap-2'>
                        <span className='text-lg'>💡</span>
                        <h2 className='font-bold text-amber-800 text-sm md:text-md uppercase tracking-wide'>
                            Travel Smart: Best Time to Go
                        </h2>
                    </div>
                    <p className='mt-1 text-amber-700 text-sm md:text-base'>
                        The best time to explore <span className='font-semibold'>{trip?.userSelection?.location.split(',')[0]}</span> is 
                        <span className='font-bold italic'> {trip?.tripData?.bestTimeToVisitDestination}</span>.
                    </p>
                </div>
            )}

            {/* Approx Budget Section - Updated check */}
            {approxBudget && (
                <div className='bg-emerald-50 border-l-4 border-emerald-400 p-4 rounded-r-xl shadow-sm animate-in fade-in slide-in-from-left-4 duration-700'>
                    <div className='flex items-center gap-2'>
                        <span className='text-lg'>💵</span>
                        <h2 className='font-bold text-emerald-800 text-sm md:text-md uppercase tracking-wide'>
                            Estimated On-Ground Budget
                        </h2>
                    </div>
                    <p className='mt-1 text-emerald-700 text-sm md:text-base'>
                        An estimated budget for this trip (excluding travel costs) is 
                        <span className='font-bold italic'> {approxBudget}</span>.
                    </p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default InfoSection;