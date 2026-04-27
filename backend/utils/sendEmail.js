import nodemailer from "nodemailer";

export const sendOTP = async (email, otp) => {

  console.log("================================");
  console.log("OTP for user:", email);
  console.log("OTP:", otp);
  console.log("================================");

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.EMAIL_PASS
    }
  });

  await transporter.sendMail({
    from: process.env.EMAIL,
    to: email,
    subject: "Email Verification OTP",
    html: `
      <h2>Missing Person System</h2>
      <p>Your verification OTP is:</p>
      <h1>${otp}</h1>
      <p>This OTP expires in 10 minutes.</p>
    `
  });

};