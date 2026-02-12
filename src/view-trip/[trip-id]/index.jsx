import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { db } from '../../service/firebase.jsx';
import { doc, getDoc } from 'firebase/firestore';
import InfoSection from '../components/InfoSection.jsx';
import Hotels from '../components/Hotels.jsx';
import DailyPlan from '../components/DailyPlan.jsx';

const ViewTrip = () => {
  const { tripId } = useParams();
  const [trip, setTrip] = useState(null);

  

  useEffect(() => {
    const GetTripData = async () => {
    const docRef = doc(db, "AItrip", tripId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      setTrip(docSnap.data());
    } else {
      console.log("No such document!");
    }
  };
    tripId && GetTripData();
  }, [tripId]);

  if (!trip) return <div className="p-10 text-center">Loading Trip...</div>;

  return (
    <div className='p-10 md:px-20 lg:px-44 xl:px-56 flex flex-col gap-10'>
      <InfoSection trip={trip} />
      <Hotels trip={trip} />
      <DailyPlan trip={trip} />
    </div>
  );
};

export default ViewTrip;