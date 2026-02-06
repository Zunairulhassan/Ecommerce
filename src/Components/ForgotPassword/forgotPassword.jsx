// Rename file to: ForgotPassword.jsx
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { FcGoogle } from "react-icons/fc";
import { postData } from '../../utils/api';
import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../../images/logo.png';
import { MyContext } from '../../App';

const ForgotPassword = () => {
  const [formFields, setFormFields] = useState({
    email: "",
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const context = useContext(MyContext);
  const navigate = useNavigate();

  const validateEmail = (email) => {
    // Simple email regex
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSendOtp = async () => {
    if (!formFields.email) {
      setError("Email is required");
      context.alertBox({ type: "error", msg: "Email is required" });
      return;
    }

    if (!validateEmail(formFields.email)) {
      setError("Please enter a valid email address");
      context.alertBox({ type: "error", msg: "Please enter a valid email address" });
      return;
    }

    setError('');
    setLoading(true);

    try {
      const res = await postData('/api/user/forgot-password', {
        email: formFields.email
      });

      if (res.error === false) {
        context.alertBox({ type: "success", msg: "OTP sent to your email" });
        localStorage.setItem("userEmail", formFields.email);
        localStorage.setItem("actionType", "forgot-password");
        navigate('/verify');
      } else {
        context.alertBox({ type: "error", msg: res.message || "Failed to send OTP" });
      }
    } catch (error) {
      console.error(error);
      context.alertBox({ type: "error", msg: "Something went wrong" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative w-full h-[100vh] overflow-hidden flex items-center justify-center bg-[#f8f8f8]">
      {/* Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-[linear-gradient(135deg,#ff5252_50%,#ffffff_50%)]"></div>
      </div>

      {/* Decorative Shapes */}
      <div className="absolute top-[-100px] left-[-100px] w-[250px] h-[250px] bg-white/20 rounded-full blur-3xl z-10"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-[#ff5252]/20 rounded-full blur-2xl z-10"></div>
      <div className="absolute top-[60%] left-[60%] w-[180px] h-[180px] bg-white/10 rotate-45 z-10 transform -translate-x-1/2 -translate-y-1/2"></div>

      {/* Card */}
      <div className="relative z-20 w-full max-w-md px-6 py-10 bg-white rounded-xl shadow-2xl">
        <div className="flex justify-center mb-5">
          <img src={Logo} alt="Logo" className="h-10" />
        </div>

        <h3 className="text-center text-[20px] font-semibold text-black mb-6">Forgot Your Password?</h3>
        <p className="text-center text-gray-500 mb-5 text-sm">
          Enter your email address and we’ll send you an OTP to reset your password.
        </p>

        <form className="space-y-4">
          <TextField
            fullWidth
            id="email"
            label="Email Address *"
            variant="outlined"
            value={formFields.email}
            onChange={(e) => setFormFields({ ...formFields, email: e.target.value })}
            error={!!error}
            helperText={error}
          />

          <Button
            type="button"
            onClick={handleSendOtp}
            disabled={loading}
            className="btn-org btn-lg w-full !bg-[#ff5252] hover:!bg-[#e64949] text-white"
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </Button>

          <div className="text-center text-sm text-gray-600 mt-2">
            Not Registered?{" "}
            <Link to="/register" className="text-primary font-semibold hover:underline">
              Create Account
            </Link>
          </div>

          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex-grow h-[1px] bg-gray-200" />
            <span className="text-gray-400 text-xs">or</span>
            <div className="flex-grow h-[1px] bg-gray-200" />
          </div>

          <Button className="flex items-center justify-center gap-2 w-full !bg-[#f1f1f1] text-black hover:!bg-gray-200 btn-lg mt-2">
            <FcGoogle className="text-lg" /> Continue with Google
          </Button>
        </form>
      </div>
    </section>
  );
};

export default ForgotPassword;
