import React, { useState } from 'react'
import GaloreIcon from '../assets/imageGaloreInIcon.png'
import HomeIcon from "../assets/home.png"
import { Link } from 'react-router-dom';
import Drop from '../components/dropdown';
import { Button } from 'antd';

function Sidebar() {
  const [close , setClose] = useState(false);
  
  const onClose = () => {
    setClose(!close)
  }

  return (
    <div className='rounded-tr-[60px] w-[300px] h-screen' style={{background:'var(--sideGradient)'}}>
      <Link to={'/'}>
        <div className='flex items-center justify-center flex-col'>
        <div className='mb-3 mt-14'>
            <img src={GaloreIcon} alt="" className='w-16 h-16' />
        </div>
            <span className='text-[#FFFFFF] poppins-bold text-[15px]'>Galore Merchant Portal</span>
            <span className='text-[#FFC9B1] poppins-regular text-[12px]'>Version 1.0.0 DEV</span>
        </div>
      </Link>
        <Link to={"/dashboard"}>
          <div className="flex items-center gap-4 ml-5 mt-8">
            <img src={HomeIcon} alt='HomeIcon' className='w-5' />
            <span className='!text-[14px] pt-1.5 font-bold text-[#FFFFFF] poppins-regular'>
            Home Overview</span>
          </div>
        </Link>
        
      <div className='ml-5 mr-6'>
          <Drop />
      </div>
    </div>
  )
}

export default Sidebar;