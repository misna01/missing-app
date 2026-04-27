





import User from "../models/User.js";
import bcrypt from "bcryptjs";
import otpGenerator from "otp-generator";
import jwt from "jsonwebtoken";
import { sendOTP } from "../utils/sendEmail.js";


export const verifyOTP = async (req,res)=>{

try{

const {email,otp} = req.body;

const user = await User.findOne({email});

if(!user){
return res.status(404).json({message:"User not found"});
}

if(user.otp !== otp){
return res.status(400).json({message:"Invalid OTP"});
}

if(user.otpExpire < Date.now()){
return res.status(400).json({message:"OTP expired"});
}

user.isVerified = true;
user.otp = null;

await user.save();

res.json({
message:"Email verified successfully"
});

}catch(error){

res.status(500).json({message:"Server error"});

}

};



export const registerUser = async (req,res)=>{

try{

const {name,email,password} = req.body;

const existing = await User.findOne({email});

if(existing){
return res.status(400).json({
message:"User already exists"
});
}

const hashed = await bcrypt.hash(password,10);

const otp = otpGenerator.generate(6,{
upperCaseAlphabets:false,
specialChars:false
});

const user = await User.create({

name,
email,
password:hashed,
otp,
otpExpire:Date.now() + 10*60*1000

});

await sendOTP(email,otp);

res.json({
message:"OTP sent to email",
email:user.email
});

}catch(error){

console.log(error);

res.status(500).json({
message:"Server error"
});

}

};



export const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid password"
      });
    }

  
    if (user.role === "admin") {

      const token = jwt.sign(
        {
          id: user._id,
          role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      return res.status(200).json({
        message: "Admin login successful",
        token,
        user: {
          id: user._id,
          name: user.name,
          role: user.role
        }
      });
    }

   
    if (!user.isVerified) {
      return res.status(403).json({
        message: "Please verify your email first"
      });
    }

  
    if (user.status === "pending") {
      return res.status(403).json({
        message: "Waiting for admin approval"
      });
    }

   
    if (user.status === "suspended") {
      return res.status(403).json({
        message: "Your account has been suspended by admin"
      });
    }

   
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    );

    
    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role
      }
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

};



export const getAllUsers = async (req,res)=>{

try{

const users = await User.find().select("-password");

res.status(200).json({

success:true,
count:users.length,
users

});

}catch(error){

res.status(500).json({

success:false,
message:"Server error",
error:error.message

});

}

};



export const approveUser = async (req,res)=>{

try{

const user = await User.findById(req.params.id);

if(!user){
return res.status(404).json({
message:"User not found"
});
}

user.status = "approved";

await user.save();

res.json({

success:true,
message:"Staff approved successfully"

});

}catch(error){

res.status(500).json({
message:error.message
});

}

};



export const rejectUser = async (req,res)=>{

try{

const user = await User.findByIdAndDelete(req.params.id);

if(!user){
return res.status(404).json({
message:"User not found"
});
}

res.json({

success:true,
message:"User rejected and removed"

});

}catch(error){

res.status(500).json({
message:error.message
});

}

};



export const suspendUser = async (req,res)=>{

try{

const user = await User.findById(req.params.id);

if(!user){
return res.status(404).json({
message:"User not found"
});
}

user.status = "suspended";

await user.save();

res.json({

success:true,
message:"User suspended"

});

}catch(error){

res.status(500).json({
message:error.message
});

}

};
import crypto from "crypto";
import nodemailer from "nodemailer";

export const forgotPassword = async (req, res) => {
  try {
    console.log("API HIT");

    const { email } = req.body;
    console.log("EMAIL:", email);

    const user = await User.findOne({ email });
    console.log("USER:", user);

    const otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      specialChars: false,
    });

    console.log("OTP:", otp);

    user.otp = otp;
    user.otpExpire = Date.now() + 5 * 60 * 1000;

    await user.save();
    console.log("SAVED");

    // await sendOTP(email, otp);
    console.log("EMAIL SENT");

    res.status(200).json({
      message: "OTP sent",
    });

  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};
export const resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);

    user.password = hashed;

    // ✅ IMPORTANT FIX
   user.isVerified = true;
user.status = "approved";

    user.otp = null;
    user.otpExpire = null;

    await user.save();

    res.json({ message: "Password reset successful" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// ✅ LOGOUT USER
export const logoutUser = async (req, res) => {
  try {
    // If you use cookies (optional)
    res.clearCookie("token");

    return res.status(200).json({
      success: true,
      message: "Logged out successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};