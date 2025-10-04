import React from 'react'
import Layout from '../components/Layout';
import Dollar from "../assets/dollar-receive-square.png"
import { CheckCircleFilled } from "@ant-design/icons";
import check from "../assets/check-circle.png"

export default function BalanceDetail() {
    return (
    <>
    <Layout>
      <div className="contentABC !p-0 w-[70%]">
      <div className="flex items-center gap-1 border-b-2 border-[#EBEBEB] ">
        <div className="flex items-center gap-1 p-4">
          <img src={Dollar} alt="Shopee" className="w-6 h-6" />
          <h3 className='poppins-medium text-[14px]' >Automated Withdrawal</h3>
          <div className="flex items-center gap-1 ml-2">
            <img src={check} className="w-5 h-5" />
            <span className="text-green-500 text-[12px] poppins-regular" >
              Completed
            </span>
          </div>
        </div>
      </div>
      <div className="flex justify-between p-7 mb-18">
        <div className="flex gap-8">
          <div className="flex flex-col gap-4">
            <span className='text-[10px] poppins-regular' style={{color:"#9C9C9C" }}>Create Time</span>
            <span className='text-[10px] poppins-regular' style={{color:"#9C9C9C" }}>Withdrawal ID</span>
            <span className='text-[10px] poppins-regular' style={{color:"#9C9C9C" }}>Complete Time</span>
            <span className='text-[10px] poppins-regular' style={{color:"#9C9C9C" }}>Withdraw To</span>
            <span className='text-[10px] poppins-regular' style={{color:"#9C9C9C" }}>Amount to withdraw</span>
          </div>
          <div className="flex flex-col gap-4">
            <span className='text-[10px] poppins-regular' style={{color:"#9C9C9C" }}>20/11/2024 02:31PM</span>
            <span className='text-[10px] poppins-regular' style={{color:"#9C9C9C" }}>12532465475685612</span>
            <span className='text-[10px] poppins-regular' style={{color:"#9C9C9C" }}>21/11/2024 12:33PM</span>
            <span className='text-[10px] poppins-regular' style={{color:"#9C9C9C" }}>MAYBANK BANKING BHD (MAYBANK) *****5479</span>
            <span className='text-[10px] poppins-regular' style={{color:"#9C9C9C" }}>-RM347.75</span>
          </div>
        </div>  

        <div className="flex flex-col items-end justify-start">
          <h2 className='text-[27px] poppins-semibold' style={{color:"#000000" }}>RM-347.75</h2>
          <span className='text-[10px] poppins-regular' style={{color:"#9C9C9C" }}>Seller Balance: RM 36,288.45</span>
        </div>
      </div>
    </div>
        </Layout>
    </>
    )
}
