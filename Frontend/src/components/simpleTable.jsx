import React ,{useState,useEffect}from "react";
import { ConfigProvider, Pagination, Table } from "antd";
import alt from "../assets/copy-alt.png"
import { PlusOutlined, MinusOutlined, DownOutlined, UpOutlined } from "@ant-design/icons";

const columns = [
  {
    title: "Order",
    dataIndex: "Order",
    align: "start",
  },
  {
    title: "Payout Released On",
    dataIndex: "Payout",
    align: "center",
  },
  {
    title: "Status",
    dataIndex: "Status",
    align: "center",
  },
  {
    title: "Payment Method",
    dataIndex: "Payment",
  },
  {
    title: "Release Amount",
    dataIndex: "Release",
    align: "center",
  },
];

  const data = Array.from({ length: 100 }).map((_, i) => ({
        key: i,
        Order:<div className=" flex flex-col items-start">
      <div className="w-35">
        <div className="flex items-center justify-between gap-3">
          <span className="poppins-regular text-[12px] text-[#000]">#1215360</span>
          <img src={alt} alt="" className="w-3 h-3 cursor-pointer" />
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="poppins-light text-[12px] text-[#000]">12532643755</span>
          <img src={alt} alt="" className="w-3 h-3 cursor-pointer" />
        </div>
      </div>
        <span className="poppins-regular text-[10px]" style={{color: "#969191"}}>Buyer: Zeeshan Andy</span>
        </div>,


        Payout: <div className="text-start">
            <span className="poppins-regular text-[12px]" style={{color:"var(--black123)"}}>15/11/2024</span>
          </div>,


        Status:<div>
              <span className="poppins-regular text-[12px]" style={{color:"var(--black123)"}}>
                Payment completed at the counter (Cash on Delivery)</span>
            </div>,


        Payment: <div className="text-start">
                <span className="poppins-regular text-[12px]" style={{color:"var(--black123)"}}>Cash</span>
              </div>,


        Release: <div className="text-start" >
            <span className="poppins-regular text-[12px]" style={{color:"var(--black123)"}}>RM105.00</span>
          </div>,

        
        description:
        <div className="flex items-center justify-end">
        <div className="w-1/2 border border-[#F4F4F4] rounded-md bg-[#F4F4F4] font-[Poppins-Regular] p-3">
        <div className="flex items-center justify-start">
          <span className="poppins-regular text-[13px] text-[var(--orange)] ">
          Income Breakdown</span>
        </div>
        <div className="flex items-start justify-between gap-32 mr-1">
      
        {/* Left Column */}
        <div className="flex flex-col items-start justify-start gap-1.5">
          <span className="poppins-regular text-[12px] text-[#7F7C7C]">Nasi Goreng x 1</span>
          <span className="poppins-regular text-[12px] text-[#7F7C7C]">Coke x1</span>
          <span className="poppins-regular text-[12px] text-[#7F7C7C]">Noodle x1</span>
          <span className="poppins-regular text-[12px] text-[#7F7C7C]">Delivery Fee Rebate from Galore</span>
          <span className="poppins-regular text-[12px] text-[#7F7C7C]">Shipping Fee Charged by Platform</span>
          <span className="poppins-regular text-[12px] text-[#7F7C7C]">Commission Fee (Incl. SST)</span>
          <span className="poppins-regular text-[12px] text-[#7F7C7C]">Transaction Fee (Inc. SST)</span>
        </div>

        {/* Right Column */}
        <div className="flex flex-col items-start justify-start gap-1.5">
          <span className="poppins-semibold text-[12px] text-[#000000]">RM10.00</span>
          <span className="poppins-semibold text-[12px] text-[#000000]">RM5.60</span>
          <span className="poppins-semibold text-[12px] text-[#000000]">RM10.00</span>
          <span className="poppins-semibold text-[12px] text-[#000000]">RM0.00</span>
          <span className="poppins-semibold text-[12px] text-[#000000]">-RM3.99</span>
          <span className="poppins-semibold text-[12px] text-[#000000]">RM3.99</span>
          <span className="poppins-semibold text-[12px] text-[#000000]">RM0.00</span>
        </div>

        </div>
        </div>
        </div> 
  }));

const SimpleTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [paginatedData, setPaginatedData] = useState([]);
  
    useEffect(() => {
      // Slice data when dataSource, currentPage, or pageSize changes
      const start = (currentPage - 1) * pageSize;
      const end = currentPage * pageSize;
      setPaginatedData(data.slice(start, end));
    }, [data, currentPage, pageSize]);
  
    const itemRender = (_, type, originalElement) => {
      if (type === "prev") return <>
      <div className="bg-[#F4F5F8] px-4 flex items-center hover:bg-[var(--orange)] hover:!text-white">
        <a className="!text-[12px] !text-[#000000] poppins-regular hover:!text-white">Previous Page</a>
      </div>
      </>
      if (type === "next") return <>
      <div className="bg-[#F4F5F8] px-4 flex items-center hover:bg-[var(--orange)] hover:!text-white">
        <a className="!text-[12px] !text-[#000000] poppins-regular hover:!text-white">Next Page</a>
      </div>
      </>
      return originalElement;
    };
  return (
    <div>
      <Table
        columns={columns}
        dataSource={paginatedData}
        className="statement-table"
        pagination={false}
        scroll={{ x: 800 }}
        tableLayout="fixed"
        expandable={{
          expandedRowRender: (record) => <div>{record.description}</div>,
          expandIconColumnIndex: 2,
          expandIcon: ({ expanded, onExpand, record }) =>
            expanded ? (
              <DownOutlined onClick={(e) => onExpand(record, e)} />
            ) : (
              <UpOutlined onClick={(e) => onExpand(record, e)} />
            ),
        }}
      />
      <div className="page flex items-center justify-center gap-2">
         <ConfigProvider
          locale={{
            Pagination: {
              items_per_page: "items per page",
            },
          }}
        >
        <Pagination
          current={currentPage}
          pageSize={10}
          total={data.length}
          showSizeChanger={false}
          // pageSizeOptions={["10", "20", "50"]}
          showLessItems
          onChange={(page, pageSize) => {
            setCurrentPage(page);
            setPageSize(pageSize);
          }}
          itemRender={itemRender}
          showTotal={null}
          />
        </ConfigProvider>
      <div className="bg-[#F4F5F8] px-3 py-1.5">
        <p className="text-[12px] poppins-regular text-[#000000]">10 items per Page</p>
      </div>
      <div>
        <span className="text-[12px] poppins-regular text-[#000000]">Total {data.length} items</span>
      </div>
      </div>
    </div>
    
  );
};

export default SimpleTable;
