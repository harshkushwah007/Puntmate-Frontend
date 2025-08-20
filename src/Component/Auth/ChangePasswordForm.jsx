import axios from "axios";
import React, { useState } from "react";

const ChangePasswordForm = ({ userId }) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (newPassword !== confirmPassword) {
      setMessage("New password and confirm password do not match");
      return;
    }

    if (!token || !userId) {
      setMessage("User not logged in or invalid userId");
      return;
    }

    setLoading(true);

    try {
      const headers = {
        "Content-Type": "application/json",
        "api-key": "kajal",
        Authorization: token,
      };

      const res = await axios.post(
        `http://localhost:3000/api/v1/reset-password/change-password/${userId}`,
        {
          oldPassword: currentPassword,
          newPassword: newPassword,
        },
        { headers }
      );

      console.log("Change password response:", res.data);
      setMessage(res.data.message || "Password changed successfully!");

      // Reset form
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      console.error("Change password error:", err.response || err);
      if (err.response) {
        setMessage(err.response.data.message || "Something went wrong");
      } else {
        setMessage("Network error or server is down");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1 text-gray-400">Current Password</label>
        <input
          type="password"
          placeholder="Enter current password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="w-full border border-gray-600 rounded-lg px-4 py-2.5 bg-[#0C0C0C] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1 text-gray-400">New Password</label>
        <input
          type="password"
          placeholder="Enter new password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full border border-gray-600 rounded-lg px-4 py-2.5 bg-[#0C0C0C] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1 text-gray-400">Confirm New Password</label>
        <input
          type="password"
          placeholder="Re-enter new password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full border border-gray-600 rounded-lg px-4 py-2.5 bg-[#0C0C0C] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          required
        />
      </div>

      <button
        type="submit"
        className={`w-full text-white font-semibold rounded-lg py-3 transition duration-300 ease-in-out ${loading ? "bg-gray-700 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
        disabled={loading}
      >
        {loading ? "Changing..." : "Change Password"}
      </button>
      {message && <p className={`text-sm mt-2 text-center ${message.includes("success") ? "text-green-400" : "text-red-400"}`}>{message}</p>}
    </form>
  );
};

export default ChangePasswordForm;