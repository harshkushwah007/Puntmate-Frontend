import React, { useState } from "react";

const SetPasswordForm = ({ email, onPasswordSet }) => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!email || !password || !confirmPassword) {
      alert("Email, password, and confirm password are required");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      alert("Passwords do not match");
      return;
    }

    try {
      const payload = { email, password, confirmPassword };

      const res = await fetch("http://localhost:3000/api/v1/users/set-password", {
        method: "POST",
        headers: {
          "api-key": "kajal",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Password set successfully. Redirecting to login...");
        if (onPasswordSet) {
          onPasswordSet();
        }
      } else {
        setError(data.message || "Something went wrong");
        alert(data.message || "Something went wrong");
      }
    } catch (err) {
      setError("Error connecting to server");
      alert("Error connecting to server");
    }
  };

  return (
    <div className="flex flex-col backdrop-blur-md gap-4 border-2 border-white/50 rounded-2xl px-10 py-6 text-white w-[90vw] max-w-lg">
      <h3 className="text-2xl font-semibold">Set Password</h3>

      <div className="flex flex-col gap-1">
        <label className="text-sm">New Password</label>
        <input
          type="password"
          className="bg-[#0C0C0C] border border-gray-400 rounded-md px-3 py-2"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm">Confirm Password</label>
        <input
          type="password"
          className="bg-[#0C0C0C] border border-gray-400 rounded-md px-3 py-2"
          placeholder="Confirm new password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        className="bg-white text-black py-2 font-semibold rounded-xl hover:bg-gray-200 transition"
        onClick={handleSubmit}
      >
        Set Password
      </button>
    </div>
  );
};

export default SetPasswordForm;
