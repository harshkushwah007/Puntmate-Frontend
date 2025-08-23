import React, { useState } from "react";
import axios from "axios";

const ResetPasswordForm = ({ onSwitchForm }) => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async () => {
    if (!password || !confirmPassword) {
      return alert("Please fill in both fields.");
    }

    if (password !== confirmPassword) {
      return alert("Passwords do not match.");
    }

    setLoading(true);

    try {
      const headers = {
        "Content-Type": "application/json",
        "api-key": "kajal",
      };
      const res = await axios.post(
        `http://localhost:3000/api/v1/users/reset-password`,
        {
          email: userEmail,   // ✅ include email
          otp: otpValue,      // ✅ include otp
          newPassword: password,  
        },
        { headers }
      );

      alert(res.data.message || "Password reset successfully.");
      onSwitchForm("login");
    } catch (err) {
      alert(err.response?.data?.message || "Error resetting password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex flex-col backdrop-blur-md gap-4 border-2 border-white/50 rounded-2xl px-10 py-6 text-white w-[90vw] max-w-lg">
        <h3 className="text-2xl font-semibold">Re-set Password</h3>

        <div className="flex flex-col gap-1">
          <label className="text-sm">New Password</label>
          <input
            type="password"
            className="bg-[#0C0C0C] border border-gray-400 rounded-md px-3 py-2 placeholder:text-xs focus:outline-none"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm">Re-enter Password</label>
          <input
            type="password"
            className="bg-[#0C0C0C] border border-gray-400 rounded-md px-3 py-2 placeholder:text-xs focus:outline-none"
            placeholder="Re-enter password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button
          className="bg-white text-black py-2 font-semibold rounded-xl hover:bg-gray-200 transition disabled:opacity-50"
          onClick={handleResetPassword}
          disabled={loading}
        >
          {loading ? "Updating..." : "Confirm"}
        </button>

        <p className="text-xs text-center mt-10">
          By confirming, you agree to our{" "}
          <span className="underline">Terms & Conditions </span>and
          <span className="underline"> Privacy Policy.</span>
        </p>
      </div>
    </div>
  );
};

export default ResetPasswordForm;
