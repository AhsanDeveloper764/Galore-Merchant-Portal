import React, { createContext } from 'react';
import { Button, Modal, Space } from 'antd';
import { Link } from 'react-router-dom';

const ReachableContext = createContext(null);
const UnreachableContext = createContext(null);

const config = {
  title: <>
  <p className='text-[#FF0000] text-[16px] poppins-semibold'>Are you sure you want to sign out?</p>
  </>,
  content: (
    <>  
      <p className='poppins-regular text-[14px]'>You'll be logged out from your account. You can always sign back in later.</p>
    </>
  ),
  okText: <>
    <Link to={"/"}><p className='text-white'>Yes, SignOut</p></Link>
  </>,
  cancelText: 'Cancel',
  className:"custom-confirm-modal",
  okButtonProps: {
    className:
    'poppins-medium border border-[var(--orange)] bg-[var(--orange)] !px-14 !py-4 text-white !rounded-[0px] hover:!bg-black hover:text-black',
  },
  cancelButtonProps: {
    className:
    'poppins-medium border !border-[var(--orange)] !bg-white !px-5 !py-4 !text-[var(--orange)] !rounded-[0px] !hover:bg-white !hover:text-[var(--orange)]',
  },
};

const ConfirmPop = () => {
  const [modal, contextHolder] = Modal.useModal();

  return (
    <ReachableContext.Provider value="Light">
      <Space>
        <Button
          onClick={async () => {
            const confirmed = await modal.confirm(config);
            console.log('Confirmed: ', confirmed);
          }} className='!border-none !bg-transparent !text-[#565C67] !text-[14px] poppins-regular'
        > LogOut </Button>
      </Space>

      {/* This must be under the same context you want to access */}
      {contextHolder}

      {/* This will not work because it's outside the modal context */}
      <UnreachableContext.Provider value="Bamboo" />
    </ReachableContext.Provider>
  );
};

export default ConfirmPop;
