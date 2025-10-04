import React from 'react';
import SideImg from '../assets/SignFood.png';
import Galore from '../assets/LiveChatLogo.png';
import { Row ,Col } from 'antd';
import SignInForm from '../components/SignInForm';
import Pattern from "../assets/pattern.png";

const SignIn = () => {
  return (
    <div className='!bg-white'>
    <Row gutter={[0, 0]} className="">
      <Col xs={24} sm={24} md={12} lg={13} xl={13}>
      <div className='h-screen flex flex-col justify-between p-8 ml-4'>
        <div className='flex items-start'>
            <img src={Galore} alt="" className='w-[130px]' />
        </div>
        <div className='flex flex-col items-center justify-center gap-8'>
          <div className='mb-5'>
            <h1 className='poppins-semibold text-[var(--LightOrange)]'>Let's begins business here.</h1>
          </div>
          <div className='ml-4'>
            <SignInForm />
          </div>
        </div>
        <div className='flex justify-between'>
            <a href='' className='!text-[var(--ExtraLightGrey)] poppins-regular'>Privacy Policy</a>
            <p className='text-[var(--ExtraLightGrey)] poppins-regular'>Copyright 2025</p>
        </div>
      </div>
      </Col>
      <Col xs={24} sm={0} md={12} lg={11} xl={11} className='!hidden md:!block'>
      <div className="!bg-[var(--LightOrange)] w-full h-screen relative">
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4">
          <img src={SideImg} alt="" className="w-[400px]" />
      <div className="max-w-[600px] text-center">
        <p className="poppins-semibold text-white text-[27px]">
          Understanding your business effortlessly and thoroughly
        </p>
      </div>
      <div className="max-w-[370px] text-center mt-4">
        <p className="poppins-regular text-white text-[13px]">Gain valuable insights, streamline operations, and make informed decisions with ease</p>
      </div>
      </div>
      <div className="absolute inset-0 flex right-32 top-28 items-center justify-center">
          <img src={Pattern} alt="" className=" w-[100%] h-[100%] object-contain" />
      </div>
    </div>
    </Col>
    </Row>
    </div>
  )
}
export default SignIn