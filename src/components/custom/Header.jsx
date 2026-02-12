import TrippyLogo from '../../assets/logo.png'
import { useState } from 'react'

import {Button} from '../ui/Button'
import { googleLogout } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import {useGoogleAuth} from '../../service/auth.jsx';

const Header = () => {
    // Parse user data from localStorage
    const user = JSON.parse(localStorage.getItem('user'));
    const [openDropdown, setOpenDropdown] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        googleLogout();
        localStorage.clear();
        navigate('/');
        window.location.reload(); // Refresh to update the UI state
    };

   const { login } = useGoogleAuth(() => {
        window.location.reload(); 
    });

    return (
        <div className='p-3 px-5 shadow-sm flex justify-between items-center bg-white sticky top-0 z-50'>
            <img 
                src={TrippyLogo} 
                className='h-12 cursor-pointer rounded-2xl' 
                alt="Logo" 
                onClick={() => navigate('/')} 
            />

            <div className='flex items-center gap-5'>
                {user ? (
                    <div className='flex items-center gap-3'>
                        <a href='/my-trips'>
                            <Button variant="outline" className="rounded-2xl bg-pink-100 hover:cursor-pointer">My Trips</Button>
                        </a>
                        
                        {/* Profile Dropdown */}
                        <div className='relative'>
                            <img 
                                src={user?.picture} 
                                className='h-[35px] w-[35px] rounded-full cursor-pointer' 
                                alt="User"
                                onClick={() => setOpenDropdown(!openDropdown)}
                            />

                            {openDropdown && (
                                <div className='absolute right-0 mt-3 w-48 bg-white border rounded-lg shadow-lg p-2 z-50'>
                                    <h2 className='p-2 text-sm font-bold border-b text-gray-600'>
                                        Hi, {user?.name}
                                    </h2>
                                    <h2 
                                        className='p-2 text-sm text-red-500 cursor-pointer hover:bg-gray-100 rounded-md transition-all'
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </h2>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <Button onClick={login}>Sign In</Button>
                )}
            </div>
        </div>
    );
};

export default Header;