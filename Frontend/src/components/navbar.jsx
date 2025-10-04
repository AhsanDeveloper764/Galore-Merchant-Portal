import React from 'react';
import SettingDropdown from "./modal";
import DrawerABC from './Drawer';


function Navbar() {
  return (
    <div>
      <nav className="navbord flex items-center justify-between md:justify-between lg:justify-end">
      <div className='block lg:hidden ml-8'>
        <DrawerABC />
      </div>
        <div className="flex flex-wrap items-center justify-end p-5">
            <div className="flex items-center justify-center gap-1">
              <div className="border-active"></div>
              <p className="poppins-bold text-[15px]"> <span className="text-[#6A6A6A] poppins-regular text-[15px]">Hello,
              </span> Yummi Burger </p>
              <SettingDropdown />
            </div>
        </div>
      </nav>
    </div>
  );
}
export default Navbar;