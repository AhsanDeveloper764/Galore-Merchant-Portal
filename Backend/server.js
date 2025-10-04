const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();

app.use(cors()) //sab domain allow hotay asay 
app.use(express.json())
// app.use(cors({
//     origin: "http://localhost:3000"
// }));  // ye specific domain ka liya hota hay

// Product List API
let users = []

if(fs.existsSync("user.json")){
    users = JSON.parse(fs.readFileSync("user.json","utf8"));
}

function saveUsers() {
    fs.writeFileSync("user.json",JSON.stringify(users));
}

app.post("/users",(req,resp)=>{
    const user = req.body
    const addFields = {
        submission:new Date().toLocaleString(), 
        review:{
           status:users.length % 2 == 0 ? "Pending" : "Approved",
           statusA:users.length % 2 == 0 ? "Active" : "Inactive",
           color: users.length % 2 == 0 ? "green" : "red"
        },
    }	
    const final = {...user,...addFields}
    users.push(final)
    saveUsers()
    resp.json({
        message:"Users added Successfully",
        data:final
    })
})

app.delete("/users",(req,resp)=>{
    // const key = req.body.key; //req.body pora object return krega or agar agay kuch deingay tw wo specific cheez krega
    // const {key} = req.body
    const product = req.body.productName;
    // const index = users.findIndex(item => item.key === key);
    const pro = users.findIndex(item => item.productName === product)
    console.log("pro",pro);
    if(pro !== -1){
        const deleteItem = users.splice(pro,1)
        saveUsers()
        resp.json({
            message:`${pro} index deleted`,
            users:deleteItem,
        })
    }else{
        resp.json({ message: "User not found" })
    }
})

app.get("/users",(req,resp)=>{
    resp.json(users)
})

app.post("/filter", (req, resp) => {
  const { ProductCategory, productName, reviewStatus, price, creationTime } = req.body;
  let filtered = users.filter((item) => {
    let flag = true;
    if (productName !== undefined ) {
      flag = flag && item.productName === productName;
    }
    if (ProductCategory !== undefined && ProductCategory !== "All") { 
            flag = flag && item.category === ProductCategory;
    }
    if (reviewStatus !== undefined && reviewStatus !== "All" ) {
      flag = flag && item.review.status === reviewStatus;
    }
    if (price && price.min !== undefined && price.max !== undefined ) {
      flag = flag && (price.min <= item.price && item.price <= price.max);
    }
    if (creationTime && creationTime !== "All") {
      let months = 0;
      if (creationTime === "Last 3 months") months = 3;
      if (creationTime === "Last 6 months") months = 6;
      if (creationTime === "Last 12 months") months = 12;

      const now = new Date();
      const abc = new Date();
      abc.setMonth(now.getMonth() - months);

      const xyz = new Date(item.submission);
      flag = flag && xyz >= abc;
    }
    return flag;
  });
  resp.json(filtered);
});

// Product Category
let category = []

if(fs.existsSync("category.json")){
    category = JSON.parse(fs.readFileSync("category.json","utf8"))
}

const saveCategory = () => {
    fs.writeFileSync("category.json",JSON.stringify(category))
}

app.post("/category",(req,resp)=>{
    const categories = req.body;
    const addNew = {
        submission:new Date().toLocaleString(), 
        review:{
           status:category.length % 2 == 0 ? "Pending" : "Approved",
           statusA:category.length % 2 == 0 ? "Active" : "Inactive",
           color: category.length % 2 == 0 ? "green" : "red"
        },
    }
    const FinalData = {...categories,...addNew} 
    category.push(FinalData)
    saveCategory()
    resp.json({
        message:"Category added Successfully",
        data:FinalData
    })
})

app.delete("/category",(req,resp)=>{
    const Category = req.body.CategoryName;
    const cat = category.findIndex(item => item.CategoryName === Category);
    if(cat !== -1){
        const deleteCategory = category.splice(cat,1)
        saveCategory()
        resp.json({
            message:"category Deleted Successfully",
            data:deleteCategory
        })
    }else{
        resp.json({message:"Category Not found"})
    }
})

