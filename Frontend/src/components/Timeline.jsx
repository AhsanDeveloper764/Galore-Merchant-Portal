import React from "react";
import { ClockCircleOutlined, CheckCircleFilled } from "@ant-design/icons";
import { Timeline } from "antd";

const TimelineAbc = () => {
  return (
    <Timeline
      mode="left"
      items={[
        {
          label: "21-05-2025, Monday 12:05:01 AM",
          dot: <CheckCircleFilled style={{ color: "#fa541c", fontSize: "16px"}} />,
          children: (
            <div>
              <p className="font-semibold text-black text-[12px]">The courier has delivered.</p>
              <p className="text-gray-600 text-sm text-[11px]">
                The courier has delivered, and the order is successfully delivered.
              </p>
            </div>
          ),
        },
        {
          label: "20-05-2025, Sunday 11:50:01 PM",
          children: (
            <div>
              <p className="font-semibold text-[12px]">The courier is in the process of delivery.</p>
              <p className="text-gray-600 text-sm text-[11px]">The courier has departed.</p>
            </div>
          ),
        },
        {
          label: "20-05-2025, Sunday 10:50:11 AM",
          children: (
            <div>
              <p className="font-semibold text-[12px]">The courier has accepted the delivery order.</p>
              <p className="text-gray-600 text-sm text-[11px]">
                The courier has accepted the order and is awaiting delivery.
              </p>
            </div>
          ),
        },
        {
          label: "20-05-2025, Sunday 10:42:11 AM",
          children: (
            <div>
              <p className="font-semibold text-black text-[12px]">Courier did not accept the order.</p>
              <p className="text-gray-600 text-sm text-[11px]">
                The delivery person has exceeded the time limit and has not accepted the order.
              </p>
            </div>
          ),
        },
        {
          label: "20-05-2025, Sunday 10:15:11 AM",
          children: (
            <div>
              <p className="font-semibold text-[12px]">The seller has accepted the order.</p>
              <p className="text-gray-600 text-sm text-[11px]">The seller is preparing the goods.</p>
            </div>
          ),
        },
        {
          label: "20-05-2025, Sunday 10:10:11 AM",
          children: (
            <div>
              <p className="font-semibold text-[12px]">Payment successful.</p>
              <p className="text-gray-600 text-sm text-[11px]">The payment for the order was successful.</p>
            </div>
          ),
        },
        {
          label: "20-05-2025, Sunday 09:50:11 AM",
          children: (
            <div>
              <p className="font-semibold text-[12px]">The customer has submitted the order.</p>
              <p className="text-gray-600 text-sm text-[11px]">
                Expected delivery: May 21 at 12:05AM.
              </p>
            </div>
          ),
        },
      ]}
    />
  );
};

export default TimelineAbc;
