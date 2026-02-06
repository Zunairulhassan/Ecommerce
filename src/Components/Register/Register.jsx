import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { FaEyeSlash } from "react-icons/fa6";
import { IoEye } from "react-icons/io5";
import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";
import { MyContext } from '../../App';
import { postData } from '../../utils/api';
import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate } from 'react-router-dom';
const Register = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [formFields, setFormFields] = useState({
    name: "",
    phoneNo: "",
    email: "",
    password: ""
  });

  
  const context = useContext(MyContext);
  const history = useNavigate();

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields((prev) => ({ ...prev, [name]: value }));
  };
  const valideValue = Object.values(formFields).every((el) => el && el.toString().trim() !== "");
  const handleSubmit = (e) => {
    e.preventDefault();

    setIsLoading(true);

    if (formFields.name === '') {
      context.alertBox({
        type: "error",
        msg: "please add the full name"
      });
      return false;
    }
    if (formFields.phoneNo === '') {
      context.alertBox({
        type: "error",
        msg: "please enter the full phoneNo"
      });
      return false;
    }
    if (formFields.email === '') {
      context.alertBox({
        type: "error",
        msg: "please enter the full email"
      });
      return false;
    }
    if (formFields.password === '') {
      context.alertBox({
        type: "error",
        msg: "please enter the full password"
      });
      return false;
    }


    postData("/api/user/register", formFields).then((res) => {
      setIsLoading(false);
      console.log(res);
      if (res?.success) {
        context.alertBox({
          type: "success",
          msg: res.message || "Registration successful! Please verify your email."
        });
        localStorage.setItem("userEmail", formFields.email);
        setFormFields({ name: "", phoneNo: "", email: "", password: "" });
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

  return (
    <>
      <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">

        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-[linear-gradient(135deg,#ff5252_50%,#ffffff_50%)]"></div>
        </div>

        <div className="absolute top-[-100px] left-[-100px] w-[250px] h-[250px] bg-white/20 rounded-full blur-3xl z-10"></div>
        <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-[#ff5252]/20 rounded-full blur-2xl z-10"></div>
        <div className="absolute top-[60%] left-[60%] w-[180px] h-[180px] bg-white/10 rotate-45 z-10 transform -translate-x-1/2 -translate-y-1/2"></div>

        <div className="relative z-20 w-full max-w-md px-6 py-10 bg-white rounded-xl shadow-2xl">
          <h3 className="text-center text-[18px] text-black font-semibold mb-4">Registration with a new Account</h3>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <TextField type="text" id="name" label="Full Name *" variant="outlined" className="w-full" name='name' onChange={onChangeInput} value={formFields.name} disabled={isLoading=== true ? true : false} />
            <TextField type="number" id="Number" label="Phone No *" variant="outlined" className="w-full" name='phoneNo' onChange={onChangeInput} value={formFields.phoneNo} disabled={isLoading=== true ? true : false}/>
            <TextField type="email" id="Email" label="Email Id *" variant="outlined" className="w-full" name="email" onChange={onChangeInput} value={formFields.email} disabled={isLoading=== true ? true : false}/>

            <div className="relative">
              <TextField
                type={isShowPassword ? 'text' : 'password'}
                id="Password"
                label="Password *"
                name='password'
                variant="outlined"
                className="w-full"
                onChange={onChangeInput}
                disabled={isLoading=== true ? true : false}
                value={formFields.password}
              />
              <Button
                type="button"
                className="!absolute top-[11px] right-[5px] !w-[35px] !h-[35px] !min-w-[35px] !rounded-full !text-[rgba(0,0,0,0.5)]"
                onClick={() => setIsShowPassword(!isShowPassword)}
              >
                {isShowPassword ? <IoEye className="text-[20px]" /> : <FaEyeSlash className="text-[20px]" />}
              </Button>
            </div>

            <Button className="btn-org btn-lg w-full !bg-[#ff5252] hover:!bg-[#e64949] text-white flex gap-3 cursor-pointer" type='submit' disabled={!valideValue}>
              {
                isLoading ? <CircularProgress color="inherit" /> : 'Register'
              }
            </Button>

            <p className="text-center text-gray-500">
              Already Have an Account?{" "}
              <Link className="text-[14px] font-semibold text-primary hover:underline" to="/Login">
                Login
              </Link>
            </p>

            <p className="text-center text-gray-600 font-medium">Or Continue with Social Account</p>

            <Button className="flex items-center justify-center gap-2 w-full !bg-[#f1f1f1] btn-lg !text-black">
              <FcGoogle className="text-lg" /> Login with Google
            </Button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Register;
