import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:5000/api/users/forgot-password",
      { email }
    );

    navigate("/verify-otp", { state: { email } });

  } catch (err) {
    setError(err.response?.data?.message);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-800">

      <div className="bg-white p-8 rounded-xl w-96 shadow-lg">

        <h2 className="text-2xl font-bold mb-4 text-center">
          Forgot Password
        </h2>

        {message && (
          <p className="text-green-600 text-sm text-center mb-3">
            {message}
          </p>
        )}

        {error && (
          <p className="text-red-500 text-sm text-center mb-3">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border px-3 py-2 rounded"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-2 rounded hover:bg-blue-800"
          >
            Send Reset Link
          </button>

        </form>

      </div>

    </div>
  );
}

export default ForgotPassword;