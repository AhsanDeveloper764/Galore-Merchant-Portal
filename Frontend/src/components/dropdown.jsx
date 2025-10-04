import React from "react";
import { UpOutlined } from "@ant-design/icons";
import { Dropdown, Space } from "antd";
import GroupAbc from "../assets/Group.png";
import wallet from "../assets/wallet.png";
import Transaction from "../assets/transaction.png";
import { Link } from "react-router-dom";

const items = [
  {
    label: (
    <Link to={"/product-list"}>Product List</Link>
    ),
    key: "0",
  },
  {
    type: "divider",
  },
  {
    label: (
      <Link to={"/product-category"}>Product Category</Link>      
    ),
    key: "1",
  },
];

const itemsA = [
  {
    label: (
      <Link to={"/order-managment"}>Order Managment</Link>
    ),
    key: "0",
  },
  {
    type: "divider",
  },
  {
    label: (
      <Link to={"/refund-managment"}>Refund Managment</Link>
    ),
    key: "1",
  },
  {
    type: "divider",
  },
  {
    label: (
      <Link to={"/review"}>Review Managment</Link>
    ),
    key: "3",
  },
];


const itemsB = [
  {
    label: (
      <Link to={"/income-managment"}>Income Management</Link>
    ),
    key: "0",
  },
  {
    type: "divider",
  },
  {
    label: (
      <Link to={"/balance-managment"}>Balance Managment</Link>
    ),
    key: "1",
  },
];

const Drop = () => (
  <>
    <div className="flex flex-col gap-8 mt-6">
      <Dropdown menu={{ items, className: 'sidebarDropdown' }} trigger={["click"]}>
        <a onClick={(e) => e.preventDefault()}>
          <Space className="spaceabc">
            <div className="flex items-center justify-between gap-4">
              <img src={GroupAbc} alt="" className="cursor-pointer w-5" />
              <p className="text-white cursor-pointer text-[14px] poppins-regular">Product Managment</p>
            </div>
            <UpOutlined className="text-sm cursor-pointer !text-white transition-transform duration-500 hover:rotate-[180deg]" />
          </Space>
        </a>
      </Dropdown>

      <Dropdown menu={{ items: itemsB, className: 'sidebarDropdown' }} trigger={["click"]}>
        <a onClick={(e) => e.preventDefault()}>
          <Space className="spaceabc">
            <div className="flex items-center gap-4">
              <img src={wallet} alt="" className="cursor-pointer w-5" />
              <p className="text-white poppins-regular cursor-pointer text-[14px]">Financial Managment</p>
            </div>
            <UpOutlined className="text-sm cursor-pointer text-white transition-transform duration-500 hover:rotate-[180deg]" />
          </Space>
        </a>
      </Dropdown>

      <Dropdown menu={{ items: itemsA, className: 'sidebarDropdown' }} trigger={["click"]}>
        <a onClick={(e) => e.preventDefault()}>
          <Space className="spaceabc">
            <div className="flex items-center gap-4">
              <img src={Transaction} alt="" className="cursor-pointer w-5" />
              <p className=" text-white poppins-regular cursor-pointer text-[14px]"> Transaction Managment</p>
            </div>
            <UpOutlined className="text-sm cursor-pointer text-white transition-transform duration-500 hover:rotate-[180deg]" />
          </Space>
        </a>
      </Dropdown>
    </div>
  </>
);
export default Drop;
