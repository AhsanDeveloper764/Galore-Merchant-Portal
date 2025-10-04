import React,{useState} from 'react'
import ReusableTable from "../components/maintable";
import Layout from "../components/Layout";
import SwitchToggle from "../components/switch";
import sigma from "../assets/sigma.png";
import food from "../assets/food.png";
import ProductFilter from "../components/filter";
import Twobtn from "../components/TwoBtn";
import icon from "../assets/Vector-(2).png";
import dollar from "../assets/sack-dollar.png"
import { Link } from 'react-router-dom';


const RefundManagment = () => {

  const productColumns = [
    {
      title: "Product",
      dataIndex: "name",
      key: "name",
    //   width:"50px",
    },
    {
      title: "Cart Amount",
      dataIndex: "CartAmount",
      key: "CartAmount",
    //   width:"100px",
    },
    {
      title: "Refund Amount",
      dataIndex: "RefundAmount",
      key: "RefundAmount",
    //   width:"100px",
    },
    {
      title: "Refund Reason",
      dataIndex: "RefundReason",
      key: "RefundReason",
      width:"130px",
      align:"center",
    },
    {
      title: "Order Status",
      dataIndex: "OrderStatus",
    //   width:"50px",
      align:"center",
      key: "OrderStatus",
    },
    {
      title: "Updated",
      dataIndex: "Updated",
      align:"center",
    //   width:"50px",
      key: "Updated",
    },
    {
      title: "Refund Status",
      dataIndex: "RefundStatus",
    //   width:"50px",
      align:"center",
      key: "RefundStatus",
    },
    {
      title: "Action",
      dataIndex: "Action",
    //   width:"50px",
      align:"center",
      key: "Action",
    },
  ];

  const productData = Array.from({length:500},(_,i)=>({
    id:i+1
  }));


  const data = productData?.map((a,i)=>{
  const id = i + 1;
  const isEven = id % 2 === 0;
  const statusColor = isEven ? "#50A84C" : "#FF0000";

  return {
    id,
    name: <>
    <div className='flex items-start gap-5 flex-col w-[240px]'>
        <div className="flex item-center gap-2">
            <img src={food} className="w-28 h-24 rounded-lg" alt="" />
        <div className='flex flex-col'>
            <p className='poppins-regular text-[12px]'>MEEHUN TOMATO</p>
            <p className='poppins-regular text-[12px]'>Menu name: MEEHUN TOMATO</p>
            <p className='poppins-regular text-[12px]'>Option name: MEEHUN TOMATO</p>
        </div>
        </div> 
        <div className="flex item-center gap-2">
            <img src={food} className="w-28 h-24 rounded-lg" alt="" />
        <div className='flex flex-col'>
            <p className='poppins-regular text-[12px]'>MEEHUN TOMATO</p>
            <p className='poppins-regular text-[12px]'>Menu name: MEEHUN TOMATO</p>
            <p className='poppins-regular text-[12px]'>Option name: MEEHUN TOMATO</p>
        </div>
        </div>  
    </div>
    </>,

    CartAmount: <>
    <div className="flex items-center justify-center">
        <span className='poppins-regular text-[13px] text-[#000000]'>RM 135.00</span>
    </div>
    </>,

    RefundAmount: <>
    <div className="flex items-center justify-center">
        <span className='poppins-regular text-[13px] text-[#FF0000]'>RM 135.00</span>
    </div>
    </>,
    
    RefundReason: <>
      <div className='flex flex-col items-center justify-center gap-1'>
        <span className='poppins-regular text-[13px] text-[#000000E0]'>{ isEven ? "Food was not complete" : "did not get all items"}</span>
      </div>
    </>,
    
    OrderStatus: <>
      <div className='flex flex-col items-center justify-center gap-1'>
        <span className='poppins-regular text-[13px] text-[#000000E0]'>Cancelled</span>
      </div>
    </>,

    Updated: <>
      <div className='flex flex-col items-center justify-center gap-1'>
         <span className='poppins-regular text-[13px] text-[#000000E0]'>10/07/2025</span>
         <span className='poppins-regular text-[13px] text-[#000000E0]'>2:47:40 AM</span>
      </div>
    </>,
    
    RefundStatus:<>
      <span className='poppins-regular text-[13px]'>{ isEven ? "pending" : "Approved"}</span>
    </>,
    
    Action: <>
        <Link to={"/dispute-handling"} className='text-center poppins-regular !text-[#FD683E] text-[10px]'>Dispute Handlings</Link>
    </>,
  };
  })
  
  return (
     <Layout>
    <div className="contentABC !py-[20px] !px-[32px] !pl-0 !pr-0">
    
    <div className='border-b-2 border-[#EBEBEB]'>
    <div className='flex items-center gap-3  ml-5 mb-3  '>
        <img src={dollar} alt='' />
        <h1 className='poppins-semibold !text-black !text-[18px]'>Refund Managment</h1>
    </div>
    </div>

    <section className='p-8'>
        <div className="pt-0 pb-2">
      <ProductFilter filter={["RefundId" , "OrderId" , "RecieverName" , "RefundStatus" , "CreationTime" ]} />
    </div>
    <div className="pb-3">
      <Twobtn />
    </div>
      <div className="text-center font-poppins">
        <ReusableTable
          columns={productColumns}
          dataSource={data}
        />
      </div>
    </section>
    </div>
    </Layout>
    );
};

export default RefundManagment;