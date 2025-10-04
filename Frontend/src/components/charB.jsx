// import React, { useState } from "react";
// import Chart from "react-apexcharts";
// import ChartImg from  "../assets/chart-group.webp";
// import { DatePicker } from "antd";
// import dayjs from "dayjs";

// const { RangePicker } = DatePicker;
// const dateFormat = 'YYYY-MM-DD';

// const ChartCard = () => {
  

//   const [isActive, setIsActive] = useState("Weekly");
//   const [selectedDateRange, setSelectedDateRange] = useState(null);
  
//   const barChartOptions = {
//     chart: {
//       type: "bar",
//       stacked: true,
//       toolbar: { show: false },
//     },
//     plotOptions: {
//       bar: {
//         horizontal: false,
//         columnWidth: "45%",
//         borderRadius: 1,
//       },
//     },
//     colors: ["#38B4B2", "#B165FF"], // teal & purple
//     dataLabels: {
//       enabled: false,
//     },
//     stroke: {
//       show: true,
//       width: 2,
//       colors: ["transparent"],
//     },
//     xaxis: {
//       labels: {
//         show: true,
//         style: {
//           fontSize: '12px',
//           colors: "#000",
//           fontFamily: "Poppins, sans-serif"
//         },
//       },
//       categories: [
//         "06-30", "07-01", "07-02", "07-03", "07-07", "07-09", "07-11", "07-13",
//         "07-14", "07-16", "07-17", "07-18", "07-19", "07-23", "07-24"
//       ],
//     },
//     yaxis: {
//       min: 0,
//       max: 25,
//       tickAmount: 5,
//       labels: {
//         formatter: val => `${val} orders`,
//         style: {
//           fontSize: '12px',
//           colors: "#000",
//           fontFamily: "Poppins, sans-serif"
//         },
//       },
//     },
//     legend: {
//       position: "bottom",
//       fontSize: '13px',
//       fontFamily: 'Poppins',
//     },
//     states: {
//       hover: {
//         filter: {
//           type: 'none',
//           value: 0.3,
//         }
//       },
//     },
//     fill: {
//       opacity: 1,
//     },
//     tooltip: {
//       y: {
//         formatter: (val) => `${val} orders`,
//       },
//     },
//     grid: {
//       borderColor: "#e0e0e0",
//     },
//   };

//   const barChartSeries = [
//     {
//       name: "Delivery",
//       data: [2, 1, 0, 3, 0, 1, 1, 1, 7, 2, 12, 1, 3, 9, 10],
//     },
//     {
//       name: "Self-Pickup",
//       data: [1, 1, 5, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.5],
//     },
//   ];

//   return (
//     <div className=" bg-white p-4 rounded-lg shadow-md w-full relative">
//       {isActive === "Custom" && (
//         <div className="absolute top-[-50px] right-0 mt-2 bg-white rounded-lg shadow !border-none  flex">
//           {/* Right Calendar Panel */}
//           <div className="p-2.5">
//              <RangePicker
//              value={selectedDateRange}
//              format={dateFormat}
//              placeholder={["Start Date","End Date"]}
//              onChange={(dates) => {
//                 if (dates){
//                   setSelectedDateRange(dates)
//                 }else{
//                   setSelectedDateRange(null)
//                 }
//              }}
//           />
//           </div>
//         </div>
//       )}
//     <div className="flex items-center justify-between mb-8 flex-wrap">
//       <div className="flex flex-wrap items-center mb-2 md:mb-0">
//           <h1 className="mr-2 !text-[15px] poppins-semibold !text-[#171717]">Consumer Visitor Count</h1>
//           <span className="text-[12px] poppins-regular text-[#7F7C7C]">
//             (Statistical Period: {isActive === "Custom" && selectedDateRange
//             ? `${selectedDateRange[0].format(dateFormat)} to ${selectedDateRange[1].format(dateFormat)}`
//             : isActive})
//           </span>
//         </div>

//         <div className="space-x-2">
//           {["Daily", "Weekly", "Monthly", "Custom"].map((label) => (
//             <button
//               onClick={() => setIsActive(label)}
//               key={label}
//               className={`cursor-pointer px-3 py-1 border text-[12px] poppins-medium border-[#8c8c8c] ${
//                 isActive === label
//                   ? "bg-[#4063DB] text-white border-[#4063DB]"
//                   : "text-[#8C8C8C] border-[#8c8c8c]"
//               }`}
//             >
//               {label}
//             </button>
//           ))}
//         </div>
//       </div>
//       <div className="flex items-start justify-between">
//       <div className="w-[75%]">
//        <Chart
//           options={barChartOptions}
//           series={barChartSeries}
//           type="bar"
//           height={400}
//         />
//       </div>
//       <div className="w-[26%] relative mt-6  flex justify-center items-center">
//         <img src={ChartImg} alt="Conversion Funnel" className="w-full max-w-xs lg:max-w-sm"/>
//       <div className="flex flex-col text-center absolute top-22 right-4">
//         <p className="text-[8px] text-[#A4C3DA] poppins-regular">Checkout Conversion Rate</p>
//         <p className="text-[12px] text-[#171717] poppins-medium">80%</p>
//       </div>
//       <div className="border-r-[3px] border-r-white flex flex-col text-center absolute top-46 right-0">
//         <p className="text-[8px] text-[#E37561] poppins-regular mr-3">Payment Conversion Rate</p>
//         <p className="text-[12px] text-[#171717] poppins-medium">6.42%</p>
//       </div>
//       <div className="flex flex-col text-center absolute top-66 right-10">
//         <p className="text-[8px] text-[#E37561] poppins-regular">Visitor Conversion Rate</p>
//         <p className="text-[12px] text-[#171717] poppins-medium">2.57%</p>
//       </div>
//       </div>
//       </div>
//     </div>

