import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

function VerifyOTP() {

  const [otp, setOtp] = useState("");
  const [time, setTime] = useState(300); // 5 min
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  // ⏳ TIMER
  useEffect(() => {
    if (time === 0) return;

    const timer = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [time]);

  const handleVerify = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/users/verify-otp",
        { email, otp }
      );

      navigate("/reset-password", { state: { email } });

    } catch (err) {
      setError(err.response?.data?.message);
    }
  };

  const formatTime = () => {
    const min = Math.floor(time / 60);
    const sec = time % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-800">

      <div className="bg-white p-8 rounded-xl w-96 shadow-lg">

        <h2 className="text-xl font-bold text-center mb-4">
          Verify OTP
        </h2>

        <p className="text-center text-sm mb-2">
          OTP sent to {email}
        </p>

        <p className="text-center text-red-500 mb-4">
          Time left: {formatTime()}
        </p>

        {error && (
          <p className="text-red-500 text-center">{error}</p>
        )}

        <form onSubmit={handleVerify} className="space-y-4">

          <input
            type="text"
            placeholder="Enter OTP"
            className="w-full border px-3 py-2 rounded"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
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