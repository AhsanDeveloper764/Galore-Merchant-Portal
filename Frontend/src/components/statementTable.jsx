import React, { useState , useEffect } from "react";
import { ConfigProvider, Pagination, Table } from "antd";
import { DownOutlined, UpOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

const columns = [
  {
    title: "Statements",
    dataIndex: "Statements",
    width: 250,
    align: "start",
  },
  {
    title: "Total Payout Released",
    dataIndex: "Released",
    width: 180,
    align: "start",
  },
  {
    title: "Dated",
    dataIndex: "Dated",
    width: 130,
    align: "start",
  },
  {
    title: "Action",
    dataIndex: "Action",
    width: 150,
  },
];

const data = Array.from({ length: 24 }).map((_, i) => ({
  key: i,
  Statements: (
    <div className="text-start" >
      <span className="poppins-regular text-[12px] text-[#7F7C7C]">
        Statement: 2024/12/23 - 2024/12/29
      </span>
    </div>
  ),
  Released: (
    <div className="text-start" >
      <span className="poppins-regular text-[12px]" style={{color: "#7F7C7C" }} >
        RM0.00
      </span>
    </div>
  ),
  Dated: (
    <div className="text-start" >
      <span className="poppins-regular text-[12px]" style={{color: "#7F7C7C" }} >
        29 Dec 2024
      </span>
    </div>
  ),
  Action: (
    <div className="text-start" >
      <Link to={"/income-statements"}><span className="poppins-regular text-[12px]" style={{color: "var(--orange)" }}>Download</span></Link>
    </div>
  ),
  
}));
const StatementTable = () => {
  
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
        className="statement-table"
        dataSource={paginatedData}
        scroll={{ x: 10 }}
        tableLayout="fixed"
        pagination={false}
      />
      <div className="my-5 flex items-center justify-center gap-2">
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

export default StatementTable;
