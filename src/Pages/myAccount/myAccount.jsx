import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import MyAccountSlider from '../../Components/MyAccountSlider/MyAccountSlider';
import { useContext, useEffect } from 'react';
import { MyContext } from '../../App';
import { useNavigate } from 'react-router-dom'; 
import {postData, editData} from '../../utils/api';
import { useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import ChangePassword from '../../Components/ForgotPassword/ChangePassword/changePassword';
import { FaEyeSlash } from "react-icons/fa6";
import { IoEye } from "react-icons/io5";
import { Collapse } from '@mui/material';
const MyAccount = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading2, setIsLoading2] = useState(false);
  const [userId, setUserId] = useState('');
  const [isChangePasswordFormShow, setIsChangePasswordFormShow] = useState(false);
  const [formFiled, setFormField] = useState({
    name: "",
    email: "",
    phoneNo: ""
  });



   const [ChangePassword, setChangePassword] = useState({
    email:'',
    oldPassword: '',
    newPassword: '',
    confirmPassword:''
  });

  const context = useContext(MyContext);
  const history = useNavigate();

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormField((prev) => ({ ...prev, [name]: value }));
    setChangePassword((prev) => ({ ...prev, [name]: value }));
  };

  const valideValue = Object.values(formFiled).every(
    (el) => el !== null && el !== undefined && String(el).trim() !== ''
  );

  const valideValue2 = Object.values(ChangePassword).every(
    (el) => el !== null && el !== undefined && String(el).trim() !== ''
  );

  const handleSubmit = (e) => {
      e.preventDefault();
  
      setIsLoading(true);
  
      if (formFiled.name === '') {
        context.alertBox({
          type: "error",
          msg: "please add the full name"
        });
        return false;
      }
      if (formFiled.phoneNo === '') {
        context.alertBox({
          type: "error",
          msg: "please enter the full phoneNo"
        });
        return false;
      }
      if (formFiled.email === '') {
        context.alertBox({
          type: "error",
          msg: "please enter the full email"
        });
        return false;
      }
  
  
      editData(`/api/user/${userId}`,formFiled).then((res) => {
        setIsLoading(false);
        console.log(res);
        if (res?.success) {
          context.alertBox({
            type: "success",
            msg: res.message || "Registration successful! Please verify your email."
          });
          localStorage.setItem("userEmail", formFiled.email);
          setFormField({ name: "", phoneNo: "", email: "" });
          history("/verify")
        } else {
          context.alertBox({
            type: "error",
            msg: res?.message || "Registration failed. Please try again."
          });
        }
      }).catch((err) => {
        console.error("Registration error:", err);
        context.alertBox({
          type: "error",
          msg: "Network error. Please try again."
        });
      });
    };


    const handleSubmitChangePassword = (e) => {
      e.preventDefault();
  
      setIsLoading2(true);
  
      if (ChangePassword.oldPassword === '') {
        context.alertBox({
          type: "error",
          msg: "please add the old Password"
        });
        return false;
      }
      if (ChangePassword.newPassword === '') {
        context.alertBox({
          type: "error",
          msg: "please enter the New Password"
        });
        return false;
      }
      if (ChangePassword.confirmPassword === '') {
        context.alertBox({
          type: "error",
          msg: "please enter the Confurm Password"
        });
        return false;
      }
      if (ChangePassword.confirmPassword !== ChangePassword.newPassword) {
        context.alertBox({
          type: "error",
          msg: "New Password not equal to Confurm Password"
        });
        return false;
      }
  
  
    postData(`/api/user/reset-password`,ChangePassword).then((res) => {
        setIsLoading2(false);
        console.log(res);
        if (res?.success) {
          context.alertBox({
            type: "success",
            msg: res.message || "Registration successful! Please verify your email."
          });
          localStorage.setItem("userEmail", ChangePassword.email);
          setChangePassword({ oldPassword: "", newPassword: "", confirmPassword: "" });
        } else {
          context.alertBox({
            type: "error",
            msg: res?.message || "Registration failed. Please try again."
          });
        }
      }).catch((err) => {
        console.error("Registration error:", err);
        context.alertBox({
          type: "error",
          msg: "Network error. Please try again."
        });
      });
    };

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      history("/");
    }
  }, []);


  useEffect(() => {
  if (!context?.userData?._id) return;

  setUserId(context.userData._id);

  setFormField({
    name: context.userData.name || "",
    email: context.userData.email || "",
    phoneNo: context.userData.phoneNo || ""
  });

  setChangePassword((prev) => ({
    ...prev,
    email: context.userData.email || ""
  }));
  }, [context?.userData?._id]);

  return (
    <section className="py-10 w-full">
      <div className="container flex gap-5">
        <div className="w-[25%]">
          <MyAccountSlider/>
        </div>

        <div className="col2 w-[50%]">
          <div className="card bg-white p-5 shadow-md rounded-md mb-5">
            <div className="flex items-center pb-3">
               <h2 className="pb-0">
                 My Profile
               </h2>
               <Button className="!ml-auto"onClick={() => setIsChangePasswordFormShow(prev => !prev)}>
                  Change Password
                </Button>

            </div>
           
            <hr/>

            <form action="" className="mt-8" onSubmit={handleSubmit}>
              <div className="items-center gap-5 flex ">
                <div className="w-[100%] flex gap-5">
                  <TextField
                    label="Full Name *"
                    variant="outlined"
                    size="small"
                    className="w-full"
                    name='name' onChange={onChangeInput} value={formFiled.name} disabled={isLoading=== true ? true : false}
                  />
                  <TextField
                    type="email"
                    label="Email *"
                    variant="outlined"
                    size="small"
                    className="w-full"
                    name='email' onChange={onChangeInput} value={formFiled.email} disabled={isLoading=== true ? true : false}
                  />
                </div>
              </div>
              <div className="flex mt-4 items-center gap-5">
                <div className="w-[48%]">
                  <TextField
                    label="Phone Number *"
                    variant="outlined"
                    size="small"
                    className="w-full"
                    name='phoneNo' onChange={onChangeInput} value={formFiled.phoneNo} disabled={isLoading=== true ? true : false}
                  />
                </div>
              </div>
              <br/>
              <div className="flex items-center gap-4">
                <Button className="btn-org btn-lg w-[200px] cursor-pointer"type='submit' disabled={!valideValue}>
                  {
                    isLoading ? <CircularProgress color="inherit" /> : 'Profile Update'
                  }
                </Button>
              </div>
            </form>
          </div>

            <Collapse in={isChangePasswordFormShow}>
              <div className="card bg-white p-5 shadow-md rounded-md mb-5">
                <div className="flex items-center pb-3">
                    <h2 className="pb-0">
                      Change Password
                    </h2>
                 </div>     
                
                  <hr/>
                
                 <form action="" className="mt-8" onSubmit={handleSubmitChangePassword}>
                   <div className="items-center gap-5 flex ">
                     <div className="w-[100%] flex gap-5">
                       <div className="mb-4 relative w-full">
                       <TextField
                         label="Old Password *"
                         variant="outlined"
                         size="small"
                         className="w-full"
                         name="oldPassword"
                         value={ChangePassword.oldPassword}
                         onChange={onChangeInput}
                         disabled={isLoading2=== true ? true : false}
                       />
                       <span
                         className="absolute right-4 top-[50%] transform -translate-y-1/2 cursor-pointer text-gray-600"
                         onClick={() => setShowPassword(!showPassword)}
                       >
                         {showPassword ? <FaEyeSlash /> : <IoEye />}
                       </span>
                       </div>
                       <div className="mb-4 relative w-full">
                       <TextField
                         type="text"
                         label="New Password *"
                         variant="outlined"
                         size="small"
                         className="w-full"
                         name="newPassword"
                         value={ChangePassword.newPassword}
                         onChange={onChangeInput}
                         disabled={isLoading2=== true ? true : false}
                       />
                       <span
                         className="absolute right-4 top-[50%] transform -translate-y-1/2 cursor-pointer text-gray-600"
                         onClick={() => setShowPassword(!showPassword)}
                       >
                         {showPassword ? <FaEyeSlash /> : <IoEye />}
                       </span>
                       </div>
                
                     </div>
                   </div>
                   <div className="flex mt-4 items-center gap-5">
                     <div className="w-[48%]">
                       <div className="mb-4 relative w-full">                  
                         <TextField
                         label="Confurm Password *"
                         variant="outlined"
                         size="small"
                         className="w-full"
                         name="confirmPassword"
                         value={ChangePassword.confirmPassword}
                         onChange={onChangeInput}
                         disabled={isLoading2=== true ? true : false}
                       />
                       <span
                         className="absolute right-4 top-[50%] transform -translate-y-1/2 cursor-pointer text-gray-600"
                         onClick={() => setShowPassword(!showPassword)}
                       >
                         {showPassword ? <FaEyeSlash /> : <IoEye />}
                       </span>
                       </div>
                     </div>
                   </div>
                   <br/>
                   <div className="flex items-center gap-4">
                     <Button className="btn-org btn-lg w-[200px] cursor-pointer"type='submit' disabled={!valideValue2}>
                       {
                         isLoading2 ? <CircularProgress color="inherit" /> : 'Change Password'
                       }
                     </Button>
                   </div>
                 </form>     
              </div>
            </Collapse>
        </div>

      </div>
    </section>
  );
};

export default MyAccount;
