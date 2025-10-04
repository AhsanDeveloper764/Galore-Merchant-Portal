import React from 'react'
import Layout from '../components/Layout';
import Card from '../components/card';
import WeeklyVisitorChart from '../components/charA';
import Food from "../assets/food.png";
import { Col, Row } from 'antd';
import ChartCard from '../components/charB';

const Dashboard = () => {
  return (
    <Layout>
    <div className=''>
      <div className='container'>
        <div>
          <h1 className="poppins-semibold !text-[17px] !text-[#171717]"> Real-time data <span className="ml-2
          text-[#7F7C7C] text-[11px] poppins-regular"> (Data updated on: May 10, 2025, 14:50:01) </span>
          </h1>
          <Card />
        </div>
        <div>
          <h1 className='mt-2 mb-4 !text-[17px] poppins-semibold !text-[#171717]'>Traffic Analysis</h1>
          <WeeklyVisitorChart />
        </div>

      {/* Start Selling Products */}
        <div>
            <h1 className='!text-[17px] poppins-semibold !text-[#171717]'>Products Performance Overview</h1>
        </div>
        
        <div className="my-8">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              <div className="top-selling-products px-5">
                <h1 className="mb-0 !text-[17px] poppins-semibold !text-[#FF6622]">Top-Seling Products</h1>

                {/* Border 1  */}
                <div className="bord-proo">
                  <div className="flex items-center gap-4">
                  <div>
                    <img src={Food} alt="" className="food-img" />
                  </div>
                  <div className="flex flex-col items-start">
                      <p className='poppins-medium !text-[#2e3138] text-[13px]'>Beef fried rice</p>
                      <span  className='!text-[#878E9B] !text-[11px] poppins-regular'>1000 Sold</span>
                  </div>
                  </div>
                  <div className="Aborder">
                    <span className='text-white poppins-regular text-[11px]'>#1</span>
                  </div>
                </div>

                {/* Border 2  */}
                <div className="bord-proo">
                  <div className="flex items-center gap-4">
                  <div>
                    <img src={Food} alt="" className="food-img" />
                  </div>
                  <div className="flex flex-col items-start">
                      <p className='poppins-medium !text-[#2e3138] text-[13px]'>Beef fried rice</p>
                      <span  className='!text-[#878E9B] !text-[11px] poppins-regular'>900 Sold</span>
                  </div>
                  </div>
                  <div className="Aborder">
                    <span className='text-white poppins-regular text-[11px]'>#2</span>
                  </div>
                </div>

                {/* Border 3  */}
                <div className="bord-proo">
                  <div className="flex items-center gap-4">
                  <div>
                    <img src={Food} alt="" className="food-img" />
                  </div>
                  <div className="flex flex-col items-start">
                      <p className='poppins-medium !text-[#2e3138] text-[13px]'>Beef fried rice</p>
                      <span  className='!text-[#878E9B] !text-[11px] poppins-regular'>800 Sold</span>
                  </div>
                  </div>
                  <div className="Aborder">
                    <span className='text-white poppins-regular text-[11px]'>#3</span>
                  </div>
                </div>

                {/* Border 4  */}
                <div className="bord-proo">
                  <div className="flex items-center gap-4">
                  <div>
                    <img src={Food} alt="" className="food-img" />
                  </div>
                  <div className="flex flex-col items-start">
                      <p className='poppins-medium !text-[#2e3138] text-[13px]'>Beef fried rice</p>
                      <span  className='!text-[#878E9B] !text-[11px] poppins-regular'>700 Sold</span>
                  </div>
                  </div>
                  <div className="Aborder">
                    <span className='text-white poppins-regular text-[11px]'>#4</span>
                  </div>
                </div>

                {/* Border 5  */}
                <div className="bord-proo">
                  <div className="flex items-center gap-4">
                  <div>
                    <img src={Food} alt="" className="food-img" />
                  </div>
                  <div className="flex flex-col items-start">
                      <p className='poppins-medium !text-[#2e3138] text-[13px]'>Beef fried rice</p>
                      <span  className='!text-[#878E9B] !text-[11px] poppins-regular'>600 Sold</span>
                  </div>
                  </div>
                  <div className="Aborder">
                    <span className='text-white poppins-regular text-[11px]'>#5</span>
                  </div>
                </div>
              </div>
            </Col>
            <Col xs={24} sm={24} md={12} lg={12} xl={12}>
              <div className="top-selling-products px-5">
                <h1 className="mb-0 !text-[17px] poppins-semibold !text-[#BCBCBC]">Low-Seling Products</h1>

                {/* Border 1  */}
                <div className="bord-proo">
                  <div className="flex items-center gap-4">
                    <div>
                      <img src={Food} alt="" className="food-img" />
                    </div>
                    <div className="flex flex-col items-start">
                      <p className='poppins-medium !text-[#2e3138] text-[13px]'>Beef fried rice</p>
                      <span  className='!text-[#878E9B] !text-[11px] poppins-regular'>0 Sold</span>
                    </div>
                  </div>
                  <div className="Bborder">
                    <span  className='text-white poppins-regular text-[11px]'>#1</span>
                  </div>
                </div>

                {/* Border 2  */}
                <div className="bord-proo">
                  <div className="flex items-center gap-4">
                    <div>
                      <img src={Food} alt="" className="food-img" />
                    </div>
                    <div className="flex flex-col items-start">
                      <p className='poppins-medium !text-[#2e3138] text-[13px]'>Beef fried rice</p>
                      <span  className='!text-[#878E9B] !text-[11px] poppins-regular'>1 Sold</span>
                    </div>
                  </div>
                  <div className="Bborder">
                    <span  className='text-white poppins-regular text-[11px]'>#2</span>
                  </div>
                </div>

                {/* Border 3  */}
                <div className="bord-proo">
                  <div className="flex items-center gap-4">
                    <div>
                      <img src={Food} alt="" className="food-img" />
                    </div>
                    <div className="flex flex-col items-start">
                      <p className='poppins-medium !text-[#2e3138] text-[13px]'>Beef fried rice</p>
                      <span  className='!text-[#878E9B] !text-[11px] poppins-regular'>10 Sold</span>
                    </div>
                  </div>
                  <div className="Bborder">
                    <span  className='text-white poppins-regular text-[11px]'>#3</span>
                  </div>
                </div>

                {/* Border 4  */}
                <div className="bord-proo">
                  <div className="flex items-center gap-4">
                    <div>
                      <img src={Food} alt="" className="food-img" />
                    </div>
                    <div className="flex flex-col items-start">
                      <p className='poppins-medium !text-[#2e3138] text-[13px]'>Beef fried rice</p>
                      <span  className='!text-[#878E9B] !text-[11px] poppins-regular'>11 Sold</span>
                    </div>
                  </div>
                  <div className="Bborder">
                    <span  className='text-white poppins-regular text-[11px]'>#4</span>
                  </div>
                </div>

                {/* Border 5  */}
                <div className="bord-proo">
                  <div className="flex items-center gap-4">
                    <div>
                      <img src={Food} alt="" className="food-img" />
                    </div>
                    <div className="flex flex-col items-start">
                      <p className='poppins-medium !text-[#2e3138] text-[13px]'>Beef fried rice</p>
                      <span  className='!text-[#878E9B] !text-[11px] poppins-regular'>12 Sold</span>
                    </div>
                  </div>
                  <div className="Bborder">
                    <span  className='text-white poppins-regular text-[11px]'>#5</span>
                  </div>
                </div>

              </div>
            </Col>
          </Row>
        </div>
      {/* Close Selling Product */}


      <ChartCard />


      </div>
    </div>
    </Layout>
  )
}

export default Dashboard;