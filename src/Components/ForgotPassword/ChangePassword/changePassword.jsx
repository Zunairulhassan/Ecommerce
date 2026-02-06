import React, { useState, useContext } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { FaEyeSlash } from "react-icons/fa6";
import { IoEye } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import Logo from '../../../images/logo.png'
import { MyContext } from '../../../App';
import CircularProgress from '@mui/material/CircularProgress';
import { postData } from '../../../utils/api';


const ChangePassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [formFiled, setFormField] = useState({
    newPassword: '',
    confirmPassword: '',
  });
  const navigate = useNavigate();
  const context = useContext(MyContext);

  const handleChangePassword = async (e) => {
    e.preventDefault(); // Prevent form submission reload

    setIsLoading(true);

    if (formFiled.newPassword.length < 6 || formFiled.confirmPassword.length < 6) {
      setError("Password must be at least 6 characters long.");
      setIsLoading(false);
      return;
    }

    if (formFiled.newPassword === "") {
      setError("Password is required.");
      setIsLoading(false);
      return;
    }
    if (formFiled.confirmPassword === "") {
      setError("Confirm Password is required.");
      setIsLoading(false);
      return;
    }
    if (formFiled.newPassword !== formFiled.confirmPassword) {
      setError("Passwords do not match.");
      setIsLoading(false);
      return;
    }
    const email = localStorage.getItem('userEmail');
    if (!email) {
      context.alertBox({ type: "error", msg: "Email not found. Please try forgot password again." });
      navigate('/forgot-password');
      setIsLoading(false);
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      console.log("Attempting reset password for:", email); // Debug log
      console.log("Payload:", { email, newPassword: formFiled.newPassword, confirmPassword: formFiled.confirmPassword }); // Debug log

      const res = await postData('/api/user/reset-password', {
        email: email,
        newPassword: formFiled.newPassword,
        confirmPassword: formFiled.confirmPassword
      });

      console.log(res);

      if (res.error === false) {
        context.alertBox({ type: "success", msg: "Password changed successfully." });
        localStorage.removeItem("userEmail");
        localStorage.removeItem("actionType");
        navigate('/login');
      } else {
        context.alertBox({ type: "error", msg: res.message || "Failed to reset password" });
      }

    } catch (err) {
      console.error(err);
      context.alertBox({ type: "error", msg: "An error occurred" });
    } finally {
      setIsLoading(false);
    }
  };

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormField((prev) => ({ ...prev, [name]: value }));
  };

  const valideValue = Object.values(formFiled).every((el) => el && el.trim() !== "");


  return (
    <section className="relative w-full h-[100vh] overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-[linear-gradient(135deg,#ff5252_50%,#ffffff_50%)]"></div>
      </div>

      {/* Blurred decorative shapes */}
      <div className="absolute top-[-100px] left-[-100px] w-[250px] h-[250px] bg-white/20 rounded-full blur-3xl z-10"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-[#ff5252]/20 rounded-full blur-2xl z-10"></div>
      <div className="absolute top-[60%] left-[60%] w-[180px] h-[180px] bg-white/10 rotate-45 z-10 transform -translate-x-1/2 -translate-y-1/2"></div>

      {/* Card */}
      <div className="relative z-20 w-full max-w-md px-6 py-10 bg-white rounded-xl shadow-2xl">
        <div className="flex justify-center mb-5">
          <img src={Logo} alt="Logo" className="h-10" />
        </div>

        <h3 className="text-center text-[20px] font-semibold text-gray-800 mb-4">Change Password</h3>

        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

        <form onSubmit={handleChangePassword}>
          <div className="mb-4 relative">
            <TextField
              label="New Password"
              variant="outlined"
              type={showPassword ? "text" : "password"}
              className="w-full"
              value={formFiled.newPassword}
              disabled={isLoading}
              name="newPassword"
              onChange={onChangeInput}
            />
            <span
              className="absolute right-4 top-[50%] transform -translate-y-1/2 cursor-pointer text-gray-600"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <IoEye />}
            </span>
          </div>

          <div className="mb-4 relative">
            <TextField
              label="Confirm Password"
              variant="outlined"
              type={showConfirm ? "text" : "password"}
              className="w-full"
              value={formFiled.confirmPassword}
              disabled={isLoading}
              name="confirmPassword"
              onChange={onChangeInput}
            />
            <span
              className="absolute right-4 top-[50%] transform -translate-y-1/2 cursor-pointer text-gray-600"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? <FaEyeSlash /> : <IoEye />}
            </span>
          </div>

          <Button
            className="btn-org btn-lg w-full !bg-[#ff5252] hover:!bg-[#e64949] text-white flex gap-3 cursor-pointer"
            type="submit"
            disabled={!valideValue || isLoading}
          >
            {isLoading ? <CircularProgress size={24} color="inherit" /> : "Update Password"}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default ChangePassword;
