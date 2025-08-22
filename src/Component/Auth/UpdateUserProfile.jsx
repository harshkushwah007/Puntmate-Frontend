import React, { useState, useEffect } from "react";
import { PiCalendarDotsBold } from "react-icons/pi";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDispatch } from "react-redux";
import { setEmail } from "../../redux/authSlice"; // ✅ store email globally
import api from "../../api"; // ✅ centralized axios instance
import ChangePasswordForm from "./ChangePasswordForm";

const CustomDateInput = React.forwardRef(
  ({ value, onClick, className, ...rest }, ref) => (
    <div
      ref={ref}
      onClick={onClick}
      className={`flex items-center text-[#c8c8c8] border border-gray-600 rounded-lg justify-between px-4 py-2.5 text-xs gap-2 cursor-pointer transition-colors duration-200 hover:border-blue-500 ${className || ""}`}
      {...rest}
    >
      <span>{value || "Select Date of Birth"}</span>
      <PiCalendarDotsBold className="text-gray-400" />
    </div>
  )
);

const UpdateUserProfile = () => {
  const [dob, setDob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ fullName: "", dob: "", email: "" });
  const [showChangePw, setShowChangePw] = useState(false);
  const [message, setMessage] = useState("");

  const dispatch = useDispatch();

  const userId = localStorage.getItem("userId");

  // ✅ Fetch user profile
  useEffect(() => {
    const fetchUserData = async () => {
      if (!userId || userId === "undefined") {
        setMessage("User not logged in!");
        setLoading(false);
        return;
      }

      try {
        const res = await api.get(`/profile/user/${userId}`);
        const user = res?.data?.data || res?.data;
        if (!user) throw new Error("Malformed response");

        setFormData({
          fullName: user.fullName || "",
          dob: user.dob || "",
          email: user.email || "",
        });
        setDob(user.dob ? new Date(user.dob) : null);

        // ✅ also update email in redux
        if (user.email) dispatch(setEmail(user.email));
      } catch (error) {
        console.error("Error fetching user data:", error?.response?.data || error);
        setMessage(error?.response?.data?.message || "Failed to fetch user data");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [userId, dispatch]);

  // ✅ handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ submit profile updates
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!userId || userId === "undefined") {
      setMessage("No valid userId found. Please log in again.");
      return;
    }

    try {
      const profilePayload = {
        fullName: formData.fullName,
        dob: dob ? dob.toISOString().split("T")[0] : "",
        email: formData.email,
      };

      const res = await api.put(`/profile/user/update/${userId}`, profilePayload);
      const updatedUser = res?.data?.data || res?.data;

      if (updatedUser) {
        setFormData({
          fullName: updatedUser.fullName || "",
          dob: updatedUser.dob || "",
          email: updatedUser.email || "",
        });
        setDob(updatedUser.dob ? new Date(updatedUser.dob) : null);

        // ✅ update localStorage + redux
        localStorage.setItem("user", JSON.stringify(updatedUser));
        if (updatedUser.email) dispatch(setEmail(updatedUser.email));
        window.dispatchEvent(new Event("userUpdated"));
      }

      setMessage("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile:", error?.response?.data || error);
      setMessage(error?.response?.data?.message || "Failed to update profile.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white bg-[#262626]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-400 border-t-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="flex justify-center bg-[#262626] items-center min-h-screen p-4 sm:p-6">
      <div className="w-full max-w-lg rounded-xl bg-[#1D1D1D] shadow-2xl p-6 sm:p-8">
        <h2 className="text-3xl font-bold mb-6 text-center text-white">Update Profile</h2>
        <p className="text-center text-sm text-gray-400 mb-6">
          Manage your personal information and password securely.
        </p>

        {/* Profile Update Form */}
        <form onSubmit={handleProfileSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full border border-gray-600 rounded-lg px-4 py-2.5 bg-[#0C0C0C] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full border border-gray-600 rounded-lg px-4 py-2.5 bg-[#0C0C0C] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="block text-sm font-medium mb-1 text-gray-300">
              Date of Birth
            </label>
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

          {message && (
            <p
              className={`text-sm mt-2 text-center ${
                message.includes("success") ? "text-green-400" : "text-red-400"
              }`}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg py-3 transition duration-300 ease-in-out transform shadow-lg"
          >
            Update Profile
          </button>
        </form>

        {/* Change Password Button */}
        <div className="mt-6">
          <button
            onClick={() => setShowChangePw((v) => !v)}
            className="w-full border border-gray-600 hover:bg-gray-800 text-gray-300 font-semibold rounded-lg py-3 transition duration-300 ease-in-out"
          >
            {showChangePw ? "Hide Password Section" : "Change Password"}
          </button>
        </div>

        {/* Collapsible ChangePasswordForm */}
        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            showChangePw ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"
          }`}
        >
          <div className="p-4 rounded-lg bg-[#0F0F0F]">
            <ChangePasswordForm userId={userId} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateUserProfile;
