import React, { useEffect, useState } from 'react'
import Layout from '../components/Layout';
import HeartChat from "../assets/chat-heart.png";
import Twobtn from '../components/TwoBtn';
import EmotionAbc from '../assets/Emotion.png';
import LikeAbc from "../assets/like.png";
import yummy from "../assets/yummy.png";
import Good from "../assets/GoodPackaging.png";
import FoodAbc from "../assets/food.png";
// import ABC from "../assets/abcFood.png";
// import ratingStars from "../assets/ratingStars.png";
import ProductFilter from '../components/filter';
import { Col, ConfigProvider, Pagination, Row ,Form} from 'antd';
import ModalCenter from '../components/modalCenter';
import axios from 'axios';
import Rating from '../components/rating';


const Review = () => {

  const [currentPage,setCurrentPage] = useState(1);
  const [pageSize ,setPageSize] = useState(10);
  const [paginatedData , setPaginatedData] = useState([])
  const [data,setdata] = useState([])
  const [stars,setStars] = useState(null)
  const [fun,setfun] = useState(null)

  const cmnt = [
    {
      img:EmotionAbc,
      name:"Affordable"
    },
    {
      img:LikeAbc,
      name:"Must Try"
    },
    {
      img:yummy,
      name:"Yummy"
    },
    {
      img:Good,
      name:"Good Packaging"
    }
  ]
  const getReview = async () => {
      try{
        const resp = await axios.get("http://localhost:2000/review")
        setdata(resp.data)
      }catch(err){
        console.error("Error Occured",err);
      }
  }
  useEffect(()=>{
    getReview()
  },[])
  const onFinish = async (values) => {
    try{
      const resp = await axios.post("http://localhost:2000/filterReview",values)
      setdata(resp.data)
      setCurrentPage(1);
    }catch(err){
      console.log("Error",err);
    }
  }

  useEffect(()=>{
    const start = (currentPage -1) * pageSize;
    const end = currentPage * pageSize; 
    setPaginatedData(data.slice(start,end))
  },[data,currentPage,pageSize])

  const itemRender = (_,type,originalElement) => {
    if (type === "prev") return (
    <div className="bg-[#F4F5F8] px-4 flex items-center hover:bg-[var(--orange)] hover:!text-white">
      <a className="!text-[12px] !text-[#000000] poppins-regular hover:!text-white">Previous Page</a>
    </div>
    )
    if (type === "next") return ( 
    <div className="bg-[#F4F5F8] px-4 flex items-center hover:bg-[var(--orange)] hover:!text-white">
      <a className="!text-[12px] !text-[#000000] poppins-regular hover:!text-white">Next Page</a>
    </div>
    )
    return originalElement;
  }
  const [myForm] = Form.useForm();
    const handleReset = () => {
      myForm.resetFields();   
      getReview();              
    };
  return <>
    <Layout >
      <section className="contentABC !bg-[var(--background2)] !p-0">
        <div className='border-b-2 border-[#EBEBEB]'>
          <div className='flex items-center gap-1 ml-8 py-[16px]'>
            <img src={HeartChat} alt='heart' />
            <h1 className='poppins-semibold !text-[#171717] !text-[17px] '>Review Managment</h1>
          </div>
        </div>
        
        <div className='pl-8 pr-8 pt-4 pb-3'>
        <ProductFilter filter={["OrderId" , "ReviewerName" , "TagID"  , "CreationTime" ]}
        form = {myForm} clickA={onFinish} />
        <Twobtn onSearch={() => myForm.submit()} onReset={handleReset} />

        <div className="mt-8 mb-6 px-2">
            <div className="flex flex-col gap-3 text-[10px]">
              
            {/* Rating Stars */}
            <div className="flex gap-3 items-center">
            <span className="text-[12px] poppins-medium text-[#000000]">Rating Stars</span>
            {[5,4,3,2,1].map((num) => (
              <button key={num}
                className="text-[12px] poppins-light text-[#171717] cursor-pointer px-2 py-1 
                border border-[#F9F9F9] bg-[#F9F9F9]" onClick={() => onFinish({ stars: num })} >{num} Stars</button>
            ))}
            </div>
              
              {/* Review Type */}
              <div className='flex gap-3 items-center'>
                <span className="text-[12px] poppins-medium text-[#000000]">Review Type</span>
                  <button className="text-[12px] poppins-light text-[#171717] cursor-pointer px-2 py-1 
                  border border-[#F9F9F9] bg-[#F9F9F9]" >With Text</button>
                  <button className="text-[12px] poppins-light text-[#171717] cursor-pointer px-2 py-1 
                  border border-[#F9F9F9] bg-[#F9F9F9]">With Photo</button>
                  <button className="text-[12px] poppins-light text-[#171717] cursor-pointer px-2 py-1 
                  border border-[#F9F9F9] bg-[#F9F9F9]">With Reply</button>
              </div>

              {/* Foodie Reacted */}
              <div className='flex gap-3 items-center'>
                <span className="text-[12px] poppins-medium text-[#000000]">Foodie Reacted</span>
                  {
                    cmnt.map((item,i)=>{
                      return (
                        <div key={i}>
                          <div className="flex items-center justify-center gap-1 text-[12px] poppins-light text-[#171717] cursor-pointer px-2 py-1 
                          border border-[#F9F9F9] bg-[#F9F9F9]">
                          <img src={item.img} alt="Affordable" className="w-3 h-3" />
                          <button className='cursor-pointer' onClick={() => onFinish({fun:item.name})}>{item.name}</button >
                        </div>
                        </div>
                      )
                    })
                  }
              </div>

            </div>
        </div>

        
        <Row gutter={[16,16]} >
            {paginatedData.map((item,i) => (
              <Col key={i} xs={24} sm={24} md={24} lg={12} xl={12}>
                <div className="border  border-[#EBEBEB] shadow-[0px_4px_4px_0px_#00000040] relative">
                  {/* Header */}
                  <div className="flex items-center justify-between bg-[#F9F9F9] p-3">
                    <div className="flex items-center gap-3 text-[#565454] text-[10px]">
                      <span className='poppins-regular text-[12px] text-[#7F7C7C]' >Order ID : {item.orderId}</span>
                      <span className='poppins-regular text-[12px] text-[#7F7C7C]' >Courier : {item.courier}</span>
                    </div>
                    <div className="flex items-center gap-1 cursor-pointer">
                      <ModalCenter item={item} itemA={item.products} getReviews={getReview} />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="mt-6 ml-8 mb-6 text-[10px]">
                    <div className="flex flex-col gap-1 items-start mb-6">
                      <span className='poppins-regular text-[14px] text-[#7F7C7C]' >{item?.customer?.name}</span>
                      <span className='poppins-regular text-[12px] text-[#7F7C7C]' >{item.reviewDateTime}</span>
                      <Rating item={item} />
                    </div>

                    {/* Card img 1 */}
                    <div className="flex items-center gap-2 mb-4">
                      <img src={FoodAbc} alt="" className="w-14 h-13 rounded-lg" />
                      <div className="flex flex-col gap-1">
                        <span className='poppins-regular text-[12px] text-[#7F7C7C]' >{item.orderDetails.food.name}</span>
                        <div className="flex items-center gap-2">
                          {item.orderDetails.food.tags?.map((tag,index)=>{
                          return (
                          <div key={index}>
                          <div className="flex items-center gap-1 px-3 justify-center py-1 border border-[#FCF0EB] bg-[#FCF0EB] text-[#565C67] rounded-xl ">
                          {
                          tag.icon.includes(".jpg") || tag.icon.includes(".png") ? 
                          <img src={tag.icon} alt={tag.label} className="w-3 h-3" />
                           : 
                          <span className="text-sm">{tag.icon}</span>}
                          <span className='poppins-regular text-[10px] text-[#7F7C7C]'>{tag?.label}</span>
                          </div>
                          </div>
                          )
                          })}
                        </div>

                        <div className="absolute top-18 right-[-8px] border border-[#4368DE] bg-[#4368DE] text-center p-1 w-[120px]">
                          <span className='text-[8px] poppins-regular text-white'>Waiting For Reply</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                </Col>
              ))}
            </Row>
        </div>

        <div className="pb-7 pt-5 flex items-center justify-center gap-2">
                     <ConfigProvider
                      locale={{
                        Pagination: {
                          items_per_page: "items per page",
                        },
                      }}
                    >
                    <Pagination
                      current={currentPage}
                      pageSize={pageSize}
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

        {/* </div> */}
      </section>

    </Layout>
  </>
}

export default Review;  






// import React, { useState } from "react";

// const StarFilter = () => {
//   const [selectedStars, setSelectedStars] = useState(null);

//   const handleFilter = () => {
//     console.log("Selected Stars:", selectedStars); 
//   };

//   return (
//     <div className="flex gap-2">
//       <button 
//         onClick={() => setSelectedStars(5)} 
//         className={`${selectedStars === 5 ? "bg-yellow-300" : "bg-gray-200"} px-3 py-1 rounded`}
//       >
//         5 Stars
//       </button>

//       <button 
//         onClick={() => setSelectedStars(4)} 
//         className={`${selectedStars === 4 ? "bg-yellow-300" : "bg-gray-200"} px-3 py-1 rounded`}
//       >
//         4 Stars
//       </button>

//       <button 
//         onClick={() => setSelectedStars(3)} 
//         className={`${selectedStars === 3 ? "bg-yellow-300" : "bg-gray-200"} px-3 py-1 rounded`}
//       >
//         3 Stars
//       </button>

//       <button 
//         onClick={() => setSelectedStars(2)} 
//         className={`${selectedStars === 2 ? "bg-yellow-300" : "bg-gray-200"} px-3 py-1 rounded`}
//       >
//         2 Stars
//       </button>

//       <button 
//         onClick={() => setSelectedStars(1)} 
//         className={`${selectedStars === 1 ? "bg-yellow-300" : "bg-gray-200"} px-3 py-1 rounded`}
//       >
//         1 Star
//       </button>

//       <button 
//         onClick={handleFilter} 
//         className="ml-3 bg-blue-500 text-white px-3 py-1 rounded"
//       >
//         Apply Filter
//       </button>
//     </div>
//   );
// };

// export default StarFilter;
