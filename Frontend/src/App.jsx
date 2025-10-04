import React, { useEffect } from 'react'
import SignIn from './pages/signIn'
import Dashboard from './pages/Dashboard'
import Privacy from './pages/privacy'
import { Route , Routes , BrowserRouter } from 'react-router-dom'
import EditMerchant from './pages/editMerchant'
import ProductList from './pages/productList'
import ProductCategory from './pages/productCategory'
import CreateProduct from './pages/createProduct'
import Tracking from './components/trackingOrder'
import OrderManagment from './pages/orderManagment'
import RefundManagment from './pages/refundManagment'
import DisputeHandling from './pages/DisputeHandling'
import IncomeManagment from './pages/incomeManagment'
import IncomeStatements from './pages/incomeStatement'
import BalanceManagement from './pages/balanceManagment'
import BalanceDetail from './pages/balanceDetail'
import PaginationABC from './components/pagination'
import { ToastContainer } from 'react-toastify';
import PostForm from './components/postForm'
import 'react-toastify/dist/ReactToastify.css';
import Review from './pages/review'
import './App.css';
import CreateCategory from './components/categoryForm'


function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/PostForm' element={<PostForm />} />
      <Route path='/'                   element={<SignIn />} />
      <Route path='/dashboard'          element={<Dashboard />} />
      <Route path='/privacy-policy'     element={<Privacy />} />
      <Route path='/edit-merchant'      element={<EditMerchant />} />
      <Route path='/product-list'       element={<ProductList />} />
      <Route path='/product-category'   element={<ProductCategory />} />
      <Route path='/create-category'   element={<CreateCategory />} />
      <Route path='/create-product'     element={<CreateProduct />} />
      <Route path='/tracking'           element={<Tracking />} />
      <Route path='/order-managment'    element={<OrderManagment />} />
      <Route path='/refund-managment'   element={<RefundManagment />} />
      <Route path='/dispute-handling'   element={<DisputeHandling />} />
      <Route path='/review'             element={<Review />} />
      <Route path='/income-managment'   element={<IncomeManagment />} />
      <Route path='/income-statements'  element={<IncomeStatements />} />
      <Route path='/balance-managment'  element={<BalanceManagement />} />
      <Route path='/balance-detail'     element={<BalanceDetail />} />
      <Route path='/pagination'         element={<PaginationABC />} />
    </Routes>
    </BrowserRouter>
      <ToastContainer />
    </>
  )
}
export default App
