import React from 'react'
import { Button } from '../ui/Button'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className='flex flex-col items-center mx-50 gap-9'>
        <h1 className='font-extrabold text-[50px] mt-16 text-center'>
            <span className='text-red-400'>Vacay Mode ON</span> — Discover, Explore, Vibe — AI Will Handle the Planning
        </h1>
        <p className='text-xl text-gray-500 text-center'>Turn your dream destination into a personalized travel plan — curated in seconds based on your style, budget, and vibe.</p>
        <Link to="/create-trip"> 
            <Button>Get Started, It's Free</Button>
        </Link>
    </div>
  )
}

export default Hero