//   );
// };

// export default ChartCard;

import React, { useState, useEffect } from "react";
import Chart from "react-apexcharts";
import ChartImg from "../assets/chart-group.webp";
import { DatePicker } from "antd";
import dayjs from "dayjs";
import { daily, weekly, monthly } from "../pages/functionSecond"; // import functions

const { RangePicker } = DatePicker;
const dateFormat = 'YYYY-MM-DD';

const ChartCard = () => {
  const [isActive, setIsActive] = useState("Weekly");
  const [selectedDateRange, setSelectedDateRange] = useState(null);
  const [chartCategories, setChartCategories] = useState([]);
  const [chartSeries, setChartSeries] = useState([]);

  // Load default data
  useEffect(() => {
    updateChartData(isActive);
  }, [isActive]);

  const updateChartData = (period) => {
    let data = [];
    if (period === "Daily") {
      data = daily();
    } else if (period === "Weekly") {
      data = weekly();
    } else if (period === "Monthly") {
      data = monthly();
    }

    if (data.length > 0) {
      setChartCategories(data.map(item => item.date));
      setChartSeries([
        { name: "Delivery", data: data.map(item => item.delivery) },
        { name: "Self-Pickup", data: data.map(item => item.pickup) }
      ]);
    }
  };

  const barChartOptions = {
    chart: { type: "bar", stacked: true, toolbar: { show: false } },
    plotOptions: { bar: { horizontal: false, columnWidth: "45%", borderRadius: 1 } },
    colors: ["#38B4B2", "#B165FF"],
    dataLabels: { enabled: false },
    stroke: { show: true, width: 2, colors: ["transparent"] },
    xaxis: {
      categories: chartCategories,
      labels: {
        show: true,
        style: { fontSize: '12px', colors: "#000", fontFamily: "Poppins, sans-serif" }
      }
    },
    yaxis: {
      min: 0,
      labels: {
        formatter: val => `${val} orders`,
        style: { fontSize: '12px', colors: "#000", fontFamily: "Poppins, sans-serif" }
      }
    },
    legend: { position: "bottom", fontSize: '13px', fontFamily: 'Poppins' },
    states: { hover: { filter: { type: 'none', value: 0.3 } } },
    fill: { opacity: 1 },
    tooltip: { y: { formatter: (val) => `${val} orders` } },
    grid: { borderColor: "#e0e0e0" }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md w-full relative">
      {isActive === "Custom" && (
        <div className="absolute top-[-50px] right-0 mt-2 bg-white rounded-lg shadow flex">
          <div className="p-2.5">
            <RangePicker
              value={selectedDateRange}
              format={dateFormat}
              placeholder={["Start Date","End Date"]}
              onChange={(dates) => {
                if (dates) setSelectedDateRange(dates);
                else setSelectedDateRange(null);
              }}
            />
          </div>
        </div>
      )}
      <div className="flex items-center justify-between mb-8 flex-wrap">
        <div className="flex flex-wrap items-center mb-2 md:mb-0">
          <h1 className="mr-2 ml-6 mt-2 !text-[15px] poppins-semibold !text-[#171717]">Consumer Order Volume</h1>
          <span className="text-[12px] mt-2 poppins-regular text-[#7F7C7C]">
            (Statistical Period: {isActive === "Custom" && selectedDateRange
              ? `${selectedDateRange[0].format(dateFormat)} to ${selectedDateRange[1].format(dateFormat)}`
              : isActive})
          </span>
        </div>
        <div className="space-x-2">
          {["Daily", "Weekly", "Monthly", "Custom"].map((label) => (
            <button
              onClick={() => setIsActive(label)}
              key={label}
              className={`cursor-pointer px-3 py-1 border text-[12px] poppins-medium border-[#8c8c8c] ${
                isActive === label
                  ? "bg-[#4063DB] text-white border-[#4063DB]"
                  : "text-[#8C8C8C] border-[#8c8c8c]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-start justify-between">
        <div className="w-[75%]">
          <Chart options={barChartOptions} series={chartSeries} type="bar" height={400} />
        </div>
        <div className="w-[26%] relative mt-6 flex justify-center items-center">
          <img src={ChartImg} alt="Conversion Funnel" className="w-full max-w-xs lg:max-w-sm"/>
          <div className="flex flex-col text-center absolute top-22 right-4">
            <p className="text-[8px] text-[#A4C3DA] poppins-regular">Checkout Conversion Rate</p>
            <p className="text-[12px] text-[#171717] poppins-medium">80%</p>
          </div>
          <div className="border-r-[3px] border-r-white flex flex-col text-center absolute top-46 right-0">
            <p className="text-[8px] text-[#E37561] poppins-regular mr-3">Payment Conversion Rate</p>
            <p className="text-[12px] text-[#171717] poppins-medium">6.42%</p>
          </div>
          <div className="flex flex-col text-center absolute top-66 right-10">
            <p className="text-[8px] text-[#E37561] poppins-regular">Visitor Conversion Rate</p>
            <p className="text-[12px] text-[#171717] poppins-medium">2.57%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartCard;
