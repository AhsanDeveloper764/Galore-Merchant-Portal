import React,{useState} from 'react'
import Layout from "../components/Layout";
import { Checkbox} from 'antd'
import CustomDateRangePicker from "../components/DatePicker";
import wallet2 from "../assets/wallet2.png";
import Twobtn from '../components/TwoBtn';
import search from '../assets/searchOrder.png'
import ReusableTable from '../components/maintable';
import balance from "../assets/dollar-receive-square-green.webp"
import angle from "../assets/angle-right-small-2.webp"
import { Link } from 'react-router-dom';

export default function BalanceManagement() {

    const onChange = checkedValues => {
        console.log('checked = ', checkedValues);
    };

    const options = [
        { label: 'Order Income', value: 'Order Income',
        className:"poppins-regular !text-[10px] !text-[#7F7C7C] label-1" 
        },
        { label: 'Adjustment', value: 'Adjustment' ,
        className:"poppins-regular !text-[10px] !text-[#7F7C7C] label-2"
        },
        { label: 'Refund', value: 'Refund',
        className:"poppins-regular !text-[10px] !text-[#7F7C7C] label-3"
        },
        { label: 'Platform Fee', value: 'Platform Fee',
        className:"poppins-regular !text-[10px] !text-[#7F7C7C] label-4"
        },
        { label: 'Promotional Cost', value: 'Promotional Cost',
        className:"poppins-regular !text-[10px] !text-[#7F7C7C] label-5"
        },
        { label: 'Withdrawals', value: 'Withdrawals',
          className:"poppins-regular !text-[10px] !text-[#7F7C7C] label-6"
        }
    ];

      const productColumns = [
        {
          title: "Date",
          dataIndex: "Date",
          key: "Date",
          onHeaderCell: () => ({
          style: {
            // textAlign: 'left',
            width:"180px"
          },
        }),
        },
        {
          title: "Type | Description",
          dataIndex: "TypeDescription",
          key: "TypeDescription",
          onHeaderCell: () => ({
          style: {
            // textAlign: 'start',
            width:"300px"
          },
        }),
        },  
        {
          title: "Order ID",
          dataIndex: "OrderID",
        //   align:"center",
        //   width:"20px",
          key: "OrderID",
        },
        {
          title: "Money Flow",
          dataIndex: "MoneyFlow",
        //   width:"145px",
        //   align:"center",
          key: "MoneyFlow",
        },
        {
          title: "Amount",
          dataIndex: "Amount",
        //   align:"center",
        //   width:"20px",
          key: "Amount",
        },
        {
          title: "Status",
          dataIndex: "Status",
        //   width:"10px",
        //   align:"center",
          key: "Action",
        },
      ];
    
      const productData = Array.from({length:500},(_,i)=>({
        id:i+1
      })) ;
    
    
      const data = productData?.map((a,i)=>{
      const id = i + 1;
      const isEven = id % 2 === 0;
      const statusColor = isEven ? "#50A84C" : "#FF0000";
      return {
        id,
        Date: <>
        <div className="">
            <p>2025-07-31</p>
        </div> 
        </>,
        TypeDescription: <>
            <div className="flex items-center gap-1">
              <img src={balance} className='w-10' alt="" />
            <div className='flex flex-col'>
              <p className='text-[12px] text-[#000000] poppins-regular'>Order Income - #13998</p>
              <p className='text-[10px] text-[#4F4E4E] poppins-regular'>Zeeshan Aslam</p>
            </div>
            </div>
        </>,
        OrderID: <>
         <div>
            <p className='text-[12px] text-[#5D7FE0]'>#13998</p>
         </div>
        </>,
        MoneyFlow: <>
            <div>
                <p className='poppins-regular text-[12px]'>Money In</p>
            </div>
        </>,
        Amount: <>
          <div className="">
            <p className='text-[#00973F] text-[12px]'>RM 35.10</p>
          </div>
        </>,
        Status: <>
        <div className='flex items-center gap-3'>
          <span style={{color : "black"}}>
            { isEven ? "Completed" : "Pending"}
          </span>
          <Link to={'/balance-detail'} ><img src={angle} className='w-5' alt="" /></Link>
        </div>
        </>,
      };
      })
    
    return (
        <>
            <Layout>
                <section className="contentABC !shadow-none !mb-8 !rounded-[5px] !mr-10 !p-0">
                            <div className="pb-3 border-b-[2px] border-[var(--gray223)]">
                                <section className="flex gap-3 !pt-[20px] !pl-[25px] !pr-[50px]">
                                    <img src={wallet2} className="w-[19px] h-[19px]" />
                                    <h2 className='text-[14px] poppins-medium text-[#000]'>My Balance</h2>
                                </section>
                            </div>
                            <div className="flex items-center justify-start gap-6 px-6 py-4">
                                <div className="flex flex-col items-start gap-2 border-r-[1.5px] border-[var(--lightgrey)] w-1/3">
                                    <p className='text-[15px] poppins-medium' style={{color: "var(--black123)" }}>Balance Overview</p>
                                    <div className='flex items-center gap-2'>
                                        <p className='text-[12px] poppins-medium' style={{color: "var(--black123)" }}>Seller Balance</p>
                                        <p className='text-[10px] poppins-regular' style={{color: "var(--greyabc)" }}>Auto-withdrawal: ON</p>
                                    </div>
                                    <div className='flex items-center gap-4'>
                                        <p className="text-[20px] poppins-medium" style={{color: "var(--black123)" }} >
                                            <span className="poppins-medium text-[12px]" style={{color: "var(--black123)" }}>RM</span>
                                            0.00
                                        </p>
                                        <button disabled className='poppins-regular  bg-[var(--orange)] text-white px-3 py-1.5 text-[10px] cursor-pointer'>
                                            Withdraw
                                        </button>
                                    </div>
                                </div>
                                <div className="flex flex-col items-start gap-2">
                                    <p className="poppins-medium text-[15px]" style={{color: "var(--black123)" }}>My Bank Account</p>
                                    <p className="poppins-regular text-[12px]" style={{color: "#968B8B"}}>MAYBANK BANKING BHD (MAYBANK) ******5479</p>
                                    <div className='flex items-center gap-4'>
                                        <button className='bg-[var(--active)] poppins-regular text-white px-5 py-1 text-[10px] cursor-pointer'>
                                            Verified
                                        </button>
                                    </div>
                                </div>
                            </div>
                </section>

                <section className="contentABC !shadow-none !mb-8 !rounded-[5px] !mr-10 !px-6 !py-3">
                    <h2 className='poppins-regular text-[15px]' style={{color: "#000" }}>Recent Transactions</h2>
                    <div className="flex flex-col justify-between gap-5 mt-6 w-[100%]">
                        <div className="flex items-center gap-38">
                            <p className='poppins-regular text-[11px] text-[#000000]'>Transaction Creation Date</p>
                            <CustomDateRangePicker />
                        </div>
                        <div className="flex items-center justify-start mt-2 gap-58">
                            <p className='poppins-regular text-[11px] text-[#000000]'>Money Flow</p>
                        <div className=''>
                            <button className='border poppins-medium border-[#dfdfdf] text-[var(--orange)] text-[12px] px-7 py-1.5' >All</button>
                            <button className='border poppins-medium border-[#dfdfdf] text-[var(--orange)] text-[12px] px-7 py-1.5' >Money In</button>
                            <button className='border poppins-medium border-[#dfdfdf] text-[var(--orange)] text-[12px] px-7 py-1.5' >Money Out</button>
                        </div>
                        </div>
                        
                        <div className="flex items-center w-[100%] justify-start mt-2 gap-68">
                            <p className='text-[11px] poppins-regular' style={{color: "black" }}>Type</p>
                            <Checkbox.Group options={options} defaultValue={['Pear']} onChange={onChange} />
                        </div>
                    </div>
                
                    <div className='!mt-3 mb-2'>
                        <Twobtn/>
                    </div>
                    <div className='flex items-center justify-between mt-8 mb-5'>
                        <span className='text-[14px] poppins-semibold text-[#000000]'>193 transaction</span>
                    <div className='border border-[#bab1b1] rounded-sm flex items-center pr-3'>
                        <input type="text" placeholder='search order' className='px-3 w-[170px] py-1.5 outline-none poppins-regular
                        text-[12px]' />
                        <img src={search} className='w-5' alt="" />
                    </div>
                    </div>
                    
                    <div className="text-center ">
                    <ReusableTable
                    columns={productColumns}
                    dataSource={data}
                    className='statement-table'
                    />
                    </div>
                </section>

            </Layout>
        </>
    )
}
