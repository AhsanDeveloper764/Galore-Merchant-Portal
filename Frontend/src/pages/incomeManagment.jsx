import { Col, Divider, Row } from "antd";
import wallet2 from "../assets/wallet2.png";
import anglerightsmall from "../assets/angle-right-small.png"; 
import Cloud from "../assets/clouddownload.png"
import SimpleTable from "../components/simpleTable";
import TabUnderline from "../components/newExtra";
import CustomDateRangePicker from "../components/DatePicker";
import Layout from "../components/Layout";
import { Link } from "react-router-dom";


export default function IncomeManagment() {
  return (
    <Layout>
    {/*Content */}
    <Row className="p-8">
        <Col xs={24} sm={24} md={17}>
            <section className="contentABC !shadow-none !mr-0 !ml-0 !mb-0 h-[245px] !rounded-lg  !p-0">
                <Row className="pb-3 border-b-[2px] border-[var(--gray223)]">
                    <Col xs={24} sm={24} lg={8}>
                        <section className="flex gap-3 !pt-[20px] !pl-[25px] !pr-[0px]">
                            <img src={wallet2} className="w-[19px] h-[19px]" />
                            <h2 className="poppins-semibold text-[14px] text-[#000]">My Income</h2>
                        </section>
                    </Col>
                    <Col xs={24} sm={24} lg={16}>
                        <div className=" justify-start item-start flex gap-12 !pt-[20px] !pl-[20px] !pr-[10px]">
                            <p className="poppins-regular text-[12px]" style={{  color: "var(--gray222)"}}>
                            My Bank Account: MAYBANK BANKING BHD (MAYBANK) ******2292</p>
                        <Link to={'/balance-managment'}><p className="flex gap-2 poppins-regular text-[10px]" style={{ color: "var(--orange)"}}>
                        My Balance <img src={anglerightsmall} className="w-[14px] h-[14px]" /> </p>
                        </Link> 
                        </div>
                    </Col>
                </Row>
            <div className="pt-4 pl-8 pb-5 flex items-center justify-start gap-6">
            <div className="flex flex-col items-start gap-2 border-r-[1.5px] border-[var(--lightgrey)] w-1/3">
                <p className="poppins-medium text-[15px]" style={{color: "var(--black123)"}}>Income Overview</p>
                <p className="poppins-medium text-[10px]" style={{color: "var(--black123)"}}>Pending</p>
                <p className="text-[10px] poppins-regular" style={{color: "var(--greyabc)"}}>Total</p>
                <p className="poppins-medium text-[20px]" style={{color: "var(--black123)"}}>
                <span className="poppins-medium text-[12px]" style={{color: "var(--black123)"}}>RM</span>
                0.00</p>
            </div>
            <div className="mt-10">
                <p className="poppins-medium text-[10px]" style={{color: "var(--black123)"}}>Released</p>
                <div className="flex items-center mt-3 gap-12">
                <div className="flex flex-col items-start gap-0">
                    <p className="poppins-regular text-[10px]" style={{color: "var(--greyabc)"}}>This Week</p>
                    <p className="poppins-medium text-[20px]" style={{color: "var(--black123)"}}>
                    <span className="poppins-medium text-[12px]" style={{color: "var(--black123)"}}>RM</span>
                    0.00</p>
                </div>
                <div className="flex flex-col items-start gap-1">
                    <p className="poppins-regular text-[10px]" style={{color: "var(--greyabc)"}}>This Month</p>
                    <p className="poppins-medium text-[12px]" style={{color: "var(--black123)"}}>RM0.00</p>
                </div>
                <div className="flex flex-col items-start gap-1">
                    <p className="poppins-regular text-[10px]" style={{color: "var(--greyabc)"}}>Total</p>
                    <span className="poppins-medium text-[12px]" style={{color: "var(--black123)"}}>RM 1,766.10</span>
                </div>
                </div>
            </div>
            </div>
            </section>
        </Col>

        <Col  xs={24} sm={24} md={7}>
        <section className="!bg-[var(--color-white)]  !border-[2px] !rounded-md !shadow-none 
        !border-[var(--borderIncome)] !mt-10  !mb-[0px] !ml-[20px] !pt-[18px] !pr-[25px] !pb-[10px] !pl-[20px]">
            <div className="flex items-center justify-between">
                <p className="text-[11px] poppins-medium text-[#000000]">Income Statements</p>
            <div className="flex items-center gap-1">
                <span className="poppins-medium text-[12px]" style={{color:"var(--orange)"}}>More</span>
                <img src={anglerightsmall} alt="" />
            </div>
            </div>
            <div className="flex items-center justify-between mt-2 pb-1 border-b border-[var(--borderMore)]">
                <span className="poppins-light text-[10px]" style={{color:"var(--black123)"}}>
                07 Jul - 13 Jul 2025</span>
                <img src={Cloud} alt="" className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between mt-2 pb-1 border-b border-[var(--borderMore)]">
                <span className="poppins-light text-[10px]" style={{color:"var(--black123)"}}>
                07 Jul - 13 Jul 2025</span>
                <img src={Cloud} alt="" className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between mt-2 pb-1 border-b border-[var(--borderMore)]">
                <span className="poppins-light text-[10px]" style={{color:"var(--black123)"}}>
                07 Jul - 13 Jul 2025</span>
                <img src={Cloud} alt="" className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between mt-2 pb-1 border-b border-[var(--borderMore)]">
                <span className="poppins-light text-[10px]" style={{color:"var(--black123)"}}>
                07 Jul - 13 Jul 2025</span>
                <img src={Cloud} alt="" className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between mt-2 pb-1 border-b border-[var(--borderMore)]">
                <span className="poppins-light text-[10px]" style={{color:"var(--black123)"}}>
                07 Jul - 13 Jul 2025</span>
                <img src={Cloud} alt="" className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between mt-2 pb-1">
                <span className="poppins-light text-[10px]" style={{color:"var(--black123)"}}>
                07 Jul - 13 Jul 2025</span>
                <img src={Cloud} alt="" className="w-5 h-5" />
            </div>
            
        </section>
        </Col>
    </Row>
        <section className="contentABC !mt-0 !shadow-none !mb-8 !rounded-lg !mr-2 !p-0">
            <div>
                <TabUnderline name={"Income Overview"} />
            <div className="divider pl-6 pr-10 mt-[-30px]">
                <Divider />
            </div>
            </div>
            <div className="flex items-start mb-8 mt-7 ml-6 mr-5">
                <CustomDateRangePicker />
            </div>
            <div>
                <SimpleTable />
            </div>
        </section>
    </Layout>
  );
}
