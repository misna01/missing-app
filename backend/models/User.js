import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
{
  name:{
    type:String,
    required:true
  },

  email:{
    type:String,
    required:true,
    unique:true
  },

  password:{
    type:String,
    required:true
  },

  role:{
    type:String,
    enum:["staff","admin"],
    default:"staff"
  },

  photo:{
    type:String
  },

  isVerified:{
    type:Boolean,
    default:false
  },

  status:{
    type:String,
    enum:["pending","approved","suspended"],
    default:"pending"
  },

  otp:String,

  otpExpire:Date

},
{timestamps:true}
);

export default mongoose.model("User",userSchema);