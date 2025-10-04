import React, { useEffect, useState } from 'react';
import { Button, Modal } from 'antd';
import angle from "../assets/angle-right-small.png";
import Send from "../assets/send.png";
import comp from "../assets/Component.png";
import FoodAbc from "../assets/food.png";
import axios from 'axios';
import { toast } from 'react-toastify';

const ModalCenter = ({item,getReviews}) => {
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const [textData,settextData] = useState({
    message:  ""
  })
  const showLoading = () => {
    setOpen(true);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };  
  const handleChange = (e) => {
    settextData({...textData,[e.target.name]:e.target.value})
  }

  const handleSubmit = async () => {
    try{
      const resp = await axios.post("http://localhost:2000/review",{
        orderId: item.orderId, 
        message: textData.message
      });
      toast.success("your message has been submitted");
      console.log("Responce",resp.data);
      getReviews()
    }catch(err){
      toast.error("Something went wrong")
      console.log("Error Ocurred",err);
    }
  }

  return (
    <>
      <div className='flex items-center justify-center gap-1 '>
        <button  className='!text-[10px] !cursor-pointer !poppins-regular !text-[#FF6622]' 
        type="primary" onClick={showLoading}>See Details</button>
        <img src={angle} alt="" className="w-4 h-4" />
      </div>
      <Modal footer={null} loading={loading} open={open} onCancel={() => setOpen(false)} >

        {/* Review Header */}
        <div className="p-2.5">
            <span className='text-[14px] poppins-semibold text-[#7F7C7C]' >Review Detail</span>
        </div>

        <div className='flex item-center justify-between gap-3 p-2'>
            <div className="flex flex-col gap-4">
                <div>
                <span className="!italic text-[#565454] poppins-regular !text-[12px]">Order Information</span>
                <div className="flex flex-col gap-2 mt-6">
                    <span className='text-[#565454] poppins-regular text-[12px]'>Order ID : 
                    <span className="text-[12px] text-[#7F7C7C] poppins-regular"> {item.orderId}</span></span>
                    <span className='text-[#565454] poppins-regular text-[12px]'>Delivery Method :
                    <span className="text-[12px] text-[#7F7C7C] poppins-regular"> {item.reviewDetail.deliveryMethod}</span></span>
                    <span className='text-[#565454] poppins-regular text-[12px]'>Order Created : 
                    <span className="text-[12px] text-[#7F7C7C] poppins-regular"> {item.reviewDateTime}</span></span>
                    <span className='text-[#565454] poppins-regular text-[12px]'>Order Delivered : 
                    <span className="text-[12px] text-[#7F7C7C] poppins-regular">{item.reviewDetail.orderDelivered}</span></span>
                    <span className='text-[#565454] poppins-regular text-[12px]'>Buyer's Name : 
                    <span className="text-[12px] text-[#7F7C7C] poppins-regular"> {item.reviewDetail.buyerName}</span></span>
                    <span className='text-[#565454] poppins-regular text-[12px]'>Courier's Name : 
                    <span className="text-[12px] text-[#7F7C7C] poppins-regular"> {item.courier}</span></span>
                    <span className='text-[#565454] poppins-regular text-[12px]'>Contact No : 
                    <span className="text-[12px] text-[#7F7C7C] poppins-regular"> {item.reviewDetail.contactNo}</span></span>
                </div>
                </div>
                <div>
                    <p className='text-[#565454] poppins-regular text-[14px]'>Products Details</p>
                    <div className="flex items-start gap-2 mt-4 ">
                      <img src={FoodAbc} alt="" className="w-16 h-16 rounded" />
                      <div className="flex items-center justify-center">
                        <div className="flex flex-col">
                        {item?.reviewDetail?.products.map((pro,i)=>{
                          return (
                            <div key={i}>
                              <p className='text-[#2E3138] poppins-regular text-[12px]'>Name : {pro.name}</p>
                              <span className="text-[12px] text-[#7F7C7C] poppins-regular">Size : {pro.size}</span><br />
                              <span className="text-[12px] text-[#7F7C7C] poppins-regular">Type of Rice : {pro.typeOfRice}</span>
                            </div>
                          )
                        })}
                        </div>
                      </div>
                    </div>
                </div>
                </div>

            <div>
                <span className="!italic text-[#565454] poppins-regular text-[12px]">Review Content</span>
                <div className="border border-white shadow-[0px_4px_4px_0px_#00000040] rounded-none mt-6 p-2 w-[300px]">
                  <div className="flex items-center gap-2 border-b border-b-[#F0F0F0] pb-2">
                    <button onClick={handleSubmit} className="flex !items-center justify-center bg-[var(--orange)] text-white rounded-[2px] py-1 px-2 cursor-pointer text-[11px]">
                        <img src={Send} alt="Send" className="w-6 h-5" />
                        <span className='text-white poppins-regular text-[12px]'>Send</span>
                    </button>
                    <p className='text-[10px] poppins-regualr text-[#868383]'>Reply to customer : {item.reviewDetail.buyerName}</p>
                  </div>
                    <div className="mt-2 relative ">
                      <textarea
                        maxLength={200}
                        placeholder=""
                        rows={6}
                        onChange={handleChange}
                        name="message"
                        className="w-full p-2 text-sm resize-none border-none outline-none text-[12px]"
                      />
                      <span className="absolute bottom-1 right-2 text-[10px] !text-[#D3D3D3]">0/200</span>
                    </div>
                  </div>

                  <div className='mt-2 w-[300px]' style={{ border: "1px solid #FFFFFF", boxShadow: "0px 4px 4px 0px #00000040", borderRadius: "2px" }}>
                    <div className="p-3 text-[10px]">
                      <div className="flex gap-1 items-start justify-between mb-3">
                        <div className='flex items-center gap-1'>
                          <div className='flex items-center'>
                            <img src={comp} alt='' className='w-[50px] h-[50px]' />
                          </div>
                          <div className="flex flex-col gap-1 items-start">
                            <p className="text-[11px] poppins-regular text-[#000000E0]">{item.reviewDetail.buyerName}</p>
                            <span className='text-[#7F7C7C] text-[10px] poppins-regular'>OrderCreated : {item.reviewDateTime}</span>
                          </div>
                        </div>
                      </div>


                      <div className="flex items-start gap-2 mb-0">
                        <img src={FoodAbc} alt="" className="w-[50px] h-[50px] rounded-lg" />
                        <div className="flex flex-col gap-1 mt-2">
                        {
                          item.reviewDetail.products.map((pro,i)=>{
                            return (
                              <div key={i}>
                                <span className='text-[#7F7C7C] text-[10px] poppins-regular'>Name : {pro.name}</span>
                              </div>
                            )
                          })
                        }
                        <span className='text-[#7F7C7C] text-[10px] poppins-regular'>Order Delivered : {item.reviewDetail.orderDelivered}</span>
                        <span className='text-[#7F7C7C] text-[10px] poppins-regular'>Message : {item.message}</span>
                        </div>
                      </div>
                    </div>
                  </div>
            </div>
        </div>
      </Modal>
    </>
  );
};

export default ModalCenter;