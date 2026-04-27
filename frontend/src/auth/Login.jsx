import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { LogIn } from "lucide-react";
import { AuthContext } from "../auth/AuthContext";

function Login() {

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();
    setError("");

    try {

      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        { email, password }
      );

      const token = res.data.token;
      const user = res.data.user;

      login(token, user);

      if (user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/admin/dashboard");
      }

    } catch (err) {

      setError("Invalid email or password");

    }

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-800">

      <div className="bg-white p-8 rounded-xl w-96 shadow-lg">

        <h2 className="text-2xl font-bold mb-4 text-center">
          Missing Person System
        </h2>

        {error && (
          <p className="text-red-500 text-sm mb-3 text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="email"
            placeholder="Email"
            className="w-full border px-3 py-2 rounded"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border px-3 py-2 rounded"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-2 rounded flex items-center justify-center gap-2 hover:bg-blue-800"
          >
            <LogIn size={18}/>
            Login
          </button>

        </form>

        <div className="text-right mt-3">
          <Link
            to="/forgot-password"
            className="text-sm text-blue-700 hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        {/* Register */}
        <p className="text-center text-sm mt-5 text-gray-600">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-700 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;