// utils/mailer.js
const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendOtpEmail = async (to, otp) => {
  const mailOptions = {
    from: `"Tycheon Perfumes" <${process.env.EMAIL_USER}>`,
    to,
    subject: '🔐 Your OTP for Login',
    html: `<h3>Your OTP is: <code>${otp}</code></h3><p>This OTP is valid for 5 minutes.</p>`
  };

  await transporter.sendMail(mailOptions);
  console.log(`📤 OTP sent to ${to}: ${otp}`);
};

module.exports = { sendOtpEmail };
