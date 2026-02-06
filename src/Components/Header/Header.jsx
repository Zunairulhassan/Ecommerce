import { Link } from "react-router-dom";
import Navigation from "./Navigation/Navigation";
import Search from "../Search/Search";
import logo from '../../images/logo.png';
import Badge from '@mui/material/Badge';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import { MdOutlineShoppingCart } from "react-icons/md";
import { LuGitCompareArrows } from "react-icons/lu";
import { FaRegHeart } from "react-icons/fa";
import Tooltip from '@mui/material/Tooltip';
import { useContext, useState } from "react";
import { MyContext } from '../../App'; // adjust path if needed
import { FaRegUser } from "react-icons/fa6";
import Button from "@mui/material/Button";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { IoBagCheckOutline } from "react-icons/io5";
import { IoMdHeartEmpty } from "react-icons/io";
import { IoIosLogOut } from "react-icons/io";
import { MdOutlineManageAccounts } from "react-icons/md";
import { getData } from '../../utils/api';
import { useNavigate } from 'react-router-dom';



const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    right: -3,
    top: 13,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: '0 4px',
  },
}));
const Header = () => {

  const { toggleCartPanel, isLogin, setIsLogin, userData, setUserData } = useContext(MyContext);
  const [anchorEl, setAnchorEl] = useState(null);
   const history = useNavigate();
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const logout = () => {
    setAnchorEl(null);

    const cleanup = () => {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userName");
      setIsLogin(false);
      setUserData(null);
      history('/');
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
    <header>
      <div className="top-strip py-2 border-t-[1px] border-gray-500 border-b-[1px] bg-white">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="col1 w-[50%]">
              <p className="text-[14px] font-[400]">Get up to 50% off new season style, limited time only</p>
            </div>

            <div className="col2 flex items-center justify-end w-[50%] bg-gray">
              <ul className="flex items-center gap-2">
                <li className="list-none">
                  <Link to="/help-center" className="text-[13px] link font-[500] transition">Help Center</Link>
                </li>
                <li className="list-none">
                  <Link to="/Order-Tracking" className="text-[13px] link font-[500] transition">Order-Tracking</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="header py-2 border-b-[1px] border-gray-500 bg-white">
        <div className="container flex items-center justify-between">
          <div className="col1 w-[25%]">
            <Link to={'/'}><img src={logo} className="max-w-[60%] h-[65px]" /></Link>
          </div>
          <div className="col2 w-[40%]">
            <Search />
          </div>
          <div className="col3 w-[35%] flex items-center pl-7">
            <ul className="flex items-center justify-end gap-3 w-full">
              {
                isLogin === false ? (
                  <li className="list-none">
                    <Link to="/Login" className="link transition text-[15px] font-[500]">Login</Link> / &nbsp;
                    <Link to="/Register" className="link transition text-[15px] font-[500]">Registration</Link>
                  </li>
                ) : (
                  <>
                    <div
                      className="myAccountWrap flex items-center gap-3 cursor-pointer"
                    >
                      <Button onClick={handleClick} className="!w-[45px] !h-[45px] !min-w-[45px] !rounded-full !bg-[#f1f1f1]">
                        <FaRegUser className="text-[16px] text-[rgba(0,0,0,0.6)]" />
                      </Button>
                      <div className="info flex flex-col leading-5">
                        <h4 className="text-[14px] mb-0">
                          {userData?.name || localStorage.getItem("userName")}
                        </h4>
                        <span className="text-[13px]">{userData?.email || localStorage.getItem("userEmail")}</span>
                      </div>
                    </div>
                    <Menu
                      anchorEl={anchorEl}
                      id="account-menu"
                      open={open}
                      onClose={handleClose}
                      onClick={handleClose}
                      slotProps={{
                        paper: {
                          elevation: 0,
                          sx: {
                            overflow: 'visible',
                            filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                            mt: 1.5,
                            '& .MuiAvatar-root': {
                              width: 32,
                              height: 32,
                              ml: -0.5,
                              mr: 1,
                            },
                            '&::before': {
                              content: '""',
                              display: 'block',
                              position: 'absolute',
                              top: 0,
                              right: 14,
                              width: 10,
                              height: 10,
                              bgcolor: 'background.paper',
                              transform: 'translateY(-50%) rotate(45deg)',
                              zIndex: 0,
                            },
                          },
                        },
                      }}
                      transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    >
                      <Link to='/myAccount' className="w-full block"><MenuItem onClick={handleClose}><Button className="!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !bg-[#f1f1f1] !mr-2"><MdOutlineManageAccounts className="text-[18px] text-[rgba(0,0,0,0.6)]" /></Button> My Account</MenuItem></Link>
                      <Link to='/orders' className="w-full block"><MenuItem onClick={handleClose}><Button className="!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !bg-[#f1f1f1] !mr-2"><IoBagCheckOutline className="text-[18px] text-[rgba(0,0,0,0.6)]" /></Button> Orders</MenuItem></Link>
                      <Link to='/myList' className="w-full block"><MenuItem onClick={handleClose}><Button className="!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !bg-[#f1f1f1] !mr-2"><IoMdHeartEmpty className="text-[18px] text-[rgba(0,0,0,0.6)]" /></Button> My List</MenuItem></Link>
                      <Link to='/' className="w-full block"><MenuItem onClick={logout}><Button className="!w-[40px] !h-[40px] !min-w-[40px] !rounded-full !bg-[#f1f1f1] !mr-2"><IoIosLogOut className="text-[18px] text-[rgba(0,0,0,0.6)]" /></Button> Logout</MenuItem></Link>
                    </Menu>
                  </>
                )
              }

              <li>
                <Tooltip title="Compare" placement="top">
                  <IconButton aria-label="cart">
                    <StyledBadge badgeContent={4} color="secondary">
                      <LuGitCompareArrows />
                    </StyledBadge>
                  </IconButton>
                </Tooltip>
              </li>

              <li>
                <Tooltip title="Wish List" placement="top">
                  <IconButton aria-label="wishlist">
                    <StyledBadge badgeContent={4} color="secondary">
                      <FaRegHeart />
                    </StyledBadge>
                  </IconButton>
                </Tooltip>
              </li>

              <li>
                <Tooltip title="Cart" placement="top">
                  <IconButton
                    aria-label="cart"
                    onClick={() => toggleCartPanel(true)()} // <-- () is VERY important
                  >
                    <StyledBadge badgeContent={4} color="secondary">
                      <MdOutlineShoppingCart />
                    </StyledBadge>
                  </IconButton>
                </Tooltip>

              </li>
            </ul>
          </div>
        </div>
      </div>

      <Navigation />
    </header>
  )
}
export default Header