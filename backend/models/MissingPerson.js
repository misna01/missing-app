const mongoose = require("mongoose");

const missingPersonSchema = new mongoose.Schema({

  name:{
    type:String,
    required:true
  },

  age:{
    type:Number,
    required:true
  },

  gender:{
    type:String,
    required:true
  },

  height:{
    type:String
  },

  weight:{
    type:String
  },

  hairColor:{
    type:String
  },

  eyeColor:{
    type:String
  },

  lastSeenLocation:{
    type:String,
    required:true
  },

  lastSeenDate:{
    type:Date,
    required:true
  },

  clothingDescription:{
    type:String
  },

  distinguishingFeatures:{
    type:String
  },

  additionalInfo:{
    type:String
  },

  phone:{
    type:String
  },

  email:{
    type:String
  },

  photo:{
    type:String
  },

  status:{
    type:String,
    enum:["pending","missing","found","rejected"],
    default:"pending"
  }

},{
  timestamps:true
});

module.exports = mongoose.model("MissingPerson", missingPersonSchema);