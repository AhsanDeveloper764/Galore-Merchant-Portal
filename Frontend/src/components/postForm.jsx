import axios from "axios";
import React, { useState } from "react";

export default function PostForm() {
  const [formData, setFormData] = useState({
    key: "",
    productName: "",
    id: "",
    MonthlySales: "",
    Sorting: "",
    SubmissionTime: "",
    ReviewStatus: "",
    Status: "", 
  });

  const handleChange = (e) => {  //e ye event object hota hay jo input change honay par milta hay 
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
        const response = await axios.post("http://localhost:2000/users",formData);
        console.log("Server Response:", response.data);
    }catch(err){
        console.log("error occured",err);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="key"
          placeholder="Key"
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="productName"
          placeholder="Product Name"
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="id"
          placeholder="ID"
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="MonthlySales"
          placeholder="Monthly Sales"
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="Sorting"
          placeholder="Sorting"
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="SubmissionTime"
          placeholder="Submission Time"
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="ReviewStatus"
          placeholder="Review Status"
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="Status"
          placeholder="Status"
          onChange={handleChange}
          required
        />

        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}
