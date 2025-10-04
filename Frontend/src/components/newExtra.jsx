import React, { useState } from 'react';
import TabXYZ from './tabs';


const TabUnderline = (props) => {
  const [activeTab, setActiveTab] = useState('Pending');

  const table = [
  {
    key: '1',
    label: 'All',
  },
  {
    key: '2',
    label: 'Pending',
  },
  {
    key: '3',
    label: 'Released',
  },
  ];

  return (
  <section className="relative ml-6 mt-1 mb-3 !pt-[30px] !pl-[5px] !pr-[0px]">
        <div>
            <h2 className="poppins-medium text-[14px] text-[#000]">{props.name}</h2>
        </div>
        <div className=''>
            <TabXYZ itemTabA={table} />
        </div>
    
  </section>
   
  );
};

export default TabUnderline;
