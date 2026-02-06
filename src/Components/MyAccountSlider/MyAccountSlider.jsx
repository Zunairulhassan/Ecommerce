import { FaCloudUploadAlt, FaRegUser } from "react-icons/fa";
import { IoBagCheckOutline } from "react-icons/io5";
import { IoMdHeartEmpty, IoIosLogOut } from "react-icons/io";
import { NavLink, useNavigate } from "react-router-dom";
import Button from '@mui/material/Button';
import { createContext, useContext, useEffect, useState } from "react";
import { MyContext } from '../../App';
import { getData } from '../../utils/api';
import CircularProgress from '@mui/material/CircularProgress';
import { uploadData } from "../../utils/api";
const MyAccountSlider = () => {
  const { setIsLogin, userData, setUserData } = useContext(MyContext);
  const [previous, setPrevoius] = useState([]);
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();
  const context = useContext(MyContext);


  useEffect(() => {
    const avatar = context?.userData?.avatar;
    if(avatar!=="" && avatar!==undefined){
      if (Array.isArray(avatar)) {
        setPrevoius(avatar);
      } else {
        setPrevoius([avatar]);
      }

    }
  }, [context?.userData]);

  let img_arr = [];
  let uniqueArray = [];
  let selectedImages = [];

  const onChangeFile = async (e, apiEndPoint) => {
    const formData = new FormData();
    try {
      setPrevoius([]);
      const files = e.target.files;
      setUploading(true);

      for (var i = 0; i < files.length; i++) {
        if (files[i] && (files[i].type === "image/jpeg" || files[i].type === "image/png" || files[i].type === "image/jpg" || files[i].type === "image/webp")) {
          const file = files[i];
          selectedImages.push(file);
          formData.append("avatar", files[i]);
        } else {
          context.alertBox("error", "Please select a valid image file jpg, png, jpeg, webp");
          setUploading(false);
          return;
        }
      }

      const res = await uploadData(apiEndPoint, formData).then((res) => {
        setUploading(false);
        let avatar = [];
        avatar.push(res?.data?.avatar);
        setPrevoius(avatar)
      });

    } catch (error) {
      console.log(error);
      setUploading(false);
    }
  };

  const logout = () => {
    const cleanup = () => {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userName");
      setIsLogin(false);
      setUserData(null);
      navigate('/Login');
    }

    getData(`/api/user/logout?token=${localStorage.getItem('accessToken')}`, { withCredentials: true })
      .then((res) => {
        console.log(res);
        cleanup();
      })
      .catch((err) => {
        console.error("Logout error", err);
        cleanup();
      });
  }
  return (
    <>
      <div className="bg-white shadow-md rounded-md sticky top-[10px]">
        <div className="relative w-full p-5 flex items-center justify-center flex-col">
          <div className="relative w-[110px] h-[110px] rounded-full overflow-hidden mb-4 group flex items-center justify-center bg-gray-200">
            {
              uploading === true ? <CircularProgress color="inherit" /> :
                <>
                  {
                    previous?.length !== 0 ? previous?.map((img, index) => {
                      return (
                        <img
                          src={img}
                          key={index}
                          alt="profile"
                          className="w-full h-full object-cover"
                        />
                      )
                    }):
                    <img
                      src="https://www.pngall.com/wp-content/uploads/5/User-Profile-PNG-Image.png"
                      alt="profile"
                      className="w-full h-full object-cover"
                    />
                  }
                </>

            }
            <div className="overlay absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.6)] flex items-center justify-center cursor-pointer transition-all opacity-0 group-hover:opacity-100">
              <FaCloudUploadAlt className="text-white text-[25px]" />
              <input
                type="file"
                className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                accept="image/*"
                onChange={(e) => {
                  onChangeFile(e, 'api/user/user-avatar')
                }}
                name="avatar"
              />
            </div>
          </div>
          <h3 className="mt-3 text-[16px] font-medium text-center">{userData?.name || localStorage.getItem("userName")}</h3>
          <h6 className="text-[13px] font-[500] text-[rgba(35, 82, 236, 0.8)]">{userData?.email || localStorage.getItem("userEmail")}</h6>
        </div>

        <ul className="list-none pb-5 bg-[#f1f1f1] myAccountTabs">
          <li className="w-full">
            <NavLink to="/MyAccount" className={({ isActive }) => isActive ? "active" : ""}>
              <Button className="w-full !capitalize !text-left !px-5 !py-2 !justify-start !text-[rgba(0,0,0,0.8)] !rounded-none flex items-center gap-2">
                <FaRegUser className="text-[18px]" /> My Profile
              </Button>
            </NavLink>
          </li>

          <li className="w-full">
            <NavLink to="/orders" className={({ isActive }) => isActive ? "active" : ""}>
              <Button className="w-full !capitalize !text-left !px-5 !py-2 !justify-start !text-[rgba(0,0,0,0.8)] !rounded-none flex items-center gap-2">
                <IoBagCheckOutline className="text-[18px]" /> My Orders
              </Button>
            </NavLink>
          </li>

          <li className="w-full">
            <NavLink to="/myList" className={({ isActive }) => isActive ? "active" : ""}>
              <Button className="w-full !capitalize !text-left !px-5 !py-2 !justify-start !text-[rgba(0,0,0,0.8)] !rounded-none flex items-center gap-2">
                <IoMdHeartEmpty className="text-[18px]" /> Wishlist
              </Button>
            </NavLink>
          </li>

          <li className="w-full">
            <Button className="w-full !capitalize !text-left !px-5 !py-2 !justify-start !text-[rgba(0,0,0,0.8)] !rounded-none flex items-center gap-2" onClick={logout}>
              <IoIosLogOut className="text-[18px]" /> Logout
            </Button>
          </li>
        </ul>
      </div>
    </>
  )
}
export default MyAccountSlider;