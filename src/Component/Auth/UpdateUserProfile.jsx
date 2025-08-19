import React, { useState, useEffect } from "react";
import { PiCalendarDotsBold } from "react-icons/pi";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
import ChangePasswordForm from "./ChangePasswordForm"; // ✅ import your component

const CustomDateInput = React.forwardRef(
  ({ value, onClick, className, ...rest }, ref) => (
    <div
      ref={ref}
      onClick={onClick}
      className={`flex items-center bg-[#0C0C0C] text-[#c8c8c8] border rounded-lg justify-between px-3 py-3 text-xs gap-2 cursor-pointer ${className || ""}`}
      {...rest}
    >
      <span>{value || "DOB"}</span>
      <PiCalendarDotsBold className="text-white" />
    </div>
  )
);

const UpdateUserProfile = () => {
  const [dob, setDob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ fullName: "", dob: "", email: "" });

  // Toggle ChangePasswordForm
  const [showChangePw, setShowChangePw] = useState(false);

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  const headers = {
    "api-key": "kajal",
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  useEffect(() => {
    const fetchUserData = async () => {
      if (!userId || userId === "undefined") {
        alert("User not logged in!");
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get(
          `http://localhost:3000/api/v1/profile/user/${userId}`,
          { headers }
        );
        const user = res?.data?.data || res?.data;
        if (!user) throw new Error("Malformed response");

        setFormData({
          fullName: user.fullName || "",
          dob: user.dob || "",
          email: user.email || "",
        });
        setDob(user.dob ? new Date(user.dob) : null);
      } catch (error) {
        console.error("Error fetching user data:", error?.response?.data || error);
        alert(error?.response?.data?.message || "Failed to fetch user data");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [userId, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Profile update
  const handleProfileSubmit = async (e) => {
    e.preventDefault();

    if (!userId || userId === "undefined") {
      alert("No valid userId found. Please log in again.");
      return;
    }

    try {
      const profilePayload = {
        fullName: formData.fullName,
        dob: dob ? dob.toISOString().split("T")[0] : "",
        email: formData.email,
      };

      const res = await axios.put(
        `http://localhost:3000/api/v1/profile/user/update/${userId}`,
        profilePayload,
        { headers }
      );

      const updatedUser = res?.data?.data || res?.data;
      if (updatedUser) {
        setFormData({
          fullName: updatedUser.fullName || "",
          dob: updatedUser.dob || "",
          email: updatedUser.email || "",
        });
        setDob(updatedUser.dob ? new Date(updatedUser.dob) : null);

        localStorage.setItem("user", JSON.stringify(updatedUser));
        window.dispatchEvent(new Event("userUpdated"));
      }

      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile:", error?.response?.data || error);
      alert(error?.response?.data?.message || "Failed to update profile.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex justify-center bg-[#262626] items-center min-h-screen rounded-lg">
      <div className="w-full max-w-md rounded-lg bg-[#1D1D1D] shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4 text-center">Update Profile</h2>

        {/* Profile Update Form */}
        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full border rounded-lg px-3 py-2 bg-[#0C0C0C] focus:outline-none"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="block text-sm font-medium mb-1">Date of Birth</label>
            <DatePicker
              selected={dob}
              onChange={(date) => setDob(date)}
              dateFormat="dd/MM/yyyy"
              showMonthDropdown
              showYearDropdown
              dropdownMode="scroll"
              maxDate={new Date()}
              yearDropdownItemNumber={100}
              scrollableYearDropdown
              calendarClassName="custom-datepicker"
              wrapperClassName="w-full"
              customInput={<CustomDateInput className="w-full" />}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full border rounded-lg px-3 py-2 bg-[#0C0C0C] focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full border hover:bg-gray-950 text-gray-200 font-semibold rounded-lg py-2 transition"
          >
            Update
          </button>
        </form>

        {/* Change Password Button */}
        <div className="mt-6">
          <button
            onClick={() => setShowChangePw((v) => !v)}
            className="w-full border border-gray-500 hover:bg-gray-900 text-gray-200 font-semibold rounded-lg py-2 transition"
          >
            {showChangePw ? "Close Change Password" : "Change Password"}
          </button>
        </div>

        {/* Reusable ChangePasswordForm */}
        {showChangePw && (
          <div className="mt-4 border border-gray-600 rounded-lg p-4 bg-[#0F0F0F]">
            <ChangePasswordForm userId={userId} />
          </div>
        )}
      </div>
    </div>
  );
};

export default UpdateUserProfile;
