import verify from '../../images/flaticon.png';
import QtyBox from '../../Components/OtpBox/OtpBox';
import { useState } from 'react';
import { postData } from '../../utils/api';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { MyContext } from '../../App';
const Verify = () => {
    const [otp, setOtp] = useState("");

    const handleOtpChange = (value) => {
        setOtp(value);
        console.log("OTP entered:", value);
    };
    const history = useNavigate();
    const context = useContext(MyContext);
    const verifyOTP = async (e) => {
        e.preventDefault();
        try {
            const actionType = localStorage.getItem('actionType');
            if (actionType !== 'forgot-password') {
                const res = await postData('/api/user/verify-email', {
                    email: localStorage.getItem('userEmail'),
                    code: otp
                });
                console.log('verify response', res);
                alert(res?.message || 'OTP response received');
                if (res?.success) {
                    context.alertBox({
                        type: "success",
                        msg: res.message || "Email verified successfully! You can now log in."
                    });
                    localStorage.removeItem('userEmail');
                    history('/login');
                }
                else {
                    context.alertBox({
                        type: "error",
                        msg: res.message || "OTP verification failed. Please try again."
                    });
                }
            }
            else {
                const res = await postData('/api/user/verify-forgot-password-otp', {
                    email: localStorage.getItem('userEmail'),
                    otp: otp
                })
                console.log('verify response', res);
                alert(res?.message || 'OTP response received');
                if (res?.success) {
                    context.alertBox({
                        type: "success",
                        msg: res.message || "Email verified successfully! You can now change password."
                    });
                    history('/change-password');
                }
                else {
                    context.alertBox({
                        type: "error",
                        msg: res.message || "OTP verification failed. Please try again."
                    });
                }
            }

        } catch (err) {
            console.error('verify error', err);
            context.alertBox({
                type: "error",
                msg: "Network error while verifying OTP"
            });
        }
    }

    return (
        <>
            <section className="relative w-full h-[100vh] overflow-hidden flex items-center justify-center">
                {/* Two-tone background split diagonally */}
                <div className="absolute inset-0 z-0">
                    <div className="w-full h-full bg-[linear-gradient(135deg,#ff5252_50%,#ffffff_50%)]"></div>
                </div>

                {/* Blurred decorative shapes */}
                <div className="absolute top-[-100px] left-[-100px] w-[250px] h-[250px] bg-white/20 rounded-full blur-3xl z-10"></div>
                <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-[#ff5252]/20 rounded-full blur-2xl z-10"></div>
                <div className="absolute top-[60%] left-[60%] w-[180px] h-[180px] bg-white/10 rotate-45 z-10 transform -translate-x-1/2 -translate-y-1/2"></div>

                {/* OTP Card */}
                <div className="relative z-20 w-full max-w-md px-6 py-10 bg-white rounded-xl shadow-2xl">
                    <div className="flex justify-center mb-4">
                        <img src={verify} alt="verify" className="h-20" />
                    </div>
                    <h3 className="mt-4 text-center text-[18px] text-black font-semibold">Verify OTP</h3>
                    <p className="text-center mb-2">OTP send to <span className="text-primary font-bold">{localStorage.getItem('userEmail')}</span></p>
                    <form onSubmit={verifyOTP}>
                        <QtyBox className="mt-2" length={6} onChange={handleOtpChange} />

                        <div className="flex items-center justify-center mt-5">
                            <Button type="submit" className="w-[80%] btn-org btn-lg">Verify OTP</Button>
                        </div>
                    </form>
                </div>
            </section>
        </>
    );
};

export default Verify;
