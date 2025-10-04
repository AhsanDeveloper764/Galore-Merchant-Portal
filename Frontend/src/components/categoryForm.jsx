import React, { useState } from "react";
import { Form, Input, Button, Select, Upload, Row, Col, Divider } from "antd";
// import { PlusOutlined, InboxOutlined, DeleteOutlined, PlusCircleOutlined } from "@ant-design/icons";
import Layout from "../components/Layout";
import axios from "axios";

// const { Option } = Select;

const CreateCategory = () => {
  const [form] = Form.useForm();
//   const [inputValue,setinputValue] = useState({
//       productName: "",
//       Quantity:""
//   });

  const handleCancel = () => {
    form.resetFields();
  };

  const onFinish = async (values) => {
  try {
    const resp = await axios.post("http://localhost:2000/category", values);
    console.log("Response:", resp.data);
    form.resetFields(); 
  } catch (error) {
    console.error("Error posting data:", error);
  }
};

return (
    <Layout>
    <div className="ml-8 mt-8 mb-4">
      <h1 className="!text-black poppins-semibold !text-[18px]">Product Category</h1>
    </div>
    <div className="contentABC !mt-[0px] !p-[24px]">
    <Form form={form} layout="vertical" onFinish={onFinish} style={{ background: "transparent" }}>
      
    {/* Head */}
    <div className="flex items-center justify-between">
        <p className="text-[#635d5d] poppins-regular text-[16px] mb-3">Adding New Category</p>
    </div>

    <Row gutter={24}>
    <Col xs={24} xl={8} md={8}>
        <Form.Item
          className="custom-form-label"
          name="CategoryName"
          label={<span style={{ backgroundColor: "transparent" }} className="poppins-regular">Category Name</span>}
          rules={[{ required: true, message: "Please enter product Category" }]}>
          <Input placeholder="product Category" className="input-custom" />
        </Form.Item>
    </Col>
          
    <Col xs={24} xl={8} md={8} >
        <Form.Item
          className="custom-form-label"
          name="Sorting"
          label={<span style={{ backgroundColor: "transparent" }} className="poppins-regular">Sorting</span>}
          rules={[{ required: true, message: "please enter Your Sort Category"}]}>
          <Input placeholder="Your Sort Category" className="input-custom" type="number" />
        </Form.Item>
    </Col>

    <Col xs={24} xl={8} md={8} >
        <Form.Item
          className="custom-form-label"
          name="Id"
          label={<span style={{ backgroundColor: "transparent" }} className="poppins-regular">Category ID</span>}
          rules={[{ required: true, message: "please enter Your Category ID"}]}>
          <Input placeholder="Your Category ID" className="input-custom" type="number" />
        </Form.Item>
    </Col>
    </Row>
    <div className="flex items-center justify-between">
    <Form.Item className="custom-form-label">
        <Button type="primary" htmlType="submit" 
        className="bg-[var(--primary)] text-[14px] !text-white poppins-medium !px-14 !rounded-none">Submit</Button>
        <Button htmlType="button" className=" text-[14px]
        !border !border-[var(--LightOrange)] !text-[var(--LightOrange)] poppins-medium !px-8 !py-2 !rounded-none" 
        style={{ marginLeft: 8 }} onClick={handleCancel} >
          Cancel
        </Button>
    </Form.Item>
    </div>
    </Form>
    </div>
    </Layout>    
  );
};

export default CreateCategory;