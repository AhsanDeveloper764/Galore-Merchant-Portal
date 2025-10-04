import React, { useState } from 'react'
import Layout from "../components/Layout";
import TrackingImg from '../assets/file-text.png';
import Truck from "../assets/truck.png";
import Store from "../assets/store.png";
import { MdOutlineRadioButtonChecked } from "react-icons/md";
import MapPin from "../assets/Map-Pin 1.png";
import component from "../assets/Component.png";
import Clock from "../assets/Clock.png";
import PayCard from "../assets/CreditCard.png";
import TrackingFood from "../assets/TrackImg.png";
import Map from "../assets/Map.png";
import TimelineAbc from './Timeline';
import { Col, Divider, Row } from 'antd';
import Reedem from "../assets/coins.webp";
import tip from"../assets/Tip.webp";

const Tracking = () => {
  const [activeTip, setActiveTip] = useState(null);
  const toggleAbc = (tip) => {
    setActiveTip(tip);
  };

  return <>
    <Layout>
      <section className="contentABC !bg-[var(--background2)] !p-0 !pr-7">
        <div className='border-b-2 border-[#EBEBEB]'>
          <div className='flex items-center gap-3 p-5'>
            <img src={TrackingImg} alt='' />
            <h1 className='poppins-semibold !text-black !text-[18px]'>Tracking Order</h1>
          </div>
        </div>

        <Row>
        <div className='p-8 flex items-start justify-between gap-6'>
        <Col xs={24} xl={14} >
            <div className='flex flex-col gap-[1px]'>
            <div className='border-1 p-[15px_20px] bg-[#444444] text-white rounded-tl-[5px] rounded-tr-[5px]' >
              <h1 className='text-center !text-[21px] poppins-medium !text-white'>Order Summary : #13955</h1>
            </div>
            <div className='flex items-center justify-evenly border-none bg-[linear-gradient(90deg,_#FF6622_0%,_#FF9100_100%)] p-2'>
              <div className='py-3'>
                <h2 className='text-white text-[14px] poppins-bold' >Home Delivery</h2>
                <span className='text-white text-[11px] poppins-regular'>Sit Back and We Deliver for You.</span>
              </div>
              <div className='bg-[#D9D9D9] rounded-[20px] flex items-center justify-between gap-3 p-1.5 w-20'>
                <div className='bg-[#FFFFFF] rounded-xl w-18 p-1 flex items-center justify-center'>
                  <img src={Truck} alt='' className='w-32' />
                </div>
                <div>
                  <img src={Store} alt='' className='w-12' />
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-md text-sm">
              {/* Address */}
              <div className="flex items-start gap-3">
                <img src={MapPin} alt='' className="mt-1" />
                <div className='flex flex-col items-start gap-1'>
                  <p className="text-[#878e9b] text-[14px] poppins-medium">Delivery Address</p>
                  <p className="text-[#2E3138] text-[12px] poppins-regular">80 Banastre Road, Southport, PR8 5BA</p>
                  <div className='flex items-center gap-2' >
                    <img src={component} alt='' className='w-6' />
                    <p className="poppins-regular text-[12px] text-[#565c67]">Bryan Lee  |  +6016-5531481</p>
                  </div>
                </div>
              </div>
              <div className='axb'>
                <Divider/>
              </div>


              {/* Delivery Time */}
              <div className="flex items-start gap-3 mb-3">
                <img src={Clock} alt='' className="text-gray-500 mt-1" />
                <div>
                  <p className="text-[#878e9b] text-[14px] poppins-medium">Delivery Time</p>
                  <p className="text-[#2E3138] text-[12px] poppins-regular">Now - 9:55PM, Today 24/09</p>
                </div>
              </div>
              <div className='axb'>
                <Divider/>
              </div>

              {/* Payment Method */}
              <div className="flex items-start gap-3 mb-3">
                <img src={PayCard} alt='' className="text-gray-500 mt-1" />
                <div>
                  <p className="text-[#878e9b] text-[14px] poppins-medium">Payment Method</p>
                  <p className="text-[#2E3138] text-[12px] poppins-regular">Galore Pay</p>
                </div>
              </div>

              {/* Items */}
              <div className=" py-3 mb-3">
                <div className="py-3">
                  <p className="text-[#2E3138] text-[14px] poppins-medium mb-3">Chellas Arepa Kitchen</p>
                  <div className='flex items-center justify-between gap-2' >
                    <div className='flex items-start gap-3'>
                      <img src={TrackingFood} alt='' className='w-18 rounded-lg' />
                      <div className='flex flex-col gap-1'>
                        <p className="text-[#171717] text-[13px] poppins-regular">Fried rice with sausages</p>
                        <p className="text-[#565c67] text-[11px] poppins-regular">Size L, Extra sweet and sour chicken, Extra roast pork</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between mt-1">
                      <span className='text-[12px] poppins-regular text-[#1717171]'>1x</span>
                      <p className='text-[12px] poppins-regular text-[#565c67]'>RM22.00</p>
                    </div>
                  </div>
                </div>
                <div className='axb'>
                    <Divider/>
                </div>

                <div className="py-3">
                  <p className="font-semibold text-gray-800 mb-3">Chellas Arepa Kitchen</p>
                  <div className='flex items-center justify-between gap-2' >
                    <div className='flex items-center gap-3'>
                      <img src={TrackingFood} alt='' className='w-18 rounded-lg' />
                      <div className='flex flex-col gap-1'>
                        <p className="font-medium">Fried rice with sausages</p>
                        <p className="text-xs text-gray-500">Size L, Extra sweet and sour chicken, Extra roast pork</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between mt-1">
                      <span className='text-[12px] poppins-regular text-[#1717171]'>1x</span>
                      <p className='text-[12px] poppins-regular text-[#565c67]'>RM22.00</p>
                    </div>
                  </div>
                </div>
                <div className='axb'>
                    <Divider/>
                </div>


              </div>

              {/* Pricing Details */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#565C67] text-[14px] poppins-regular">Subtotal (1 items)</span>
                  <span className="text-[#2E3138] text-[14px] poppins-regular">RM42.00</span>
                </div>
                <div className='axb'>
                    <Divider/>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#565C67] text-[14px] poppins-regular">Shipping Fee</span>
                  <span className="text-[#2E3138] text-[14px] poppins-regular">RM2.00</span>
                </div>
                <div className='axb'>
                    <Divider/>
                </div>
                <div className="flex justify-start items-center gap-2">
                  <img src={Reedem} alt="" className='w-6' />
                  <span className="poppins-medim text-[#171717] text-[14px]">Redeem galore points</span>
                </div>
                <div className='axb'>
                    <Divider/>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#565C67] text-[14px] poppins-regular">Galore Point Discount</span>
                  <span className="text-[#2E3138] text-[14px] poppins-regular">RM0.00</span>
                </div>
                <div className='axb'>
                    <Divider/>
                </div>
              </div>

              {/* Tips */}
              <div className="mt-4">
                <div className='flex items-center justify-start gap-1 mb-2'>
                    <img src={tip} alt="" className='w-6' />
                    <p className="font-medium mb-2">Tips for Courier</p>
                </div>
                <div className="flex ml-6 gap-2">
                <div className="flex ml-6 gap-2">
                {["None", "RM2.00", "RM3.00", "RM5.00", "Other"].map((tip) => (
                <button
                  key={tip}
                  onClick={() => toggleAbc(tip)}
                  className={`px-4 py-2 rounded border-none text-xs cursor-pointer ${
                    activeTip === tip
                      ? "bg-[#FCF0EB] text-[#FF6622]"
                      : "bg-[#f4f4f6] text-[#565c67]"
                  }`}
                >{tip}</button>))}
                </div>
                </div>
                <div className='axb'>
                    <Divider/>
                </div>
                <div className="flex justify-between mt-2">
                  <span >Tips for Courier</span>
                  <span>RM2.00</span>
                </div>
              </div>
              <div className='axb'>
                    <Divider/>
              </div>
              

              {/* Total */}
              <div className="flex justify-between mt-4 font-semibold text-lg">
                <span className='poppins-medium text-[18px]'>Total</span>
                <span className='text-[#FF6622] text-[18px] poppins-medium'>RM23.09</span>
              </div>
              {/* <div className='flex items-end justify-end flex-col'> */}
                <p className="text-xs text-end text-gray-400">Tax included, where applicable</p>
              {/* </div> */}

              {/* Bottom Bar */}
              <div className="bg-orange-500 text-white text-center mt-4 py-2 rounded-md poppins-medium">
                Total Amount Paid - RM23.09
              </div>
            </div>
          </div>
        </Col>

        <Col xs={24} xl={10}>
            <div>
                <div>
                    <img src={Map} alt='' />
                </div>
            <div className='mt-16' >
              <TimelineAbc />
            </div>
            </div>
        </Col> 
        </div>

        </Row>
        
      </section>
    </Layout>
  </>
}

export default Tracking;