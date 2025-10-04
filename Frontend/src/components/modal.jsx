import React, { useState } from 'react';
import { Dropdown, Button, Switch } from 'antd';
import Gal from "../assets/GalIcon.webp";
import { FiLogOut } from "react-icons/fi";
import { WifiOutlined, UserOutlined, SafetyOutlined} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import userX from "../assets/UserAbx.webp"
import SheildX from "../assets/shieldX.webp"
import TooltipABC from './tooltip';
import ConfirmPop from './confirmModal';


const SettingDropdown = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const dropdownItems = [
    {
      type: 'group',
      label: '',
      children: [
        {
          key: 'device-status',
          label: (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, borderRadius: "15px",
                border: "1px solid var(--activeStroke)", boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)", 
                padding: "5px 12px", background: "var(--activeBG)" }}>
                <WifiOutlined style={{ color: 'var(--active)' }} />
                <span style={{color:"var(--active)"}} className='poppins-medium'>Device Connected</span>
              </div>
              <Button
                size="small"
                style={{
                  borderRadius: 0,
                  border: '1px solid var(--active)',
                  color: 'var(--active)',
                  backgroundColor: 'transparent',
                  fontSize: '13px',
                  height: 30,
                  paddingInline: 20,
                }}
                className='poppins-medium'
              >
                OPEN
              </Button>
            </div>
          ),
        },
      ],
    },
    {
      type: 'group',
      label: <h2 className="head poppins-medium">General</h2>,
      children: [
        {
          key: 'edit-profile',
          icon: <img src={userX} alt='' className='child w-9' />,
          label: <Link className='child' to={'/edit-merchant'} ><span className='poppins-regular'>Edit Merchant Profile</span></Link>,
        },
        { type: 'divider' },
        {
          key: 'terms',
          icon: <img src={SheildX} alt='' className='child w-9' />,
          label: <Link className='child' to={'/privacy-policy'}>
          <span className='poppins-regular'>Terms & Policies</span></Link>,
        },
      ],
    },
    {
      type: 'group',
      label: <h2 className="head poppins-medium">Platform Setting</h2>,
      children: [
        {
          key: 'marketing-emails',
          label: (
          <label onClick={(e) => e.stopPropagation()}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Link className='child !pl-2' href="#"><span className='poppins-regular'>Receive Marketing Emails</span></Link>
              <Switch defaultChecked />
            </div>
          </label>
          ),
        },
          { type: 'divider' },
        {
          key: 'monthly-report',
          label: (
            <label onClick={(e) => e.stopPropagation()} >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Link className='child !pl-2' href="#"><span className='poppins-regular'>Send Monthly Sales Report</span></Link>
              <Switch defaultChecked />
            </div>
          </label>
          ),
        },
          { type: 'divider' },
        {
      key: 'reminder-email',
      label: (
      <label
        onClick={(e) => e.stopPropagation()}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link className='child !pl-2.5' href="#">
          <span className='poppins-regular'>Receive Reminder Email</span>
        </Link>
        <div className='flex items-center gap-2'>
          <TooltipABC />
          <Switch />
        </div>
        </label>
      )
    },

      ],
    },
    {
      key: 'logout',
      label:
      <label onClick={(e) => e.stopPropagation()}>
      <div className='flex justify-center items-center gap-1 py-[8px] mt-[5px] bg-[#E6E6E6] rounded-[8px]'>
        <FiLogOut style={{ transform: 'scaleX(-1)', color: "#565C67" }} />
        <ConfirmPop />
    </div>
      </label> 
    },
  ];
  
  return (
    <Dropdown menu={{
      items: dropdownItems,
      className: 'profileMenu'
    }} trigger={['click']} placement="bottomRight" >
      <button onClick={() => setIsModalOpen(true)} style={{ border: "none", display: "flex", alignItems: "center" }}>
        <img src={Gal} alt="Component" className="w-12 rounded-4xl cursor-pointer" />
      </button>
    </Dropdown>
  );
};
export default SettingDropdown;