import React, { createContext, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home/Home';
import Header from './Components/Header/Header';
import Footer from './Components/Footer/footer';
import ProductListing from './Pages/ProductsListing/ProductListing';
import ProductDetail from './Pages/ProductDetails/ProductDetail';
import ProductDetailComponent from './Components/ProductDetailComponent/ProductDetailComponent';
import './App.css';
import { IoMdClose } from "react-icons/io";
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Login from './Components/Login/Login';
import Drawer from '@mui/material/Drawer';
import CartPage from './Pages/Cart/CartPage';
import Register from './Components/Register/Register';
import Verify from './Pages/Verify/Verify';
import toast, { Toaster } from 'react-hot-toast';
import ForgotPassword from './Components/ForgotPassword/forGotPassword';
import ChangePassword from './Components/ForgotPassword/ChangePassword/changePassword';
import CheckOut from './Pages/CheckOut/checkOut';
import MyAccount from './Pages/myAccount/myAccount';
import MyList from './Pages/myList/myList';
import CatPanel from './Components/CatPanel/CatPanel'; // adjust the path if needed
import Orders from './Pages/Orders/Orders';
import { getData } from './utils/api';
export const MyContext = createContext();


const alertBox = ({ type, msg }) => {
  if (type === "success") toast.success(msg);
  else if (type === "error") toast.error(msg);
  else toast(msg);
}

function App() {
  const [openProductDetailModel, setOpenProductDetailModel] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [openCardPanel, setOpenCardPanel] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [userData, setUserData] = useState(null);


  const toggleCartPanel = (newOpen) => () => {
    setOpenCardPanel(newOpen);
  };

  const handleOpenProductDetailModel = (id) => {
    setSelectedProductId(id);
    setOpenProductDetailModel(true);
  };

  const handleCloseProductDetailModel = () => {
    setOpenProductDetailModel(false);
    setSelectedProductId(null);
  };


  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    console.log("Access Token in useEffect:", token);
    if (token !== undefined && token !== null && token !== "" && token !== "undefined" && token !== "null") {
      getData(`/api/user/user-details`).then((res) => {        
        setUserData(res.data);
        console.log("User Details Fetched:", res?.response?.data?.error);
        if(res?.response?.data?.error===true){
          if(res?.response?.data?.message==="you have not login"){
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
          }
        }
        setIsLogin(true);
      }).catch((error) => {
        console.error("Error fetching user details:", error);
        localStorage.removeItem("accessToken");
        setIsLogin(false);
        setUserData(null);
      });
      // Optimistically set login to true, or wait for success? 
      // Current behavior was optimistic. Let's keep it but handle the error to revert.
      setIsLogin(true);
    } else {
      setIsLogin(false);
    }
  }, []); // Run only once on mount

  //   useEffect(() => {
  //   const token = localStorage.getItem("accessToken");
  //   setIsLogin(!!token); // agar token hai -> true, nahi -> false
  // }, []);
  const openAlertBox = async (status, msg) => {
    if (status === "success") {
      toast.success(msg);
      try {
        const userData = await getData('/api/user/user-details');
        console.log("User Details Fetched:", userData);
        setUserData(userData);
      } catch (err) {
        console.error("Error fetching user details:", err);
      }
    }
    else if (status === "error") {
      toast.error(msg);
    } else {
      toast(status);
    }
  }
  const contextValues = {
    handleOpenProductDetailModel,
    toggleCartPanel,
    setOpenCardPanel,
    openCardPanel,
    openAlertBox,
    isLogin,
    setIsLogin,
    alertBox,
    userData,
    setUserData
  };

  const DrawerList = (
    <div style={{ width: 300, padding: '1rem' }}>
      <h2 className="text-xl font-semibold mb-4">Your Cart</h2>
      <p>No items in cart yet.</p>
    </div>
  );

  return (
    <BrowserRouter>
      <MyContext.Provider value={contextValues}>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ProductListing" element={<ProductListing />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/change-password" element={<ChangePassword />} />
          <Route path="/CheckOut" element={<CheckOut />} />
          <Route path="/myAccount" element={<MyAccount />} />
          <Route path="/myList" element={<MyList />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/catpanel" element={<CatPanel />} />
        </Routes>

        <Footer />
        <Toaster position="top-center" reverseOrder={false} />
        <Dialog
          open={openProductDetailModel}
          onClose={handleCloseProductDetailModel}
          fullWidth
          maxWidth="lg"
          className="productDetailsModel"
        >
          <DialogContent>
            <button
              onClick={handleCloseProductDetailModel}
              className="float-right mb-2 w-[30px] h-[30px] min-w-[30px] rounded-full flex items-center justify-center hover:bg-black/10 transition"
            >
              <IoMdClose className="text-black text-lg" />
            </button>
            {selectedProductId && (
              <ProductDetailComponent productId={selectedProductId} />
            )}
          </DialogContent>
        </Dialog>
        <Drawer
          anchor="right"
          open={openCardPanel}
          onClose={toggleCartPanel(false)}

        >
          <div style={{ width: 480 }}>
            <CatPanel />
          </div>
        </Drawer>

      </MyContext.Provider>
    </BrowserRouter>
  );
}

export default App;
