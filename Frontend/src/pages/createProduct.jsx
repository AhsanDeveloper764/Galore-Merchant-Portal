import React, { useState } from "react";
import { Form, Input, Button, Select, Upload, Row, Col, Divider } from "antd";
import { PlusOutlined, InboxOutlined, DeleteOutlined, PlusCircleOutlined } from "@ant-design/icons";
import Layout from "../components/Layout";
import SwitchToggle from "../components/switch";
import PaginationABC from "../components/pagination";
import axios from "axios";

const { Option } = Select;

const CreateProduct = () => {
  const [form] = Form.useForm();
  const [options, setOptions] = useState([{ key: Date.now(), sorting: 1, choices: [] }]);
  const [optionsB, setOptionsB] = useState([{ key: Date.now(), sorting: 1 }]);
  const [showOptions, setShowOptions] = useState(false);
  const [showOptionsB, setShowOptionsB] = useState(false);
  const [optionsA, setOptionsA] = useState([{ key: Date.now(), sorting: 1 }]);
  const [showOptionsA, setShowOptionsA] = useState(false);
  // const [inputValue,setinputValue] = useState({
  //     productName: "",
  //     Quantity:"",
  //     category:"",
  //     optionTitle:"",
  //     choiceName:"",
  //     price: "",
  //     sortNo: "",
  //     addOn:"",
  //     addPrice:""
  // });

  const addOption = () => {
  setOptions((prev) => [
      ...prev,
      { key: Date.now(), sorting: prev.length + 1, choices: [] }
    ]);
  };
  
  const addOptionA = () => {
    setOptionsA((prev) => [...prev, { key: Date.now(), sorting: prev.length + 1 }]);
  };

  const addOptionB = (optionIndex) => {
  const newOptions = [...options];
  newOptions[optionIndex].choices.push({
    key: Date.now(),
    name: "",
    price: "",
    sort: ""
  });
    setOptions(newOptions);
  };
  
  const removeOption = (key) => {
    const filtered = options.filter((item) => item.key !== key);
    setOptions(filtered);
  };
  
  const removeOptionB = (optionIndex, choiceKey) => {
    const newOptions = [...options];
    const updatedChoices = newOptions[optionIndex].choices.filter(choice => choice.key !== choiceKey);
    newOptions[optionIndex].choices = updatedChoices;
    setOptions(newOptions);
  };

  const removeOptionA = (key) => {
    const filtered = optionsA.filter((item) => item.key !== key);
    setOptionsA(filtered);
  };

  const handleCancel = () => {
    form.resetFields();
  };

  const onFinish = async (values) => {
  try {
    const resp = await axios.post("http://localhost:2000/users", values);
    console.log("Response:", resp.data);
    form.resetFields(); 
  } catch (error) {
    console.error("Error posting data:", error);
  }
};



  return (
    <Layout>
    <div className="ml-8 mt-8 mb-4">
      <h1 className="!text-black poppins-semibold !text-[18px]">Add Product</h1>
    </div>
    <div className="contentABC !mt-[6px] !p-[24px]">
      <Form form={form} layout="vertical" onFinish={onFinish} style={{ background: "transparent" }}>
      
      {/* Head */}
      <div className="flex items-center justify-between">
        <p className="text-[#635d5d] poppins-regular text-[16px] mb-4">Adding New Product</p>
      <div>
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
      </div>


      <Row gutter={24}>
          <Col xs={24} xl={13} md={12}>
            <Form.Item
              className="custom-form-label"
              name="productName"
              label={<span style={{ backgroundColor: "transparent" }} className="poppins-regular">Product Name</span>}
              rules={[{ required: true, message: "Please enter product name" }]}
            >
              <Input placeholder="Nasi Goreng" className="input-custom" />
            </Form.Item>
          <div className="flex items-center justify-between ">
            <Form.Item
              className="custom-form-label"
              name="Quantity"
              label={<span style={{ backgroundColor: "transparent" }} className="poppins-regular">Quantity</span>}
              rules={[{ required: true, message: "Please enter Quantity" }]}
            >
              <Input placeholder="" type="number" className="input-custom" />
            </Form.Item>
            <Form.Item className="custom-form-selector" label={<span className="mb-2" >Category</span>} 
            rules={[{ required: true  }]} name="category">
                  <Select placeholder="Beverage" onChange={(value) => form.setFieldsValue({ category: value })}>
                    <Option value="Beverage">Beverage</Option>
                    <Option value="Main Course">Main Course</Option>
                    <Option value="Food Panda">Food Panda</Option>
                  </Select>
            </Form.Item>
            <Form.Item className="custom-form-label" label={<span>Cutlery Charges</span>} name="cutleryCharges">
              <SwitchToggle />
            </Form.Item>
          </div>
          <div>
        
        {/* Dynamic Options */}
        <div className="p-1 mb-4" >
            <span>Menu Option</span>
        </div>  

        {showOptions &&
        options.map((item, index) => (
        <div key={item.key}>
      <div className="flex items-center justify-start gap-5 lg:flex lg:flex-wrap" style={{ marginBottom: 0 }}>
        <div>
          <Form.Item
            className="custom-form-add-option"
            name={['options', index, 'OptionName']}
            label={<span style={{ backgroundColor: "transparent" }} className="poppins-regular">Option Title</span>}
            rules={[{ required: true, message: "Please enter product name" }]}
          >
            <Input placeholder="Nasi Goreng" 
           className="input-custom xl:!w-[430px] lg:!w-[300px]" />
          </Form.Item>
        </div>
        <div>
          <Form.Item
            className="custom-form-label"
            name={['options', index, 'Charges']}
            label={<span>Required</span>}
          >
            <SwitchToggle />
          </Form.Item>
        </div>

        <div className="xl:!mt-4">
          <button
            type="button"
            className="cursor-pointer !text-[var(--danger)] text-[25px]"
            onClick={() => removeOption(item.key)}
          >
            <svg viewBox="64 64 896 896" focusable="false" data-icon="delete" width="20" height="20"
              fill="currentColor" aria-hidden="true">
              <path d="M864 256H736v-80c0-35.3-28.7-64-64-64H352c-35.3 0-64 28.7-64 64v80H160c-17.7 0-32 
                14.3-32 32v32c0 4.4 3.6 8 8 8h60.4l24.7 523c1.6 34.1 29.8 61 63.9 61h454c34.2 0 62.3-26.8 
                63.9-61l24.7-523H888c4.4 0 8-3.6 8-8v-32c0-17.7-14.3-32-32-32zm-200 0H360v-72h304v72z"></path>
            </svg>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="poppins-regular text-[14px]">Choices</p>
        <Button
          type="button"
          icon={<PlusCircleOutlined className="!text-[var(--orange)] !text-[24px] mr-2" />}
          onClick={showOptionsB ? () => addOptionB(index) : () => setShowOptionsB(true)}
        />
      </div>

      {item.choices.map((choice, choiceIndex) => (
        <div className="flex items-center justify-start gap-5" key={choice.key} style={{ marginBottom: 0 }}>
          <div>
            <Form.Item
              name={['options', index, 'choices', choiceIndex, 'ChoiceName']}
              label={<span style={{ backgroundColor: "transparent" }} className="poppins-regular">Choice Name</span>}
              rules={[{ required: true, message: "Please enter choice name" }]}
            >
              <Input placeholder="Nasi Goreng" className="input-custom" />
            </Form.Item>
          </div>

          <div className="mt-2">
            <Form.Item
              className="custom-form-label"
              name={['options', index, 'choices', choiceIndex, 'ChoicePrice']}
              label={<span style={{ backgroundColor: "transparent" }} className="poppins-regular">Price</span>}
              rules={[{ required: true, message: "Please enter price" }]}
            >
              <Input placeholder="Enter Price" type="number" className="input-custom" />
            </Form.Item>
          </div>

          <div className="mt-2">
            <Form.Item
              className="custom-form-label"
              name={['options', index, 'choices', choiceIndex, 'ChoiceSort']}
              label={<span style={{ backgroundColor: "transparent" }} className="poppins-regular">Sort No</span>}
              rules={[{ required: false }]}
            >
              <Input placeholder="Enter Sort No" type="number" className="input-custom" />
            </Form.Item>
          </div>

          <div className="xl:!mt-4">
            <button
              type="button"
              className="cursor-pointer !text-[var(--danger)] text-[25px]"
              onClick={() => removeOptionB(index, choice.key)}
            >
              <svg viewBox="64 64 896 896" focusable="false" data-icon="delete" width="20" height="20"
                fill="currentColor" aria-hidden="true">
                <path d="M864 256H736v-80c0-35.3-28.7-64-64-64H352c-35.3 0-64 28.7-64 64v80H160c-17.7 0-32 
                  14.3-32 32v32c0 4.4 3.6 8 8 8h60.4l24.7 523c1.6 34.1 29.8 61 63.9 61h454c34.2 0 62.3-26.8 
                  63.9-61l24.7-523H888c4.4 0 8-3.6 8-8v-32c0-17.7-14.3-32-32-32zm-200 0H360v-72h304v72z"></path>
              </svg>
            </button>
          </div>
        </div>
      ))}
        </div>
        ))}

        {/* Add Option Button */}
        <Form.Item className="custom-form-label">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Button
              type="button"
              icon={<PlusCircleOutlined className="!text-[var(--orange)] !text-[24px] mr-2" />}
              onClick={showOptions ? addOption : () => setShowOptions(true)}
              style={{ marginBottom: 24 }} >
              <span className="poppins-medium text-[16px] text-[#7F7C7C]" >
                Add more Options
              </span>
            </Button>
          </div>
        </Form.Item>
        
        </div>
        </Col>
          
          <Col xs={24} xl={11} md={12} >
            <Form.Item className="custom-form-label" label={<span>Upload</span>} name="upload">
              <PaginationABC/>
            </Form.Item>
            
            <div className="flex items-start flex-col gap-2" >
              <p className="poppins-regular">Addons</p>
            <div className="flex items-center justify-center gap-2">
              <div>
              <Form.Item
                className="custom-form-label"
                name="addOnName"
                label={<span style={{ backgroundColor: "transparent" }} className="poppins-regular">Add on</span>}
                rules={[{ required: false , message: "Please enter add-on-name" }]} >
                <Input placeholder="Add-on-name" className="input-custom" />
              </Form.Item>
              </div>
              <div className="mt-9">
                <Form.Item
                  className="custom-form-label"
                  name="price"
                  rules={[{ required: false , message: "Please enter price" }]} >
                  <Input placeholder="Enter Price" type="number" className="input-custom" />
                </Form.Item>      
              </div>
            </div>
            </div>
          
          {/* AddOn */}
          {showOptionsA &&
          optionsA.map((item,index)=> (
            <div className="flex items-center justify-center gap-2" key={item.key} >
              <div>
              <Form.Item
                className="custom-form-label"
                name={["optionsA",index,"addOnName"]}
                label={<span style={{ backgroundColor: "transparent" }} className="poppins-regular">Add on</span>}
                rules={[{ required: false , message: "Please enter add-on-name" }]} >
                <Input placeholder="Add-on-name" className="input-custom"  />
              </Form.Item>
              </div>
              <div className="mt-9">
                <Form.Item
                  className="custom-form-label"
                  name={["optionsA",index,"addPrice"]}
                  rules={[{ required: false , message: "Please enter price" }]} >
                  <Input placeholder="Enter Price"  
                  type="number" className="input-custom" />
                </Form.Item>      
              </div>
              <div className="xl:!mt-4" >
                <button className="cursor-pointer !text-[var(--danger)] text-[25px]"  onClick={() => removeOptionA(item.key)} >
                  <svg viewBox="64 64 896 896" focusable="false" data-icon="delete" width="20" height="20" 
                  fill="currentColor" aria-hidden="true">
                  <path d="M864 256H736v-80c0-35.3-28.7-64-64-64H352c-35.3 0-64 28.7-64 64v80H160c-17.7 0-32 
                  14.3-32 32v32c0 4.4 3.6 8 8 8h60.4l24.7 523c1.6 34.1 29.8 61 63.9 61h454c34.2 0 62.3-26.8 
                  63.9-61l24.7-523H888c4.4 0 8-3.6 8-8v-32c0-17.7-14.3-32-32-32zm-200 0H360v-72h304v72z"></path></svg>
                </button>
              </div>
            </div>
          ))}

          {/* btn add more on */}
          <Form.Item className="custom-form-label">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Button
              type="button"
              icon={<PlusCircleOutlined className="!text-[var(--orange)] !text-[24px] mr-2" />}
              onClick={showOptionsA ? addOptionA : () => setShowOptionsA(true)}
              style={{ marginBottom: 24 }} >
              <span className="poppins-medium text-[16px] text-[#7F7C7C]" >
                Add more AddOns
              </span>
            </Button>
          </div>
        </Form.Item>  
        </Col>
        </Row>
      </Form>
    </div>
    </Layout>    
  );
};

export default CreateProduct;



  // const numberToOrdinalWord = (num) => {
  //   const ones = [
  //     "First", "Second", "Third", "Fourth", "Fifth",
  //     "Sixth", "Seventh", "Eighth", "Ninth"
  //   ];
  //   const teens = [
  //     "Tenth", "Eleventh", "Twelfth", "Thirteenth", "Fourteenth",
  //     "Fifteenth", "Sixteenth", "Seventeenth", "Eighteenth", "Nineteenth"
  //   ];
  //   const tens = [
  //     "", "", "Twenty", "Thirty", "Forty", "Fifty",
  //     "Sixty", "Seventy", "Eighty", "Ninety"
  //   ];

  //   if (num < 9) return ones[num];
  //   if (num < 19) return teens[num - 9];
  //   if (num === 19) return "Twentieth";
  //   if (num === 29) return "Thirtieth";

  //   const realNum = num + 1;
  //   const ten = Math.floor(realNum / 10);
  //   const one = realNum % 10;

  //   if (one === 0) return `${tens[ten]}ieth`;
  //   return `${tens[ten]}-${ones[one - 1]}`;
  // };