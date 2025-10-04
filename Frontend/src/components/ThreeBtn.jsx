import React from 'react';
import { Link } from 'react-router-dom';

const Threebtn = ({click,onSearch,onReset}) => {
  return <>
    <section className='flex justify-between mt-5'>
        <div className='flex items-center gap-4' >
          <button onClick={onReset}  className='btn-tabs poppins-regular !text-[14px] hover:!bg-[#f62]' 
          style={{ background: "#F28500" }}>Reset</button>
          <button onClick={onSearch} className='btn-tabs poppins-regular !text-[14px] 
          bg-gradient-to-b from-[#3F66DC] to-[#8795FF] hover:bg-none hover:!bg-[#3f66dc] hover:!text-white'>Search</button>
        </div>
        <div className='btn-tabs poppins-regular !text-[14px] bg-[#AAAAAA] text-center hover:bg-[var(--orange)]'>
          <Link to={click} style={{textDecorLink:"none",color:"white"}}>Add New</Link>
        </div>
    </section>
  </>
}

export default Threebtn;