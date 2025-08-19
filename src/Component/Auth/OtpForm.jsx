import axios from "axios";
import React, { useState } from "react";

const OtpForm = ({ email, onOtpVerified }) => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const handleVerifyOtp = async () => {
    try {
      setLoading(true);

      const endpoint = "http://localhost:3000/api/v1/users/verify-otp";

      const response = await axios.post(
        endpoint,
        {
          email,
          otp,
          purpose: "signup",
        },
        {
          headers: {
            "api-key": "kajal",
            "Content-Type": "application/json",
          },
        }
      );
      console.log("OTP verification response:", response.data);

      if (response.data.message === "OTP verified successfully") {
        setAlert({ type: "success", message: response.data.message });
        console.log("Switching to set-password...");
        onOtpVerified(email);
      } else {
        setAlert({ type: "error", message: response.data.message });
      }
    } catch (error) {
      console.error("OTP verification failed:", error);
      setAlert({
        type: "error",
        message:
          error.response?.data?.message ||
          "OTP verification failed. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex justify-center px-4">
      <div className="flex flex-col gap-4 rounded-2xl w-[90vw] max-w-lg p-6 text-white border-2 border-white/50 backdrop-blur-md sm:px-8 md:px-10">
        <h3 className="text-2xl sm:text-3xl font-semibold text-center">
          Enter code
        </h3>

        {alert.message && (
          <div
            className={`text-sm px-4 py-2 rounded-md text-center ${
              alert.type === "success" ? "bg-green-500" : "bg-red-500"
            } text-white`}
          >
            {alert.message}
          </div>
        )}

        <div className="flex flex-col gap-1">
          <label className="text-sm sm:text-base text-gray-300">
            Enter the OTP sent to your registered email address
          </label>
          <input
            type="number"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full bg-[#0C0C0C] border border-gray-400 rounded-md px-3 py-2 placeholder:text-xs focus:outline-none"
            placeholder="Enter OTP"
          />
        </div>

        <button
          onClick={handleVerifyOtp}
          className="w-full bg-white text-black py-2 font-semibold rounded-xl hover:bg-gray-200 transition"
          disabled={loading}
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        <p className="text-xs sm:text-sm text-center mt-10 text-gray-300">
          By confirming, you agree to our{" "}
          <span className="underline">Terms & Conditions</span> and{" "}
          <span className="underline">Privacy Policy.</span>
        </p>
      </div>
    </div>
  );
};

export default OtpForm;