app.get("/category",(req,resp) => {
    resp.json(category)
})

app.post("/categoryFilter",(req,resp) => {
    const {categoryName,reviewStatus,creationTime,CategoryStatus} = req.body;   
    let filteredCategory = category.filter((item) => {
        let flag = true;
        if(categoryName !== undefined){
            flag = flag && item.CategoryName === categoryName
        }
        if(reviewStatus !== undefined && reviewStatus !== "All"){
            flag = flag &&  item.review.status === reviewStatus
        }
        if(CategoryStatus !== undefined && CategoryStatus !== "All"){
            flag = flag && item.review.statusA === CategoryStatus
        }
        if(creationTime !== undefined && creationTime !=="All"){
            const date = new Date()
            let months = 0;
            if(creationTime == "Last 3 months") months = 3
            if(creationTime !== "All" && creationTime == "Last 6 months") months = 6
            if(creationTime !== "All" && creationTime == "Last 12 months") months = 12
            if(creationTime !== "All"){
                const abc = new Date();
                abc.setMonth(date.getMonth()-months) // yha humnay 6 months select kra 
                // tw answer 2 ahaga 8-6=2
                const xyz = new Date(item.submission); //yha 8 wa month hay current month 
                return xyz >= abc 
                    //     8>=2
            }
        }
        return flag;
    })
    resp.json(filteredCategory)
})

// app.post("/categoryFilter",(req,resp) => {
//     const {categoryName,reviewStatus,creationTime,CategoryStatus} = req.body;   
//     let filteredCategory = category;
//     if(categoryName){
//         filteredCategory = category.filter((item) => item.CategoryName === categoryName)
//     }
//     else if(reviewStatus){
//         filteredCategory = category.filter((item) => item.review.status === reviewStatus)
//     }
//     else if(CategoryStatus){
//         filteredCategory = category.filter((item) => item.review.statusA === CategoryStatus)
//     }
//     else if(creationTime){
//         const date = new Date()
//         let months = 0;
//         if(creationTime == "Last 3 months") months = 3
//         if(creationTime !== "All" && creationTime == "Last 6 months") months = 6
//         if(creationTime !== "All" && creationTime == "Last 12 months") months = 12
//         const abc = new Date();
//         abc.setMonth(date.getMonth()-months) // yha humnay 6 months select kra 
//         // tw answer 2 ahaga 8-6=2
//         filteredCategory = users.filter((item)=>{
//             const xyz = new Date(item.submission); //yha 8 wa month hay current month 
//             return xyz >= abc 
//             //     8>=2
//         })
//     }
//     resp.json(filteredCategory)
// })


let ordersData = []
// Order Managment API

if(fs.existsSync("orders.json")){
    ordersData = JSON.parse(fs.readFileSync("orders.json","utf8"))
}

const saveOrder = () => {
    fs.writeFileSync("orders.json",JSON.stringify(ordersData))
}

app.post("/order",(req,resp)=>{
    const order = req.body;
    if(!order || !order.id){
        return resp.status(400).json({
            message:"Invalid order data. 'id' is required"
        })
    }
    ordersData.push(order)
    saveOrder()
    resp.json({
        message:"Order Submit Successfully",
        data:ordersData
    })
})

app.delete("/order",(req,resp)=>{
    const {id} = req.body
    const orderDelete = ordersData.findIndex((item)=> item?.id === id)
    console.log("orderDelete",orderDelete);
    
    if(orderDelete !== -1) {
        const deleteItem = ordersData.splice(orderDelete,1)
        saveOrder();
        resp.json({
            message:"Your Order Deleted Successfully",
            data:deleteItem
        })
    }else{
        resp.json({
            message:"Order Not Found"
        })
    }
})

