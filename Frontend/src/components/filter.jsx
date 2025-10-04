import React from "react";
import { Form, Input, Select, Row, Col, Typography, InputNumber, Button } from "antd";
const { Option } = Select;
const { Text } = Typography;

const ProductFilter = ({filter = [],form,clickA}) => {  //initializer filter = [] ka matlab  hay function kee parameter value kbhi empty return na ho ya tw hmari value milay  
  // const [form] = Form.useForm();

  const inputStyle = {
    border: "none",
    borderBottom: "none",
    borderRadius: 0,
    background: "transparent",
    fontSize: "12px",
  };
  
  const renderFilterKey = (key) => {
    switch(key) {
      case "productName":
        return (
          <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="poppins-medium !text-[11px] !text-[#9A9A9A]">Product Name</Text>
            <Form.Item name="productName" style={{ flex: 1, marginBottom: 0 }} >
              <Input placeholder="Please enter the product name." name="product" className="filter-input" style={inputStyle} />
            </Form.Item>
          </div>
        </Col>
      );
      case "OrderId":
        return (
          <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="poppins-medium !text-[11px] !text-[#9A9A9A]">Order ID</Text>
            <Form.Item name="OrderID" style={{ flex: 1, marginBottom: 0 }} >
              <Input placeholder="Please enter the Order ID." type="number" name="OrderID" className="filter-input" style={inputStyle} />
            </Form.Item>
          </div>
        </Col>
      );
      case "Id":
        return (
          <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="poppins-medium !text-[11px] !text-[#9A9A9A]">Order ID</Text>
            <Form.Item name="id" style={{ flex: 1, marginBottom: 0 }} >
              <Input placeholder="Please enter the Order ID." name="id" className="filter-input" style={inputStyle} />
            </Form.Item>
          </div>
        </Col>
      );      
      case "OrderStatus":
      return (
        <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="labelStyle poppins-medium !text-[11px] !text-[#9A9A9A]">Order Status</Text>
            <Form.Item name="orderStatus" style={{ flex: 1, marginBottom: 0 }} >
              <Select placeholder="All" name="OrderStatus" className="!text-[5px]" style={{ ...inputStyle, width: "100%" }} bordered={false}>
                <Option style={{ fontSize: inputStyle.fontSize }} value="All">All</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Waiting">Waiting</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Accepted">Accepted</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Processing">Processing</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Pending">Pending</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Completed">Completed</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Rider Picked">Rider Picked</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Delivered">Delivered</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Cancelled">Cancelled</Option>
              </Select>
            </Form.Item>
          </div>
        </Col>
      );
      case "OrderType":
      return (
        <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="labelStyle poppins-medium !text-[11px] !text-[#9A9A9A]">Order Type</Text>
            <Form.Item name="orderType" style={{ flex: 1, marginBottom: 0 }} >
              <Select placeholder="All" name="orderType" className="!text-[5px]" style={{ ...inputStyle, width: "100%" }} bordered={false}>
                <Option style={{ fontSize: inputStyle.fontSize }} value="All">All</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Delivery">Delivery</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Self-PickedUp">Self Pickup</Option>
              </Select>
            </Form.Item>
          </div>
        </Col>
      );
      case "RecieverName":
        return (
          <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="poppins-medium !text-[11px] !text-[#9A9A9A]">Reciever Name</Text>
            <Form.Item name="recieverName" style={{ flex: 1, marginBottom: 0 }} >
              <Input placeholder="Please enter the Reciever Name." name="recieverName" className="filter-input" style={inputStyle} />
            </Form.Item>
          </div>
        </Col>
      );      
      case "CouriersName":
        return (
          <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="poppins-medium !text-[11px] !text-[#9A9A9A]">Courier's Name</Text>
            <Form.Item name="CourierName" style={{ flex: 1, marginBottom: 0 }} >
              <Input placeholder="Please enter the Courier's Name." name="CourierName" className="filter-input" style={inputStyle} />
            </Form.Item>
          </div>
        </Col>
      );      
      case "CategoryName":
        return (
          <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="poppins-medium !text-[11px] !text-[#9A9A9A]">Category Name</Text>
            <Form.Item name="categoryName" style={{ flex: 1, marginBottom: 0 }} >
              <Input placeholder="Please enter the Category name." name="categoryName" className="filter-input" style={inputStyle} />
            </Form.Item>
          </div>
        </Col>
      );
      case "category":
      return(
        <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="labelStyle poppins-medium !text-[11px] !text-[#9A9A9A]">Product Category</Text>
            <Form.Item name="ProductCategory" style={{ flex: 1, marginBottom: 0 }} >
              <Select placeholder="All Category" className="!text-[5px]" style={{ ...inputStyle, width: "100%" }} bordered={false}>
                <Option style={{ fontSize: inputStyle.fontSize }} value="All">All Category</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Beverage">Beverage</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Food Panda">Food Panda</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Main Course">Main Course</Option>
              </Select>
            </Form.Item>
          </div>
        </Col>
      );
      case "reviewStatus":
        return (
          <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="labelStyle poppins-medium !text-[11px] !text-[#9A9A9A]">Review Status</Text>
            <Form.Item name="reviewStatus" style={{ flex: 1, marginBottom: 0 }}  >
              <Select placeholder="All Status" name="reviewstatus" style={{ ...inputStyle, width: "100%" }} bordered={false}>
                <Option style={{ fontSize: inputStyle.fontSize }} value="All">All Status</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Approved">Approved</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Pending">Pending</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Rejected">Rejected</Option>
              </Select>
            </Form.Item>
          </div>
        </Col>
      );
      case "CategoryStatus":
        return (
          <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="labelStyle poppins-medium !text-[11px] !text-[#9A9A9A]">Category Status</Text>
            <Form.Item name="CategoryStatus" style={{ flex: 1, marginBottom: 0 }}  >
              <Select placeholder="All Status" name="CategoryStatus" style={{ ...inputStyle, width: "100%" }} bordered={false}>
                <Option style={{ fontSize: inputStyle.fontSize }} value="All">All</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Active">Available</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Inactive">Unavaiable</Option>
              </Select>
            </Form.Item>
          </div>
        </Col>
      );
      case "PriceRange" :
        return (
            <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="labelStyle poppins-medium !text-[11px] !text-[#9A9A9A]">Price</Text>
            <Form.Item style={{ flex: 1, marginBottom: 0 }}>
              <Input.Group>

                <Form.Item name={["price", "min"]} noStyle>
                  <InputNumber type="number" placeholder="Lowest" name="lowestPrice" className="filter-input" 
                  style={{ ...inputStyle, width: "40%" }} />
                </Form.Item>

                <span style={{ margin: "0 10px", fontSize: "11px" }}>To</span>

                <Form.Item name={["price", "max"]} noStyle>
                  <InputNumber type="number" placeholder="Highest" name="HighestPrice" style={{ ...inputStyle, width: "40%" }} />
                </Form.Item>
              </Input.Group>
            </Form.Item>
          </div>
        </Col>
      );
      case "CreationTime":
        return (
          <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="labelStyle poppins-medium !text-[11px] !text-[#9A9A9A]">Creation Time</Text>
            <Form.Item name="creationTime" style={{ flex: 1, marginBottom: 0 }}  >
              <Select placeholder="All" name="creationTime" style={{ ...inputStyle, width: "100%" }} bordered={false}>
                <Option style={{ fontSize: inputStyle.fontSize }} value="All">All</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="3m">Last 3 months</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="6m">Last 6 months</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="12m">Last 12 months</Option>
              </Select>
            </Form.Item>
          </div>
        </Col>
      );
      case "RefundId":
        return (
          <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="poppins-medium !text-[11px] !text-[#9A9A9A]">Refund ID</Text>
            <Form.Item name="RefundID" style={{ flex: 1, marginBottom: 0 }} >
              <Input placeholder="Please enter the Refund ID." name="refundID" className="filter-input" style={inputStyle} />
            </Form.Item>
          </div>
        </Col>
      );
      case "RefundStatus":
      return(
        <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="labelStyle poppins-medium !text-[11px] !text-[#9A9A9A]">Refund Status</Text>
            <Form.Item name="RefundStatus" style={{ flex: 1, marginBottom: 0 }} >
              <Select placeholder="All" className="!text-[5px]" name="refundStatus" 
              style={{ ...inputStyle, width: "100%" }} bordered={false}>
                <Option style={{ fontSize: inputStyle.fontSize }} value="All">All </Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="pending">Pending</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Resolve">Resolve</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Reject">Reject</Option>
              </Select>
            </Form.Item>
          </div>
        </Col>
      );
      case "ReviewerName":
        return (
          <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="poppins-medium !text-[11px] !text-[#9A9A9A]">Reviewer's Name</Text>
            <Form.Item name="ReviewerName" style={{ flex: 1, marginBottom: 0 }} >
              <Input placeholder="Please enter the reviewer name." name="reviewerName" className="filter-input" style={inputStyle} />
            </Form.Item>
          </div>
        </Col>
      );
      case "TagID":
        return (
          <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="poppins-medium !text-[11px] !text-[#9A9A9A]">Tag ID</Text>
            <Form.Item name="TagID" style={{ flex: 1, marginBottom: 0 }} >
              <Input placeholder="Please enter the tag ID." name="tagID" className="filter-input" style={inputStyle} />
            </Form.Item>
          </div>
        </Col>
      );
      case "ApprovalStatus":
      return(
        <Col xs={12} sm={12} md={8}>
          <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
            <Text  className="labelStyle poppins-medium !text-[11px] !text-[#9A9A9A]">Approval Status</Text>
            <Form.Item name="ApprovalStatus" style={{ flex: 1, marginBottom: 0 }} >
              <Select placeholder="All" name="approvalStatus" className="!text-[5px]" style={{ ...inputStyle, width: "100%" }} 
              bordered={false}>
                <Option style={{ fontSize: inputStyle.fontSize }} value="All">All</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="pending">Approved</Option>
                <Option style={{ fontSize: inputStyle.fontSize }} value="Resolve">UnApproved</Option>
              </Select>
            </Form.Item>
          </div>
        </Col>
      );
    }
  }

  return (
    <Form  layout="vertical" onFinish={clickA} style={{ padding: 0 }} form={form}  >
      <Row gutter={[24,16]} className="tableFilters">
        {filter.map((filterKey)=>renderFilterKey(filterKey))}
      </Row>
    </Form>
  );
};

export default ProductFilter;





// case "SoldRange" :
//   return ( 
//     <Col xs={12} sm={12} md={8}>
//     <div className="flex items-center bg-[var(--Grey15)] px-2 py-1">
//       <Text className="labelStyle poppins-medium !text-[11px] !text-[#9A9A9A]">Product Sold</Text>
//       <Form.Item style={{ flex: 1, marginBottom: 0 }}>
//         <Input.Group>
//           <Form.Item name={["sold", "min"]} noStyle>
//             <InputNumber type="number" placeholder="Lowest" style={{ ...inputStyle, width: "30%", textAlign: "center" }} />
//           </Form.Item>
//           <span style={{ margin: "0 10px", fontSize: "11px" }}>To</span>
//           <Form.Item name={["sold", "max"]} noStyle>
//             <InputNumber type="number" placeholder="Highest" style={{ ...inputStyle, width: "30%", textAlign: "center" }} />
//           </Form.Item>
//         </Input.Group>
//       </Form.Item>
//     </div>
//   </Col>
//   );