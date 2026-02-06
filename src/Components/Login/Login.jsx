import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { FaEyeSlash } from "react-icons/fa6";
import { IoEye } from "react-icons/io5";
import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FcGoogle } from "react-icons/fc";
import Logo from '../../images/logo.png';
import { postData } from '../../utils/api';
import { MyContext } from '../../App';
import { getData } from '../../utils/api';
import CircularProgress from '@mui/material/CircularProgress';

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [formFiled, setFormField] = useState({
    email: '',
    password: '',
  });

  const context = useContext(MyContext);
  const history = useNavigate();

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormField((prev) => ({ ...prev, [name]: value }));
  };

  const valideValue = Object.values(formFiled).every((el) => el && el.trim() !== "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!formFiled.email || !formFiled.password) {
      context.alertBox({
        type: "error",
        msg: "Please fill out all fields"
      });
      setIsLoading(false);
      return;
    }

    // try {
    //   const res = await postData("/api/user/login", formFiled, );
    //   setIsLoading(false);
    //   console.log("Login Response:", res);

    //   if (res?.success) {
    //     context.alertBox({
    //       type: "success",
    //       msg: res.message || "Login successful!"
    //     });

    //     // 🔥 Token save (if backend sends)
    //     if (res?.token) {
    //       localStorage.setItem("token", res.token);
    //     }

    //     // 🔥 User Email Save
    //     localStorage.setItem("userEmail", formFiled.email);

    //     // Fields Reset
    //     setFormField({ email:"", password:"" });
    //     localStorage.setItem("accessToken", res?.data?.accessToken || "");
    //     localStorage.setItem("refreshToken", res?.data?.refreshToken || "");

    //     context.setIsLogin(true);
    //     // 🔥 Redirect to dashboard/homepage
    //     history("/");
    //   } 
    //   else {
    //     context.alertBox({
    //       type:"error",
    //       msg: res?.message || "Invalid email or password"
    //     });
    //   }
    // }
    try {
      // 🔥 POST login
      const res = await postData("/api/user/login", formFiled);
      setIsLoading(false);
      console.log("Login Response:", res);

      if (res?.success) {
        // show success toast
        context.alertBox({
          type: "success",
          msg: res.message || "Login successful!",
        });

        // save tokens
        // save tokens
        localStorage.setItem("accessToken", res.data.accesstoken || res.data.accessToken || "");
        localStorage.setItem("refreshToken", res.data.refreshToken || "");
        localStorage.setItem("userEmail", formFiled.email);

        // reset form
        setFormField({ email: "", password: "" });

        // update global state
        context.setIsLogin(true);

        // 🔥 Optional: GET user profile after login
        try {
          const userDataResponse = await getData("/api/user/user-details"); // example
          console.log("User Data:", userDataResponse);
          if (userDataResponse?.success) {
            context.setUserData(userDataResponse.data);
            localStorage.setItem("userName", userDataResponse.data.name);
            localStorage.setItem("userEmail", userDataResponse.data.email);
          }
        } catch (err) {
          console.log("GET user profile error:", err);
        }

        // redirect
        history("/");
      } else {
        context.alertBox({
          type: "error",
          msg: res?.message || "Invalid email or password",
        });
      }
    }
    catch (err) {
      console.error("Login error:", err);
      setIsLoading(false);
      context.alertBox({
        type: "error",
        msg: "Network error. Please try again."
      });
    }
  };

  return (
    <>
      <section className="relative w-full h-[100vh] overflow-hidden flex items-center justify-center">

        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-[linear-gradient(135deg,#ff5252_50%,#ffffff_50%)]"></div>
        </div>

        <div className="relative z-20 w-full max-w-md px-6 py-10 bg-white rounded-xl shadow-2xl">

          <div className="flex justify-center mb-4">
            <img src={Logo} alt="Shopify" className="h-10" />
          </div>

          <h3 className="text-center text-[18px] text-black font-semibold mb-4">Login To Your Account</h3>

          <form className="space-y-4" onSubmit={handleSubmit}>

            <TextField
              type="email"
              id="Email"
              label="Email Id *"
              variant="outlined"
              className="w-full"
              name="email"
              onChange={onChangeInput}
              value={formFiled.email}
              disabled={isLoading}
            />

            <div className="relative">
              <TextField
                type={isShowPassword ? "text" : "password"}
                id="Password"
                label="Password *"
                variant="outlined"
                className="w-full"
                name="password"
                onChange={onChangeInput}
                value={formFiled.password}
                disabled={isLoading}
              />
              <Button
                className="!absolute top-[11px] right-[5px] !w-[35px] !h-[35px] !rounded-full !text-[rgba(0,0,0,0.5)]"
                onClick={() => setIsShowPassword(!isShowPassword)}
              >
                {isShowPassword ? <IoEye className="text-[20px]" /> : <FaEyeSlash className="text-[20px]" />}
              </Button>
            </div>

            <p
              className="text-sm text-primary font-medium hover:underline cursor-pointer"
              onClick={() => history('/forgot-password')}
            >
              Forgot Password?
            </p>

            <Button
              className="btn-org btn-lg w-full !bg-[#ff5252] hover:!bg-[#e64949] text-white flex gap-3"
              type="submit"
              disabled={!valideValue || isLoading}
            >
              {isLoading ? <CircularProgress color="inherit" /> : "Login"}
            </Button>

            <p className="text-center text-gray-500">
              Not Registered?{" "}
              <Link to="/Register" className="text-primary font-semibold hover:underline">
                SignUp
              </Link>
            </p>

            <p className="text-center text-gray-600 font-medium">Or continue with social account</p>

            <Button className="flex items-center justify-center gap-2 w-full !bg-[#f1f1f1] btn-lg !text-black">
              <FcGoogle className="text-lg" /> Login with Google
            </Button>

          </form>
        </div>
      </section>
    </>
  );
};

export default Login;
