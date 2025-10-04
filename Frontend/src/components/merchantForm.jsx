import React, { useState } from 'react';
import { Form, Input, Select, Button, Row, Col, TimePicker, Checkbox } from 'antd';
import dayjs from 'dayjs';


const MerchantProfileForm = () => {
  const [form] = Form.useForm();
  const [entityType, setEntityType] = useState('Restaurant');
  const [storeName, setStoreName] = useState('Yummi burger');
  const [contactNumber, setContactNumber] = useState(+601631491);
  const [legalName, setLegalName] = useState('galore demo');
  const [registrationNoType, setRegistrationNoType] = useState(374497394738);
  const [taxIdentificationNumbers, setTaxIdentificationNumbers] = useState(998198);
  const [storeAddress, setStoreAddress] = useState('miri sarawak');
  const [bankName, setBankName] = useState('maybank banking bhd maybank');
  const [bankAccountNumber, setBankAccountNumber] = useState(76347343747364);
  const [restaurantType, setRestaurantType] = useState('muslim freindly restaurant');
  const [emailAddress, setEmailAddress] = useState('demo@gallery.com');
  const [dailyOperationHours, setDailyOperationHours] = useState({
    start: dayjs('08:00', 'HH:mm'),
    end: dayjs('21:00', 'HH:mm'),
  });
  // const Badges = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  // const [activeItems, setActiveItems] = useState(null)
  // const [Bage, setBage] = useState(Badges)

  // const onFinish = (values) => {
  //   console.log('Form Values:', values);
  // };

  // const toggleItem = (i) => {
  //   setActiveItems(activeItems === i ? null : i );
  // };

  const Badges = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const [activeItems, setActiveItems] = useState([])
  const [Bage, setBage] = useState(Badges)

  const onFinish = (values) => {
    console.log('Form Values:', values);
  };

  const toggleItem = (i) => {
    if(activeItems.includes(i)){
      setActiveItems(activeItems.filter(a => a!==i))
    }else{
      setActiveItems([...activeItems,i])
    }
  };

  return (
    <section className="contentABC max-w-[850px]">
      <Form form={form} layout="horizontal" onFinish={onFinish} requiredMark className='MerchantEdit inputMerchant'>
        <h1 className='mb-7 poppins-semibold !text-[17px] !text-black'>Edit Merchant Profile</h1>
        <Row gutter={24}>
          <Col span={24}>
            <Form.Item label="Entity Type" className='uppercase !text-[#9A9A9A]' colon={false}>
              <Input className='uppercase ant-input' 
              value={entityType} disabled onChange={(e) => setEntityType(e.target.value)}   />
            </Form.Item >
          </Col>
          <Col span={24}>
            <Form.Item colon={false} label="Store Name" className='uppercase' >
              <Input className='uppercase' disabled value={storeName} onChange={(e) => setStoreName(e.target.value)} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item colon={false} className='uppercase' label={
                <span className='relative'>
                Contact Number
                <span style={{ color: '#FF0000', marginLeft: 4, position: "absolute", top: "-5px", right: -10 }}>*</span>
              </span> }>
              <div className="flex justify-start item-start gap-5">
                <Input  className='uppercase !text-black' value={contactNumber} onChange={(e) => setContactNumber(e.target.value)}
                  rules={[{ required: true, message: 'Store name is required' }]}/>
              <div>
                <button className='border border-[var(--active)] w-[110px] text-[var(--active)] p-[4px] text-[12px] cursor-pointer'>Verfied</button>
              </div>
            </div>
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item colon={false} label="Legal Name" className='uppercase'>
              <Input disabled className='uppercase' value={legalName} onChange={(e) => setLegalName(e.target.value)} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item colon={false} label="Registration No. Type" className='uppercase'>
              <Input disabled className='uppercase' value={registrationNoType} onChange={(e)=>setRegistrationNoType(e.target.value)}>
              </Input>
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item colon={false} label="Tax Identification Numbers (TIN)" className='uppercase'>
              <Input className='uppercase'
                disabled value={taxIdentificationNumbers}
                onChange={(e) => setTaxIdentificationNumbers(e.target.value)}
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item colon={false} label="Store Address" className='uppercase'>
              <Input disabled className='uppercase' value={storeAddress} onChange={(e) => setStoreAddress(e.target.value)} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item colon={false} label="Bank Name" className='uppercase'>
              <Input disabled className='uppercase' value={bankName} onChange={(e)=> setBankName(e.target.value)}>
              </Input>
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item colon={false} label="Bank Account Number" className='uppercase'>
              <Input className='uppercase'
                disabled value={bankAccountNumber}
                onChange={(e) => setBankAccountNumber(e.target.value)}
              />
            </Form.Item>
          </Col>
        </Row>

        {/* --- New Fields --- */}

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item colon={false} label="Restaurant Type" className='uppercase'>
              <Input className='uppercase' 
              disabled value={restaurantType} 
              onChange={(e)=>setRestaurantType(e.target.value)}>
              </Input>
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item colon={false} className='uppercase' label={
              <span className='relative'>
                Email Address
                <span style={{ color: '#FF0000', marginLeft: 4, position: "absolute", top: "-5px", right: -10 }}>*</span> {/* darker red */}
              </span>
            }>
              <div className="flex justify-between gap-5">
                <Input  className='uppercase !text-black' value={emailAddress} onChange={(e) => setEmailAddress(e.target.value)}
                  rules={[{ required: true, message: 'Store name is required' }]}
                />
                <div>
                    <button className='border border-[#FF0000] text-[#FF0000] !w-[110px] py-[3px] text-[12px] cursor-pointer'>
                    Not Verified</ button>
                </div>
              </div>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item colon={false} className='uppercase' label={
              <span className='relative'>
                Daily Operation Hour
                <span style={{ color: '#FF0000', marginLeft: 4, position: "absolute", top: "-5px", right: -10 }}>*</span> {/* darker red */}
              </span>
            }>
            <div className="flex justify-between ">
                <TimePicker
                  use12Hours
                  format="h:mm A"
                  value={dailyOperationHours.start}
                  onChange={(value) => setDailyOperationHours({ ...dailyOperationHours, start: value })}
                />

                <TimePicker
                  use12Hours
                  format="h:mm A"
                  value={dailyOperationHours.end}
                  onChange={(value) => setDailyOperationHours({ ...dailyOperationHours, end: value })}
                />
            </div>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          colon={false} className='uppercase'
          labelCol={{ style: { width: 200 } }}
          label={
            <span className="relative">
              OFF DAY ON
              <span style={{ color: '#FF0000', marginLeft: 4, position: 'absolute' }}>*</span>
            </span>}>
          <div className="flex items-center">
            {Bage.map((item, i) => (
              <div className="ml-1" key={i}>
                <button
                  type="button"
                  className={`bord-btn cursor-pointer text-[10px] ${activeItems.includes(i) ? 'activeColor' : 'UnactiveColor'}`}
                  onClick={()=>toggleItem(i)} >
                  {item}
                </button>
              </div>
            ))}
          </div>
        </Form.Item>

        <div className='flex justify-center !my-[40px]'>
          <Button type="primary" htmlType="submit" className='!w-28 poppins-medium !rounded-[0px] !py-4.5'>
            Save Profile
          </Button>
        </div>


        <div className='text-center my-[40px]'>
          <span className='!text-[#7C7C7C] poppins-regular !text-[12px]' >
            <span className='!text-[var(--danger)] poppins-regular !text-[12px]'>Note: </span>
            You can only edit the fields marked with an asterisk (*). <br />
            For changes to locked fields, please reach out to the platform administrator.
          </span>
        </div>
      </Form>
    </section>
  );
};
export default MerchantProfileForm;
