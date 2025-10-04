import React, { useState } from 'react';
import { Button, Drawer,  Space } from 'antd';
import Sidebar from './sideBar';

const DrawerABC = () => {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState('left');
  const showDrawer = () => {
    setOpen(true);
  };
  const onChange = e => {
    setPlacement(e.target.value);
  };
  const onClose = () => {
    setOpen(false);
  };
  return (
    <>
    <div>
        <Space>
        <Button type="primary" className='draw' onClick={showDrawer}>
        <svg viewBox="64 64 896 896" focusable="false" data-icon="menu" width="1em" height="1em" fill="currentColor" 
        aria-hidden="true"><path d="M904 160H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 
        8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0 624H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 
        8-8v-64c0-4.4-3.6-8-8-8zm0-312H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 
        8-8v-64c0-4.4-3.6-8-8-8z"></path></svg>
        </Button>
      </Space>
      <Drawer
        // title="Drawer with extra actions"
        placement={placement}
        width={500}
        onClose={onClose}
        open={open}
        // extra={
        //   <Space>
        //     <Button onClick={onClose}>Cancel</Button>
        //     <Button type="primary" onClick={onClose}>
        //       OK
        //     </Button>
        //     </Space>
        // }
        >
        <Sidebar />
      </Drawer>
    </div>
    </>
  );
};
export default DrawerABC;