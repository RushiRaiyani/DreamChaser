import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { resetPassword } from "../api/auth";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await resetPassword(token, password);
      alert("Password reset successfully!");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error resetting password");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-96 mx-auto mt-20 space-y-4">
      <input
        type="password"
        placeholder="New password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full rounded p-2"
        required
      />
      <button
        type="submit"
        className="w-full rounded bg-teal-500 p-2 text-white"
      >
        Reset Password
      </button>
    </form>
  );
}
