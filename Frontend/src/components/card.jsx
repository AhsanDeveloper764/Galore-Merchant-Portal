import React from 'react'
import { Row, Col  } from 'antd';
import Order from "../assets/order.png";
import Times from "../assets/times.png";

const Card = () => {
    return (
        <section className='main-cards'>
            <Row gutter={[2,2]} className='md:!gap-[0px] lg:!gap-[0px]'>
                <Col xs={24} sm={12} md={6} lg={6} xl={6}>
                    <div className='relative h-[120px]'>
                        <div className='card-color-border bg-[var(--danger)]'></div>
                        <div className="card1 card absolute left-[6px]">
                            <div className=''>
                                <h4 className='text-[var(--danger)] poppins-medium text-[10px]'>Today's Order Count</h4>
                                <p className='poppins-semibold' >199</p>
                                <span className='!text-[var(--gray)] text-[11px] poppins-regular'>Yesterday 201</span>
                            </div>
                            <div>
                                <img src={Order} alt="" />
                            </div>
                        </div>
                    </div>
                </Col>
                <Col xs={24} sm={12} md={6} lg={6} xl={6}>
                    <div className='relative h-[120px]'>
                        <div className='card-color-border bg-[var(--orange)]'></div>
                        <div className="card1 card absolute left-[8px]">
                            <div>
                                <h4 className='text-[var(--orange)] poppins-medium text-[10px]'>Today's Revenue</h4>
                                <p className='poppins-semibold' >RM4,000.01</p>
                                <span className='!text-[var(--gray)] text-[11px] poppins-regular'>Yesterday RM2,763.01</span>
                            </div>
                            <div>
                                <img src={Order} alt="" />
                            </div>
                        </div>
                    </div>
                </Col>
                <Col xs={24} sm={12} md={6} lg={6} xl={6}>
                    <div className='relative h-[120px]'>
                        <div className='card-color-border bg-[var(--purple)]'></div>
                        <div className="card1 card absolute left-[8px]">
                            <div>
                                <h4 className='text-[var(--purple)] poppins-medium text-[10px]'>Today's Average Sales</h4>
                                <p className='poppins-semibold'>RM20.10</p>
                                <span className='!text-[var(--gray)] text-[11px] poppins-regular'>Yesterday RM22.43</span>
                            </div>
                            <div>
                                <img src={Order} alt="" />
                            </div>
                        </div>
                    </div>
                </Col>
                <Col xs={24} sm={12} md={6} lg={6} xl={6}>
                    <div className='relative h-[120px]'>
                        <div className='card-color-border bg-[var(--pinkShade)]'></div>
                        <div className="card1 card absolute left-[8px]">
                            <div>
                                <h4 className='text-[var(--pinkShade)] poppins-medium text-[10px]'>Today's Cancelled Order</h4>
                                <p className='poppins-semibold'>2</p>
                                <span className='!text-[var(--gray)] text-[11px] poppins-regular'>Yesterday 0</span>
                            </div>
                            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "end" }}>
                                <img src={Order} alt="" />
                                <div style={{ position: "absolute", marginTop: "35px", marginLeft: "15px" ,background:"red"
                                    ,borderRadius:"10px"
                                 }}>
                                    <img src={Times} alt='' className='w-4' />
                                </div>
                            </div>
                        </div>
                    </div>
                </Col>
            </Row>
        </section>
    )}
export default Card;