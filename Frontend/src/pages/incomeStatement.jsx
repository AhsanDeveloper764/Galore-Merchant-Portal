"use client"
import React from "react";
import Layout from "../components/Layout";
import TabUnderline from "../components/newExtra";
import StatementTable from "../components/statementTable";
import CustomDateRangePicker from "../components/DatePicker";

const IncomeStatements = () => {
  return <>
    <Layout>
    <div className="mt-8 ml-8" >
        <p className="poppins-medium text-[14px]" style={{color: "var(--black123)"}}>Income Statements</p>
    </div>
    <section className="contentABC !mt-0 !pt-0 !px-0">
    <div className="contentABC !shadow-none !ml-0 !mt-7 !py-[0px] !px-[0px]">
      <div className="ml-0 mt-0 mb-0 !pt-[0px] pl-[0px] !pr-[0px]">
        <TabUnderline name={"Income Detail"} />
      </div>
      <div className="mb-6 ml-6 !flex !items-center ">
        <CustomDateRangePicker />
      </div>
      <div className="ml-6">
        <StatementTable />
      </div>
    </div>
    </section>
    </Layout>
  </>  
}

export default IncomeStatements;

