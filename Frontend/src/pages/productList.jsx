import React, { Children, useState ,useEffect } from "react";
import ReusableTable from "../components/maintable";
import Layout from "../components/Layout";
import SwitchToggle from "../components/switch";
import sigma from "../assets/sigma.png";
import food from "../assets/food.png";
import ProductFilter from "../components/filter";
import Threebtn from "../components/ThreeBtn";
import TabsXyz from "../components/tabs";
import axios from "axios";
import { Popover, Input, Button, Divider, Form } from "antd";

const ProductList = () => {
  const [editValue, setEditValue] = useState("");
  const [editedIndex, setEditedIndex] = useState(null);

  const handleEditClick = (index, currentValue) => {
    setEditValue(currentValue);
    setEditedIndex(index);
  };

  const handleSave = () => {
    if (editedIndex !== null) {
      const newData = [...productData];
      newData[editedIndex].Quantity = editValue;
      setProductData(newData);
      setEditedIndex(null);
    }
  };

  // const [productData, setProductData] = useState(
  //   Array.from({ length: 18 }, (_, i) => ({ id: i + 1, Sorting: "5" }))
  // );

  const [productData, setProductData] = useState([]);

  const productColumns = [
    {
      title: "Product",
      dataIndex: "name",
      key: "name",
      width: "220px",
    },
    // {
    //   title: "Stock",
    //   dataIndex: "Stock",
    //   key: "Stock",
    //   width: "20px",
    // },
    // {
    //   title: "Monthly Sales",
    //   dataIndex: "MonthlySales",
    //   width: "80px",
    //   align: "center",
    //   key: "MonthlySales",
    // },
    {
      title: "Quantity",
      dataIndex: "Quantity",
      width: "60px",
      align: "center",
      key: "Quantity",
    },
    // {
    //   title: "Sorting",
    //   dataIndex: "Sorting",
    //   align: "center",
    //   width: "20px",
    //   key: "Sorting",
    // },
    {
      title: "Category",
      dataIndex: "Category",
      width: "120px",
      align: "center",
      key: "Category",
    },
    {
      title: "Add On Name",
      dataIndex: "Name",
      align: "center",
      width: "140px",
      key: "Name",
    },
    {
      title: "Price",
      dataIndex: "Price",
      align: "center",
      width: "20px",
      key: "Price",
    },
    {
      title: "Submission Time",
      dataIndex: "Submission",
      width: "175px",
      align: "center",
      key: "Submission",
    },
    {
      title: "Review Status",
      dataIndex: "Status",
      align: "center",
      width: "20px",
      key: "Status",
    },
    {
      title: "Status",
      dataIndex: "AStatus",
      align: "center",
      width: "20px",
      key: "AStatus",
    },
    {
      title: "Action",
      dataIndex: "Action",
      width: "10px",
      align: "center",
      key: "Action",
    },
  ];


  const getData = async () =>{
    try {
      const resp = await axios.get("http://localhost:2000/users")
      setProductData(resp.data)
      // console.log("Successfully getting Data",resp);
    }catch(err){
      console.error("Error Occur",err);
    }
  }

  const onFinish = async (values) => {
    try{
      const resp = await axios.post("http://localhost:2000/filter",values)
      // console.log("resp",resp);
      setProductData(resp.data)
    }catch(err){
      console.log("err",err);
    }
  }

  useEffect(()=>{
    getData()
  },[])

  const data = productData.map((a, i) => {
    const content = (
      <div className="flex  gap-2">
        <Input
          value={editValue}
          type="number"
          className="!w-42"
          onChange={(e) => setEditValue(e.target.value)}
        />
        <div className="flex justify-end gap-1">
          <button size="small" type="primary" className="text-[10px] px-3 py-1 rounded-md cursor-pointer 
          bg-[var(--orange)] text-white poppins-regular" 
          onClick={handleSave}>
            Save
          </button>
          <button  className="text-[14px] px-3 py-1 rounded-md border border-[#d9d9d9] cursor-pointer bg-transparent
          text-[#7F7F7C] poppins-regular"  size="small" onClick={() => setEditedIndex(null)}>
          Reset
          </button>
        </div>
      </div>
    );

    return {
      name: (
        <div className="flex item-center gap-3">
          <img src={food} className="w-24 rounded-lg" alt="" />
          <div className="flex justify-center flex-col gap-1">
            <span>{a.productName}</span>
            {/* <span>ID: {a.id}</span> */}
          </div>
        </div>
      ),
      Category : (
        <div>
          <span>{a.category}</span>
        </div>
      ),
      Name : (
        <div>
          <span>{a.addOnName}</span>
        </div>
      ),
      Price : (
        <div>
          <span>{a.price}</span>
        </div>
      ),
      // Stock: (
      //   <div className="flex items-center justify-center">
      //     <img src={sigma} alt="" />
      //   </div>
      // ),
      // MonthlySales:(
      //   <div>
      //     <span>{a.MonthlySales}</span>
      //   </div>
      //   <div>
      //     <span>{a.Quantity}</span>
      //   </div>
      // ),
      Quantity: (
        <div className="flex flex-col items-center gap-1">
          <span>{a.Quantity}</span>
          <Popover
            content={content}
            title={null}
            trigger="click"
            open={editedIndex === i}
            onOpenChange={(visible) => {
              if (visible) handleEditClick(i, a.Quantity);
              else setEditedIndex(null);
            }}
          >
            <span style={{ color: "var(--LightOrange)", cursor: "pointer" }}>
              Edit
            </span>
          </Popover>
        </div>
      ),
      Submission: (
        <div className="flex flex-col items-center mt-2 gap-1">
          <span>{a.submission}</span>
          <button className="cursor-pointer mt-1 text-[8px] text-white bg-[#72AE66] px-2 py-[1px]">
            On sale
          </button>
        </div>
      ),
      Status: <span style={{ color:"black"}}>{a?.review?.status}</span>,
      AStatus: <span style={{ color:`${a?.review?.color}` }}>{a?.review?.statusA}</span>,
      Action: <SwitchToggle />,
    };
  });

  const ProductItem = [
    {
      key: "1",
      label: "All PRODUCTS",
    },
    {
      key: "2",
      label: "AVAILABLE PRODUCTS",
    },
    {
      key: "3",
      label: "DISCONTINUED PRODUCTS",
    },
  ];
  
  // const [myForm] = Form.useForm()
  // console.log('values',myForm.getFieldsValue())
  const [myForm] = Form.useForm();
  const handleReset = () => {
    myForm.resetFields();   
    getData();              
  };
  return (
    <Layout>
      <div className="contentABC font-poppins !py-[12px] !px-[32px]">
        <div className="divider">
          <TabsXyz itemTabA={ProductItem} />
          <Divider/>
        </div>
        <div className="pt-0 pb-1">
          <ProductFilter
          filter={["productName", "category", "reviewStatus", "PriceRange", "SoldRange", "CreationTime"]} 
          form = {myForm} 
          clickA={onFinish}
          />
        </div>
        <div className="pb-5">
          <Threebtn onSearch={() => myForm.submit()} onReset={handleReset} click={"/create-product"} />
        </div>
        <div className="text-center font-poppins">
          <ReusableTable columns={productColumns} dataSource={data} />
        </div>
      </div>
    </Layout>
  );
};

export default ProductList;