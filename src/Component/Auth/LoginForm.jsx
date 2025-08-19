import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ContinueSection from "./ContinueSection";
import axios from "axios";

const LoginForm = ({ onSwitchForm }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const loginWithRole = (role) => {
    return axios.post(
      "http://localhost:3000/api/v1/users/login",
      { email, password, role },
      {
        headers: {
          "api-key": "kajal",
          "Content-Type": "application/json",
        },
      }
    );
  };

  const handleSuccess = (response) => {
    const data = response?.data || {};
    const user = data.user || {};

    localStorage.setItem("user", JSON.stringify(user));
    if (data.token) localStorage.setItem("token", data.token);
    const userId = user._id || user.id;
    if (userId) localStorage.setItem("userId", userId);
    // (optional) notify header to refresh if you listen for this
    window.dispatchEvent(new Event("userUpdated"));

    alert("Login successful!");
    setTimeout(() => {
      if (user.role === "admin") navigate("/dashboard");
      else navigate("/");
    }, 1000);
  };

  const handleError = (error) => {
    const errMsg = error?.response?.data?.message || "Login failed";
    setErrorMsg(errMsg);
    alert(errMsg);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      const resUser = await loginWithRole("user");
      handleSuccess(resUser);
    } catch (errUser) {
      const status = errUser?.response?.status;
      const msg = errUser?.response?.data?.message || "";

      const isRoleMismatch =
        status === 403 && /access denied for role: user/i.test(msg);

      if (isRoleMismatch) {
        try {
          const resAdmin = await loginWithRole("admin");
          handleSuccess(resAdmin);
        } catch (errAdmin) {
          handleError(errAdmin);
        }
      } else {
        handleError(errUser);
      }
    }
  };

  return (
    <div className="w-full flex justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col backdrop-blur-md gap-4 border-2 border-white/50 rounded-2xl w-[90vw] max-w-lg px-6 py-6 text-white sm:px-8 md:px-10"
      >
        <h3 className="text-2xl sm:text-3xl font-semibold text-center">
          Login
        </h3>

        {errorMsg && (
          <p className="text-sm text-red-400 text-center">{errorMsg}</p>
        )}

        <div className="flex flex-col gap-1">
          <label className="text-sm sm:text-base">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#0C0C0C] border border-gray-400 rounded-md px-3 py-2 placeholder:text-xs focus:outline-none"
            placeholder="username@gmail.com"
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm sm:text-base">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#0C0C0C] border border-gray-400 rounded-md px-3 py-2 placeholder:text-xs focus:outline-none"
            placeholder="password"
            required
          />
        </div>

        <span
          className="text-xs sm:text-sm cursor-pointer hover:underline self-end"
          onClick={() => onSwitchForm("forgot")}
        >
          Forgot Password?
        </span>

        <button
          type="submit"
          className="w-full bg-white text-black py-2 font-semibold rounded-xl hover:bg-gray-200 transition"
        >
          Log in
        </button>

        <ContinueSection />

        <p className="text-xs text-center">
          Don’t have an account yet?{" "}
          <span
            className="font-semibold underline cursor-pointer"
            onClick={() => onSwitchForm("signup")}
          >
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
