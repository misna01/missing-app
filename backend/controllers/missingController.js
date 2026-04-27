
const MissingPerson = require("../models/MissingPerson");






const createMissingPerson = async (req, res) => {

  try {

    const {

      name,
      age,
      gender,
      height,
      weight,
      hairColor,
      eyeColor,
      lastSeenLocation,
      lastSeenDate,
      clothingDescription,
      distinguishingFeatures,
      additionalInfo,
      phone,
      email

    } = req.body;

    if (!name || !age || !gender || !lastSeenLocation || !lastSeenDate) {

      return res.status(400).json({
        message: "Please fill all required fields"
      });

    }

    const photo = req.file ? req.file.path : "";

    const report = await MissingPerson.create({

      name,
      age,
      gender,
      height,
      weight,
      hairColor,
      eyeColor,
      lastSeenLocation,
      lastSeenDate,
      clothingDescription,
      distinguishingFeatures,
      additionalInfo,
      phone,
      email,
      photo

    });

    res.status(201).json({

      success:true,
      message:"Missing person reported successfully",
      data:report

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message:error.message
    });

  }

};




const getAllMissingPersons = async (req, res) => {

  try {

    const { search, city, page = 1, limit = 3 } = req.query;

    const query = {};

    if (search) {

      query.name = {
        $regex: search,
        $options: "i"
      };

    }

    if (city) {

      query.lastSeenLocation = {
        $regex: city,
        $options: "i"
      };

    }

    const skip = (page - 1) * limit;

    const total = await MissingPerson.countDocuments(query);

    const reports = await MissingPerson.find(query)
      .sort({ createdAt: -1 })
      .skip(Number(skip))
      .limit(Number(limit));

    res.status(200).json({

      success: true,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      data: reports

    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};





const getSingleMissingPerson = async (req, res) => {

  try {

    const report = await MissingPerson.findById(req.params.id);

    if (!report) {

      return res.status(404).json({
        message: "Report not found"
      });

    }

    res.status(200).json({
      success: true,
      data: report
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};





const updateReportStatus = async (req, res) => {

  try {

    const { status } = req.body;

    const report = await MissingPerson.findByIdAndUpdate(

      req.params.id,

      { status },

      { new: true }

    );

    if (!report) {

      return res.status(404).json({
        message: "Report not found"
      });

    }

    res.status(200).json({

      success: true,
      message: "Status updated",
      data: report

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error"
    });

  }

};



module.exports = {

  createMissingPerson,
  getAllMissingPersons,
  getSingleMissingPerson,
  updateReportStatus

};