import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

function ResetPassword() {

  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  const handleReset = async (e) => {
    e.preventDefault();

    const res = await axios.post(
      "http://localhost:5000/api/users/reset-password",
      {
        email,
        newPassword: password
      }
    );

    setMessage(res.data.message);

    setTimeout(() => {
      navigate("/login");
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-800">

      <div className="bg-white p-8 rounded-xl w-96 shadow-lg">

        <h2 className="text-xl font-bold mb-4 text-center">
          Reset Password
        </h2>

        {message && (
          <p className="text-green-500 text-center">{message}</p>
        )}

        <form onSubmit={handleReset} className="space-y-4">

          <input
            type="password"
            placeholder="New Password"
            className="w-full border px-3 py-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="w-full bg-blue-900 text-white py-2 rounded">
            Reset Password
          </button>

        </form>

      </div>

    </div>
  );
}

export default ResetPassword;