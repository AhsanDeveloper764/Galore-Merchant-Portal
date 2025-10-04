import React, { useState } from 'react';
import { Switch } from 'antd';
import axios from 'axios';

const SwitchToggle = () => {
  const [input, setInput] = useState(true);

  const handle = async (value) => {
    // try {
    //     const resp = await axios.patch("http://localhost:2000/users/${productName}",{active:value})
    //     setInput(value); 
    // }catch(err){
    //     console.log("error",err);
    // }
  };
  return <Switch Checked={input} onChange={handle} />;

};

export default SwitchToggle;
