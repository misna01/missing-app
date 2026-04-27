import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function VerifyOTP() {

  const [email,setEmail] = useState("");
  const [otp,setOtp] = useState("");
  const [error,setError] = useState("");

  const navigate = useNavigate();

  const verify = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/users/verify-otp",
        { email, otp }
      );

      navigate("/");

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Verification failed"
      );

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-blue-900">

      <div className="bg-white p-8 rounded-xl w-96">

        <h2 className="text-2xl font-bold mb-4 text-center">
          Email Verification
        </h2>

        {error && (
          <p className="text-red-500 text-sm mb-3">
            {error}
          </p>
        )}

        <form onSubmit={verify} className="space-y-4">

          <input
            type="email"
            placeholder="Enter Email"
            className="w-full border px-3 py-2 rounded"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Enter OTP"
            className="w-full border px-3 py-2 rounded"
            value={otp}
            onChange={(e)=>setOtp(e.target.value)}
            required
          />

          <button
            className="w-full bg-blue-900 text-white py-2 rounded"
          >
            Verify OTP
          </button>

        </form>

      </div>

    </div>

  );

}

export default VerifyOTP;