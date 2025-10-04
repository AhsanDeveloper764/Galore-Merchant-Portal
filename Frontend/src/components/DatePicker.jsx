import React, { useState } from "react";
import { DatePicker } from "antd";
import dayjs from "dayjs";
import Calender from "../assets/calendar.png"


const { RangePicker } = DatePicker;
const dateFormat = 'YYYY-MM-DD';

const CustomDateRangePicker = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative z-50">
      <div
        className="flex items-center gap-2 border border-[#cfcbcb] px-6 py-2.5 rounded cursor-pointer"
        onClick={() => setOpen(!open)} >
        <div className="flex items-center gap-2">
            <img src={Calender}  alt="" className="w-4 h-4" />
            <span className="text-[12px] poppins-regular text-[#7F7C7C]">Select Date:</span>
        </div>
        <span className="text-[12px] poppins-regular text-[#7F7C7C]">01/01/2025 - 30/06/2025</span>
        <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {open && (
        <div className="absolute top-[32px] mt-2 bg-white rounded-lg shadow !border-none  flex">
          {/* Right Calendar Panel */}
          <div className="p-2.5">
             <RangePicker
                defaultValue={[dayjs('2019-09-03', dateFormat), dayjs('2019-11-22', dateFormat)]}
             />
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomDateRangePicker;

