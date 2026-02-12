import React, { useEffect, useState } from 'react';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../service/firebase';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { getPlacePhoto } from '../../service/GlobalApi.jsx';

const MyTrip = () => {
    const [userTrips, setUserTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        GetUserTrips();
    }, []);

    const GetUserTrips = async () => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user) {
            navigate('/');
            return;
        }

        setLoading(true);
        try {
            const q = query(collection(db, 'AItrip'), where('userEmail', '==', user?.email));
            const querySnapshot = await getDocs(q);
            const trips = [];
            querySnapshot.forEach((doc) => {
                trips.push({ id: doc.id, ...doc.data() });
            });
            setUserTrips(trips);
        } catch (error) {
            console.error("Error fetching trips:", error);
            toast.error("Failed to load trips.");
        } finally {
            setLoading(false);
        }
    };

    const deleteTrip = async (tripId) => {
        try {
            await deleteDoc(doc(db, "AItrip", tripId));
            setUserTrips(userTrips.filter(trip => trip.id !== tripId));
            toast.success("Trip deleted successfully!");
        } catch (error) {
            console.error("Error deleting trip:", error);
            toast.error("Error deleting trip.");
        }
    };

    return (
        <div className='p-10 md:px-20 lg:px-44 xl:px-56 min-h-screen'>
            <h2 className='font-bold text-3xl mb-10'>My Trips</h2>
            
            <div className='grid grid-cols-2 md:grid-cols-3 gap-5'>
                {loading ? (
                    [1, 2, 3, 4, 5, 6].map((item, index) => (
                        <div key={index} className='h-[220px] w-full bg-gray-200 animate-pulse rounded-xl'></div>
                    ))
                ) : userTrips.length > 0 ? (
                    userTrips.map((trip) => (
                        <UserTripCardItem 
                            key={trip.id} 
                            trip={trip} 
                            onDelete={() => deleteTrip(trip.id)} 
                        />
                    ))
                ) : (
                    <div className='col-span-full text-center mt-20'>
                        <h2 className='text-xl text-gray-500'>No trips found. Start planning one!</h2>
                    </div>
                )}
            </div>
        </div>
    );
};

// Sub-component to handle individual photo fetching
function UserTripCardItem({ trip, onDelete }) {
    const navigate = useNavigate();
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

    return (
        <div className='relative group border rounded-xl p-3 hover:shadow-lg transition-all bg-white'>
            <div onClick={() => navigate('/view-trip/' + trip.id)} className='cursor-pointer'>
                <img 
                    src={photoUrl} 
                    className='rounded-xl h-[180px] w-full object-cover' 
                    alt={trip?.userSelection?.location}
                />
                <div className='mt-3 flex flex-col gap-1'>
                    <h2 className='font-bold text-lg text-black line-clamp-1'>{trip?.userSelection?.location}</h2>
                    <h2 className='text-sm text-gray-500'>
                        {trip?.userSelection?.noOfDays} Days | {trip?.userSelection?.budget} Budget
                    </h2>
                </div>
            </div>
            
            {/* Delete Button */}
            <button 
                onClick={(e) => {
                    e.stopPropagation();
                    if(window.confirm("Are you sure you want to delete this trip?")) {
                        onDelete();
                    }
                }}
                className='absolute top-4 right-4 p-2 bg-white/80 hover:bg-red-600 text-red-600 hover:text-white rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-md'
            >
                🗑️
            </button>
        </div>
    );
}

export default MyTrip;