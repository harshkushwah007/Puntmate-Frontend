import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setEmail } from "../../redux/authSlice"; 
import api from "../../api"; 

const ForgotPasswordForm = ({ onSwitchForm }) => {
  const [email, setEmailState] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const dispatch = useDispatch();

  const handleSendOtp = async () => {
    // Basic email validation
    if (!email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const res = await api.post("/users/request-password-reset", { email });

      // Dispatch the email to the Redux store
      dispatch(setEmail(email));

      // Handle successful response
      setErrorMsg(res.data.message);

      // Navigate to the next form
      onSwitchForm("forgot-otp");
    } catch (err) {
      // Handle error response
      const errMsg = err.response?.data?.message || "Error sending OTP";
      setErrorMsg(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex justify-center px-4">
      <div className="flex flex-col backdrop-blur-md gap-4 border-2 border-white/50 rounded-2xl w-[90vw] max-w-lg px-6 py-6 text-white sm:px-8 md:px-10">
        <h3 className="text-2xl sm:text-3xl font-semibold text-center">
          Forgot Password
        </h3>

        {/* Email Input */}
        <div className="flex flex-col gap-1">
          <label className="text-sm sm:text-base">Email</label>
          <input
            type="email"
            className="w-full bg-[#0C0C0C] border border-gray-400 rounded-md px-3 py-2 placeholder:text-xs focus:outline-none"
            placeholder="username@gmail.com"
            value={email}
            onChange={(e) => setEmailState(e.target.value)}
          />
        </div>

        {/* Alert Message */}
        {errorMsg && (
          <p className={`text-sm ${errorMsg.includes("Error") ? "text-red-400" : "text-green-400"}`}>
            {errorMsg}
          </p>
        )}

        {/* Send OTP Button */}
        <button
          className="w-full bg-white text-black py-2 font-semibold rounded-xl hover:bg-gray-200 transition disabled:opacity-50"
          onClick={handleSendOtp}
          disabled={loading}
        >
          {loading ? "Sending OTP..." : "Send OTP"}
        </button>

        <p className="text-xs text-center mt-2">
          Don’t have an account yet?{" "}
          <span
            className="font-semibold underline cursor-pointer"
            onClick={() => onSwitchForm("signup")}
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;
