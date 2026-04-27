import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { UserPlus } from "lucide-react";

function Register() {

  const navigate = useNavigate();

  
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

 
  const [error,setError] = useState("");

  
  const [strength,setStrength] = useState("");



 
  const checkStrength = (pass)=>{

    if(pass.length < 6){
      setStrength("Weak");
      return;
    }

    if(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(pass)){
      setStrength("Medium");
    }

    if(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(pass)){
      setStrength("Strong");
    }

  };



  
  const strongPassword =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;



  const handleSubmit = async (e)=>{

    e.preventDefault();

    setError("");

    
    if(!strongPassword.test(password)){

      setError(
        "Password must contain at least 8 characters, uppercase, lowercase, number and special character."
      );

      return;

    }

    try{

      await axios.post(
        "http://localhost:5000/api/users/register",
        {
          name,
          email,
          password,
          role:"admin"
        }
      );

      navigate("/verifyOtp");

    }catch(error){

      if(error.response){
        setError(error.response.data.message);
      }else{
        setError("Server error. Try again later.");
      }

    }

  };



  return(

    <div className="min-h-screen flex items-center justify-center bg-blue-900 p-4">

      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md">

      
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-2">
          Staff / Volunteer Registration
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Create account to manage missing cases
        </p>



        
        {error && (
          <div className="bg-red-100 text-red-600 text-sm p-3 rounded-lg mb-4">
            {error}
          </div>
        )}



        <form onSubmit={handleSubmit} className="space-y-4">

         
          <div>

            <label className="text-sm text-gray-600">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter name"
              className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-800"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              required
            />

          </div>



          
          <div>

            <label className="text-sm text-gray-600">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter email"
              className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-800"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
            />

          </div>



         
          <div>

            <label className="text-sm text-gray-600">
              Password
            </label>

            <input
              type="password"
              placeholder="Create password"
              className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-800"
              value={password}
              onChange={(e)=>{
                setPassword(e.target.value);
                checkStrength(e.target.value);
              }}
              required
            />



           
            {password && (

              <p
                className={`text-sm mt-1
                ${
                  strength === "Weak"
                    ? "text-red-500"
                    : strength === "Medium"
                    ? "text-yellow-500"
                    : "text-green-600"
                }`}
              >

                Strength: {strength}

              </p>

            )}

          </div>



        
          <button
            type="submit"
            className="w-full bg-blue-900 hover:bg-blue-800 text-white py-2 rounded-lg flex items-center justify-center gap-2"
          >

            <UserPlus size={18}/>
            Register

          </button>

        </form>



        <p className="text-center text-sm text-gray-500 mt-6">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-blue-900 font-semibold hover:underline"
          >
            Login
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Register;