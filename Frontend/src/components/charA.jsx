// import React, { useState } from "react";
// import Chart from "react-apexcharts";
// import { DatePicker } from "antd";
// import dayjs from "dayjs";
// import { daily } from "../pages/functionIntegrate";
// import { weekly } from "../pages/functionIntegrate";
// import { monthly } from "../pages/functionIntegrate";

// const { RangePicker } = DatePicker;
// const dateFormat = 'YYYY-MM-DD';

// const WeeklyVisitorChart = () => {
//   const [isActive, setIsActive] = useState("Weekly");
//   const [selectedDateRange, setSelectedDateRange] = useState(null);

//   const options = {
//     chart: {
//       id: "weekly-visitors",
//       toolbar: { show: false },
//       zoom: { enabled: false },
//     },
//     stroke: {
//       width: 2,
//     },
//     xaxis: {
//       categories: [
//         "04-18", "04-21", "04-24", "04-27", "04-30", "05-03",
//         "05-06", "05-09", "05-12", "05-15", "05-18", "05-21", "05-24"
//       ],
//       labels: {
//         style: {
//           fontSize: '10px',
//           colors: "#000",
//           fontFamily: "Poppins, sans-serif"
//         },
//       },
//     },
//     yaxis: {
//       min: 0,
//       max: 20,
//       tickAmount: 5,
//       labels: {
//         formatter: val => `${val}w`,
//         style: {
//           fontSize: '12px',
//           colors: "#000",
//           fontFamily: "Poppins, sans-serif"
//         },
//       },
//     },
//     markers: {
//       size: 5,
//       colors: ["#4063DB"], // replace with var(--graphTabsActiveColor) if using CSS vars
//       strokeWidth: 2,
//       strokeColors: "#fff",
//       hover: {
//         size: 7,
//       }
//     },
//     colors: ["#4063DB"],
//     tooltip: {
//       enabled: true,
//       y: {
//         formatter: val => `${val} visitors`
//       },
//       style: {
//         fontSize: '12px',
//         fontFamily: 'Poppins !important',
//         color:"yellow"
//       },
//     },
//     grid: {
//       borderColor: "#e5e7eb", // replace with var(--graphGridColor) if using CSS vars
//     },
//   };

//   const series = [
//     {
//       name: "Visitor Count",
//       data: [11, 9, 17, 18, 19, 15, 18, 13, 17, 11, 9, 14, 18],
//     }
//   ];

//   return (
//     <div className="bg-white p-[30px] rounded-[5px] shadow-md mt-0 mb-8 relative">
//       {isActive === "Custom" && (
//         <div className="absolute top-[-40px] right-0 mt-2 bg-white rounded-lg shadow !border-none  flex">
//           {/* Right Calendar Panel */}
//           <div className="p-2.5">
//              <RangePicker
//               value={selectedDateRange}
//               format={dateFormat}
//               placeholder={['Start Date', 'End Date']}
//               onChange={(dates) => {
//                 if (dates) {
//                   setSelectedDateRange(dates);
//                 } else {
//                   setSelectedDateRange(null);
//                 }
//               }}
//             />
//           </div>
//         </div>
//       )}
//       <div className="flex items-center justify-between mb-8 flex-wrap">
//         <div className="flex flex-wrap items-center mb-2 md:mb-0">
//           <h1 className="mr-2 !text-[15px] poppins-semibold !text-[#171717]">Consumer Visitor Count</h1>
//           <span className="text-[12px] poppins-regular text-[#7F7C7C]">
//           (Statistical Period: {isActive === "Custom" && selectedDateRange
//             ? `${selectedDateRange[0].format(dateFormat)} to ${selectedDateRange[1].format(dateFormat)}`
//             : isActive})
//           </span>
//         </div>
//         <div className="space-x-2">
//           {["Daily", "Weekly", "Monthly", "Custom"].map((label) => (
//             <button
//               onClick={() => setIsActive(label)}
//               key={label}
//               className={`px-3 py-1 border text-[12px] poppins-medium cursor-pointer border-[#8c8c8c] ${
//                 isActive === label
//                   ? "bg-[#4063DB] text-white border-none"
//                   : "text-[#8C8C8C] border-[#8c8c8c]"
//            }`}
//           >
//             {label}
//             </button>
//           ))}
//         </div>
//       </div>

