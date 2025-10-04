import React, { useState, useEffect } from "react";
import { Table, Pagination, ConfigProvider } from "antd";

const ReusableTable = ({
  columns,
  dataSource = [],
  loading = false,
  rowKey = "id",
  className
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [paginatedData, setPaginatedData] = useState([]);

  useEffect(() => {
    // Slice data when dataSource, currentPage, or pageSize changes
    const start = (currentPage - 1) * pageSize;
    const end = currentPage * pageSize;
    setPaginatedData(dataSource.slice(start, end));
  }, [dataSource, currentPage, pageSize]);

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
        loading={loading}
        rowKey={rowKey}
        className={className}
        scroll={{ x: "max-content" }}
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
          total={dataSource.length}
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
        <span className="text-[12px] poppins-regular text-[#000000]">Total {dataSource.length} items</span>
      </div>
      </div>
    </div>
  );
};

export default ReusableTable;