app.post("/filterOrder",(req,resp)=>{
    const {orderStatus,id,orderType,recieverName,CourierName,creationTime} = req.body;
    let orderFiltered = ordersData.filter((item)=>{
        let flag = true;
        if(orderStatus !== undefined && orderStatus !== "All"){
            flag = flag && item.OrderStatus === orderStatus;
        }
        if(id !== undefined){   
            flag = flag && parseInt(item.id) === parseInt(id);
        }
        if(orderType !== undefined && orderType !== "All"){
            flag = flag && item.OrderType === orderType;
        }
        if(recieverName !== undefined){
            flag = flag && item.RecieverName === recieverName;
        }
        if(CourierName !== undefined){
            flag = flag && item.CourierBoy === CourierName;
        }
        if(creationTime !== undefined && creationTime !== "All"){
            const date = new Date()
            let months = 0;
            if(creationTime == "Last 3 months") months = 3
            if(creationTime !== "All" && creationTime == "Last 6 months") months = 6
            if(creationTime !== "All" && creationTime == "Last 12 months") months = 12
            const abc = new Date();
            abc.setMonth(date.getMonth()-months) // yha humnay 6 months select kra 
            // tw answer 2 ahaga 8-6=2
            filteredCategory = users.filter((item)=>{
                const xyz = new Date(item.submission); //yha 8 wa month hay current month 
                return xyz >= abc 
                //     8>=2
            })
        }
        return flag;
    })
    resp.json(orderFiltered)
})

app.get("/order",(req,resp)=>{
    resp.json(ordersData)
})

// Review Managmnet API
let reviewData = []

if(fs.existsSync("review.json")){
    reviewData = JSON.parse(fs.readFileSync("review.json","utf8"))
}

function reviewSave () {
    fs.writeFileSync("review.json",JSON.stringify(reviewData))
}

app.post("/review",(req,resp)=>{
    const Review = req.body;
    const {orderId ,message} = req.body;
    if(!Review){
        return resp.status(400).json({
            message:"Invalid Review Data 'id' is required"
        })
    }
    const order = reviewData.find(item=>item.orderId === orderId)
    if (order) {
        order.message = message;
        reviewSave();
        return resp.json({
            message: "Message updated successfully",
            data: reviewData
        });
    }
    const add = {
        ...req.body,
        message: message,
        reviewDateTime: new Date().toLocaleString()
    };
    const final = {...Review,...add}
    reviewData.push(final)
    reviewSave()
    resp.json({
        message:"Review Submitted Successfully",
        data:reviewData
    })
})

app.post("/filterReview",(req,resp)=>{
    const {OrderID,ReviewerName,TagID,stars,fun} = req.body;
    let reviewFilter = reviewData.filter((item)=>{
        let flag = true;
        if(OrderID !== undefined){
            flag = flag && item.orderId === OrderID;
        }
        if(ReviewerName !== undefined){
            flag = flag && item.customer.name === ReviewerName
        }
        if(TagID !== undefined){
            flag = flag && item.reviewDetail.contactNo === TagID
        }
        if(stars){
            flag = flag && item.customer.rating === stars
        }
        if(fun){
            flag = flag && (  
            item.orderDetails.food.tags ? item.orderDetails.food.tags.some((tag)=>tag.label === fun) : false );
        }
        return flag;
    })
    resp.json(reviewFilter)
})

app.delete("/review",(req,resp)=>{
    const key = req.body.orderId
    console.log("key",key);
    const deleteItem = reviewData.findIndex(item => item.orderId === key)
    if(deleteItem !== -1){
        const DeletedData = reviewData.splice(deleteItem,1)
        reviewSave()
        resp.json({
            message:"Your Review Data Successfully Deleted",
            data:DeletedData
        })
    }else{
        resp.json({message:"Review Not Found"})
    }
})

app.get("/review",(req,resp)=>{
    resp.json(reviewData)
})

app.listen(2000);   




// app.patch("/users/:productName",(req,resp) => {
//     const {productName} = req.params;
//     const {active} = req.body;
//     const userA = users.find(item => item.productName == productName)
//     if(userA){
//         userA.active = active;
//         saveUsers()
//         resp.json({
//             message:'update Successfully',
//             data:userA
//         })
//     } else {
//         resp.status(404).json({ message: "User not found" });
//     }
// })


// Only if → sab independent, multiple blocks run ho sakte.
// if / else if → jaise hi ek true mila, baaki skip.
// if / else → ya to if chalega ya else, dono kabhi nahi.