//       <Chart options={options} series={series} type="line" height={350} />
//     </div>
//   );
// };

// export default WeeklyVisitorChart;




import React, { useState, useEffect } from "react";
import Chart from "react-apexcharts";
import { DatePicker } from "antd";
import dayjs from "dayjs";
import { daily, weekly, monthly } from "../pages/functionIntegrate"; // Tumhare functions import

const { RangePicker } = DatePicker;
const dateFormat = "YYYY-MM-DD";

const WeeklyVisitorChart = () => {
  const [isActive, setIsActive] = useState("Weekly");
  const [selectedDateRange, setSelectedDateRange] = useState(null);
  const [chartData, setChartData] = useState({
    categories: [],
    series: [],
  });

  // Chart ka default data (pehle weekly load karega)
  useEffect(() => {
    handleDataChange("Weekly");
  }, []);

  const handleDataChange = (type) => {
    let dataArr = [];

    if (type === "Daily") {
      dataArr = daily(); // daily() ka return array {date, total}
    } else if (type === "Weekly") {
      dataArr = weekly();
    } else if (type === "Monthly") {
      dataArr = monthly();
    }

    // Agar function se kuch return nahi ho raha to chart blank na ho
    if (dataArr && dataArr.length > 0) {
      setChartData({
        categories: dataArr.map((item) => item.date),
        series: [
          {
            name: "Visitor Count",
            data: dataArr.map((item) => item.total),
          },
        ],
      });
    }
  };

  const options = {
    chart: {
      id: "visitors-chart",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    stroke: { width: 2 },
    xaxis: {
      categories: chartData.categories,
      labels: {
        style: {
          fontSize: "10px",
          colors: "#000",
          fontFamily: "Poppins, sans-serif",
        },
      },
    },
    yaxis: {
      min: 0,
      tickAmount: 5,
      labels: {
        formatter: (val) => `${val}w`,
        style: {
          fontSize: "12px",
          colors: "#000",
          fontFamily: "Poppins, sans-serif",
        },
      },
    },
    markers: {
      size: 5,
      colors: ["#4063DB"],
      strokeWidth: 2,
      strokeColors: "#fff",
      hover: { size: 7 },
    },
    colors: ["#4063DB"],
    tooltip: {
      enabled: true,
      y: { formatter: (val) => `${val} visitors` },
      style: {
        fontSize: "12px",
        fontFamily: "Poppins !important",
      },
    },
    grid: { borderColor: "#e5e7eb" },
  };

  return (
    <div className="bg-white p-[30px] rounded-[5px] shadow-md mt-0 mb-8 relative">
      {isActive === "Custom" && (
        <div className="absolute top-[-40px] right-0 mt-2 bg-white rounded-lg shadow !border-none  flex">
          <div className="p-2.5">
            <RangePicker
              value={selectedDateRange}
              format={dateFormat}
              placeholder={["Start Date", "End Date"]}
              onChange={(dates) => {
                if (dates) {
                  setSelectedDateRange(dates);
                } else {
                  setSelectedDateRange(null);
                }
              }}
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-8 flex-wrap">
        <div className="flex flex-wrap items-center mb-2 md:mb-0">
          <h1 className="mr-2 !text-[15px] poppins-semibold !text-[#171717]">
            Consumer Visitor Count
          </h1>
          <span className="text-[12px] poppins-regular text-[#7F7C7C]">
            (Statistical Period:{" "}
            {isActive === "Custom" && selectedDateRange
              ? `${selectedDateRange[0].format(dateFormat)} to ${selectedDateRange[1].format(dateFormat)}`
              : isActive}
            )
          </span>
        </div>
        <div className="space-x-2">
          {["Daily", "Weekly", "Monthly", "Custom"].map((label) => (
            <button
              onClick={() => {
                setIsActive(label);
                if (label !== "Custom") {
                  handleDataChange(label);
                }
              }}
              key={label}
              className={`px-3 py-1 border text-[12px] poppins-medium cursor-pointer ${
                isActive === label
                  ? "bg-[#4063DB] text-white border-none"
                  : "text-[#8C8C8C] border-[#8c8c8c]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <Chart options={options} series={chartData.series} type="line" height={350} />
    </div>
  );
};

export default WeeklyVisitorChart;
