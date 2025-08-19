import React, { useState } from "react";
import axios from "axios";

const ForgotPasswordForm = ({ onSwitchForm, setUserEmail }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const handleSendOtp = async () => {
    try {
      if (!email.includes("@")) {
        return setAlert({ type: "error", message: "Enter a valid email" });
      }

      setLoading(true);
      setAlert({ type: "", message: "" });

      const res = await axios.post(
        "http://localhost:3000/api/v1/users/forgot-password",
        { email }
      );

      setAlert({ type: "success", message: res.data.message });
      setUserEmail(email);

      // 👉 Go to OTP form
      onSwitchForm("forgot-otp");
    } catch (err) {
      setAlert({
        type: "error",
        message: err.response?.data?.message || "Error sending OTP",
      });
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
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Alert Message */}
        {alert.message && (
          <p
            className={`text-sm ${
              alert.type === "error" ? "text-red-400" : "text-green-400"
            }`}
          >
            {alert.message}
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
