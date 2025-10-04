import React,{useEffect, useState} from 'react'
import ReusableTable from "../components/maintable";
import Layout from "../components/Layout";
import food from "../assets/food.png";
import ProductFilter from "../components/filter";
import Twobtn from "../components/TwoBtn";
import TabsXyz from "../components/tabs";
import icon from "../assets/Vector-(2).png";
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Form } from 'antd';


const OrderManagment = () => {

  const productColumns = [
    {
      title: "Product",
      dataIndex: "name",
      key: "name",
      width:"50px",
    },
    {
      title: "Reciever",
      dataIndex: "Reciever",
      key: "Reciever",
      width:"100px",
    },
    {
      title: "Courier",
      dataIndex: "Courier",
      width:"50px",
      align:"center",
      key: "Courier",
    },
    {
      title: "Payables",
      dataIndex: "Payables",
      align:"center",
      width:"50px",
      key: "Payables",
    },
    {
      title: "Order Status",
      dataIndex: "OrderStatus",
      width:"50px",
      align:"center",
      key: "OrderStatus",
    },
    {
      title: "Action",
      dataIndex: "Action",
      width:"50px",
      align:"center",
      key: "Action",
    },
  ];

  const [productData,setProductData] = useState([])

  const getData = async () => {
      try{
        const resp = await axios.get("http://localhost:2000/order")
          setProductData(resp.data)
      }catch(err){
        console.error("Error Occured",err);
      }
  }
  const onFinish = async (values) => {
      try{
        const filterData = await axios.post("http://localhost:2000/filterOrder",values);
        setProductData(filterData.data)
      }catch(err){
        console.error("error",err);
      }
  }
  useEffect(()=>{
    getData()
  },[])

  const data = productData?.map((a,i)=>{
  return {
    name: <>
    <div className="flex item-center gap-3">
          <img src={food} className="w-18 rounded-lg" alt="" />
    <div className='flex items-center gap-6'>
    <div className='w-28'>
        <span className='poppins-regular text-[12px]'>{a.orderName}</span>
    </div>
    <div className='flex items-center gap-4'>
        <span className='poppins-medium text-[10px]'>{a.priceCur}</span>
        <span className='poppins-medium text-[10px]'>{a.size}</span>
    </div>
    </div>
    </div> 
    </>,

    Reciever: <>
    <div className="flex items-center justify-center gap-2">
        <span className='poppins-medium text-[10px] text-[#000000]'>{a.RecieverName}</span>
        <img src={icon} alt="" className='w-3' />
    </div>
    </>,
    
    Courier: <>
      <div className='flex flex-col items-center justify-center gap-1'>
        <span className='poppins-medium text-[10px] text-[#000000]'>{a.CourierBoy}</span>
        <span className='poppins-regular text-[10px] text-[#AEAEAE]'>{a.BoyPhone}</span>
      </div>
    </>,
    
    Payables: <>
      <div className='flex flex-col items-center justify-center gap-1'>
        <span className='poppins-medium text-[10px] text-[#000000]'>{a.Payables}</span>
        <span className='poppins-regular text-[10px] text-[#AEAEAE]'>(Include:Curtley:RM 0.50)</span>
      </div>
    </>,
    
    OrderStatus:<>
      <span className='poppins-regular text-[10px]'>{a.OrderStatus}</span>
    </>,
    
    Action: <>
      <Link to={"/tracking"} ><span className='text-center poppins-regular text-[#FD683E] text-[10px]'>Order Details</span></Link>
    </>,
  };
  })
  
  

  const Orderitems = [
  {
    key: '1',
    label: 'All ORDER',
  },
  {
    key: '2',
    label: 'ACTIVE ORDER',
  },
  {
    key: '3',
    label: 'EXCEPTION ORDER',
  },
  ];
  const [myForm] = Form.useForm();
    const handleReset = () => {
      myForm.resetFields();   
      getData();              
  };
  return (
     <Layout>
    <div className="contentABC font-poppins !py-[24px] !px-[32px]">
    <div>
      <TabsXyz itemTabA={Orderitems} />
    </div>
    <div className="pt-0 pb-2">
      <ProductFilter filter={["Id" , "OrderStatus" , "RecieverName" , "CouriersName" , "OrderType" , "CreationTime" ]}
      form={myForm} clickA={onFinish} />
    </div>
    <div className="pb-3">
      <Twobtn onSearch={() => myForm.submit()} onReset={handleReset} />
    </div>
      <div className="text-center font-poppins">
        <ReusableTable
          columns={productColumns}
          dataSource={data} />
      </div>
    </div>
    </Layout>
    );
};

export default OrderManagment;