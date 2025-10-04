import React, { useState } from 'react';
import { Button,Form, Input} from 'antd';
import Email from "../assets/Email.png";
import Lock from "../assets/Lock.png";
import '../ant.css'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const SignInForm = () => {
  const onFinish = values => {
    console.log('Received values of form: ', values);
    signInValid()
  };

  const navigation = useNavigate();

  const values = {
    email:"demo@galore.my",
    password:"123456"
  }

  const [inputValue , setinputValue] = useState({
    email:"",
    password:""
  })

  const signInValid = () => {
    if(inputValue.email === values.email && inputValue.password === values.password){
      navigation("/dashboard")
      toast.success("Login Successfully",{
      });
    }else{
      toast.error("Invalid credentials. Please try again later.");
    }
  }

  
  return (
  <div>
    <Form
      name="login"
      initialValues={{ remember: true }}
      style={{display: "flex" ,flexDirection:"column" ,alignItems:'center' , justifyContent:'end' , marginRight:"19px" }}
      onFinish={onFinish} >
      <Form.Item name="email"  rules={[{ required: true, message: 'Please input your Username!' }]}>
         <Input prefix={
            <img src={Email} alt="user" className="w-5 h-5 mr-2 object-contain" />
         }  placeholder="EMAIL" value={inputValue.email} onChange={(e)=> setinputValue({...inputValue, email: e.target.value})} 
            className='!poppins-light text-[2px] input-abc' />
      </Form.Item>
      
      <Form.Item
        name="password"
        rules={[{ required: true, message: 'Please input your Password!' }]}
        className=''
      >
        <Input.Password prefix={
          <img
            src={Lock}
            alt='Lock'
            className='w-5 h-5 mr-2 object-contain'
          />
        } type="password" name='password'  placeholder="PASSWORD" value={inputValue.password} 
          onChange={(e)=> setinputValue({...inputValue, password: e.target.value})}
          className='poppins-semibold !text-[12px] input-abc' />
      </Form.Item>

      <div  className='!mb-7 flex items-end justify-end w-[310px]'>
          <a href="#" className='!text-[#FD683E] !text-[13px] poppins-regular'>Forgot password ?</a>
      </div>


      <Form.Item>
        <Button block type="primary" htmlType="submit" className='btn-sgin poppins-light !text-[14px]'>SIGN IN</Button>
      </Form.Item>
    </Form>

    </div>
  );
};
export default SignInForm;