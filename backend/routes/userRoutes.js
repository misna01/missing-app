const express = require("express");
const router = express.Router();

const {

registerUser,
loginUser,
verifyOTP,
getAllUsers,
approveUser,
rejectUser,
suspendUser,
forgotPassword,
resetPassword,
logoutUser

} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/roleMiddleware");


router.post("/verify-otp",verifyOTP);
router.post("/register",registerUser);
router.post("/login",loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);



router.get("/users",protect,adminOnly,getAllUsers);

router.put("/approve/:id",protect,adminOnly,approveUser);

router.delete("/reject/:id",protect,adminOnly,rejectUser);

router.put("/suspend/:id",protect,adminOnly,suspendUser);

router.post("/logout", logoutUser);



module.exports = router;