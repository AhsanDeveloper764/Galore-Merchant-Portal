import React, { useEffect, useState } from "react";
import ReusableTable from "../components/maintable";
import Layout from "../components/Layout";
import SwitchToggle from "../components/switch";
import ProductFilter from "../components/filter";
import Threebtn from "../components/ThreeBtn";
import TabsXyz from "../components/tabs";
import { Popover, Input, Button, Divider, Form  } from "antd";
import axios from "axios";


const ProductCategory = () => {
  
  const productColumns = [
    {
      title: "Product",
      dataIndex: "name",
      key: "name",
      width:"80px",
    },
    {
      title: "Sort No",
      dataIndex: "SortNo",
      align:"center",
      width:"20px",
      key: "SortNo",
    },
    {
      title: "Status",
      dataIndex: "AStatus",
      align:"center",
      width:"20px",
      key: "AStatus",
    },
    {
      title: "Submission Time",
      dataIndex: "Submission",
      width:"100px",
      align:"center",
      key: "Submission",
    },
    {
      title: "Review Status",
      dataIndex: "Status",
      align:"center",
      width:"20px",
      key: "Status",
    },
    {
      title: "Action",
      dataIndex: "Action",
      width:"10px",
      align:"center",
      key: "Action",
    },
  ];

  const [editValue, setEditValue] = useState("");
    const [editedIndex, setEditedIndex] = useState(null);
  
    const handleEditClick = (index, currentValue) => {
      setEditValue(currentValue);
      setEditedIndex(index);
    };
  
    const handleSave = () => {
      if (editedIndex !== null) {
        const newData = [...productData];
        newData[editedIndex].Sorting = editValue;
        setProductData(newData);
        setEditedIndex(null);
      }
    };
  
  const [productData, setProductData] = useState([]);
  const getCategory = async () => {
    try{
      const resp = await axios.get("http://localhost:2000/category")
      setProductData(resp.data)
    }catch(err){
      console.log("Error",err);
    }
  }

  useEffect(()=>{
    getCategory()
  },[])

  const onFinish = async (values) => {
    try{
      const resp = await axios.post("http://localhost:2000/categoryFilter",values)
      setProductData(resp.data)
    }catch(err){
      console.error("error",err);
    }
  }

  
  const data = productData?.map((a,i)=>{
  const content = (
      <div className="flex  gap-2">
        <Input
          value={editValue}
          type="number"
          className="!w-42"
          onChange={(e) => setEditValue(e.target.value)}
        />
        <div className="flex justify-end gap-1">
          <button size="small" type="primary" className="text-[10px] px-3 py-1 rounded-md cursor-pointer bg-[var(--orange)] text-white poppins-regular" 
          onClick={handleSave}>
            Save
          </button>
          <button  className="text-[14px] px-3 py-1 rounded-md border border-[#d9d9d9] cursor-pointer bg-transparent text-[#7F7F7C] poppins-regular"  size="small" onClick={() => setEditedIndex(null)}>
            Reset
          </button>
        </div>
      </div>
    );

  return {
    name: <>
      <div className="flex item-center gap-3">
          {/* <img src={food} className="w-24 rounded-lg" alt="" /> */}
      <div className="flex justify-center flex-col gap-1">
          <span>{a.CategoryName}</span>
          <span>ID: {a.Id}</span>
    </div>
    </div> 
    </>,
    SortNo: <>
     <div className="flex flex-col items-center gap-1">
          <span>{a.Sorting}</span>
          <Popover
            content={content}
            title={null}
            trigger="click"
            open={editedIndex === i}
            onOpenChange={(visible) => {
              if (visible) handleEditClick(i, a.Sorting);
              else setEditedIndex(null);
            }}><span style={{ color: "var(--LightOrange)", cursor: "pointer" }}>Edit</span>
          </Popover>
        </div>
    </>,
    Submission: <>
      <div className="flex flex-col items-center mt-2 gap-1">
        <span>{a.submission}</span>
        <button className="mt-1 text-[8px] text-white bg-[#72AE66] px-2 py-[1px] cursor-pointer">On sale</button>
      </div>
    </>,
    Status: <><span style={{ color: "black" }}>{a.review.status}</span></>,
    AStatus:<><span style={{ color:`${a?.review?.color}` }}>{a.review.statusA}</span></>,
    Action: <SwitchToggle />,
  };
  })


  // Tabs
  const Categoryitems = [
  {
    key: '1',
    label: 'All CATEGORY',
  },
  {
    key: '2',
    label: 'AVAILABLE CATEGORIES',
  },
  {
    key: '3',
    label: 'DISCONTINUED CATEGORIES',
  },
  ];
  const [myForm] = Form.useForm();
  const handleReset = () => {
    myForm.resetFields();   
    getCategory();              
  };
  return (
  <Layout>
    <div className="contentABC font-poppins !py-[12px] !px-[32px]">
    <div>
    <div className="divider">
      <TabsXyz itemTabA={Categoryitems} />
      <Divider />
    </div>
    </div>
    <div className="pt-0 pb-1">
      <ProductFilter filter={["CategoryName" , "CreationTime" , "reviewStatus" , "CategoryStatus" ]}
      form={myForm} clickA={onFinish} />
    </div>
    <div className="pb-5">
      <Threebtn click={"/create-category"} onSearch={() => myForm.submit()} onReset={handleReset} />
    </div>
      <div className="text-center font-poppins">
        <ReusableTable
          columns={productColumns}
          dataSource={data}
        />
      </div>
    </div>
  </Layout>
  );
};

export default ProductCategory;



