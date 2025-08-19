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

    if (newPassword !== confirmPassword) {
      setMessage("New password and confirm password do not match");
      return;
    }

    if (!token || !userId) {
      setMessage("User not logged in or invalid userId");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      // Headers exactly like UpdateUserProfile
      const headers = {
        "Content-Type": "application/json",
        "api-key": "kajal",
        Authorization: `Bearer ${token}`,
      };

      // DEBUG: log headers
      console.log("Sending change password request with headers:", headers);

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
      setMessage(
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="password"
        placeholder="Current Password"
        value={currentPassword}
        onChange={(e) => setCurrentPassword(e.target.value)}
        className="w-full border rounded-lg px-3 py-2 bg-[#0C0C0C] focus:outline-none"
        required
      />
      <input
        type="password"
        placeholder="New Password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        className="w-full border rounded-lg px-3 py-2 bg-[#0C0C0C] focus:outline-none"
        required
      />
      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        className="w-full border rounded-lg px-3 py-2 bg-[#0C0C0C] focus:outline-none"
        required
      />
      <button
        type="submit"
        className={`w-full text-white px-4 py-2 ${loading ? "bg-gray-700" : "bg-blue-500"}`}
        disabled={loading}
      >
        {loading ? "Changing..." : "Change Password"}
      </button>
      {message && <p className="text-sm mt-2 text-red-400">{message}</p>}
    </form>
  );
};

export default ChangePasswordForm;
