require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { addUserToSheet, isRegistered } = require('./sheets/users');
const { sendOtpEmail } = require('./utils/mailer');
const jwt = require('jsonwebtoken');
const { getPerfumes } = require('./sheets/perfumes');
const { searchPerfumes } = require('./utils/search');
const cartRoutes = require('./routes/cartRoutes')
const userRoutes = require('./routes/userRoutes') 






const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/cart', cartRoutes)
app.use('/api/user', userRoutes)

app.use('/api/cart', require('./routes/cartRoutes'));



const otpMap = {}; 

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).send('❌ No token provided');

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).send('❌ Invalid token');
    req.user = decoded;
    next();
  });
};



app.get('/', (req, res) => {
  res.send('✅ Backend is running');
});

app.post('/api/register', async (req, res) => {
  console.log("📩 /api/register HIT");
  console.log("📦 Body:", req.body);

  try {
    await addUserToSheet(req.body);
    res.send('✅ User added to Google Sheet');
  } catch (err) {
    console.error("❌ Error:", err.response?.data || err.message);
    res.status(500).send('❌ Failed to add user');
  }
});

app.patch('/api/user/update', async (req, res) => {
  try {
    const updatedUser = req.body;
    const { updateUserInSheet } = require('./sheets/users'); // make sure this import is present
    await updateUserInSheet(updatedUser);
    res.send('✅ User updated successfully');
  } catch (err) {
    console.error('❌ Failed to update user:', err.message);
    res.status(500).send('❌ Failed to update user');
  }
});



app.post('/api/send-otp', async (req, res) => {
  const { email } = req.body;
  const exists = await isRegistered(email);
  if (!exists) return res.status(400).send('❌ Email not registered');

  const otp = Math.floor(100000 + Math.random() * 900000);
  otpMap[email] = otp;

  await sendOtpEmail(email, otp);
  res.send('✅ OTP sent');
});

app.post('/api/verify-otp', (req, res) => {
  const { email, otp } = req.body;

  if (otpMap[email] && otpMap[email].toString() === otp.toString()) {
    delete otpMap[email];

    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: '✅ OTP verified', token });
  } else {
    res.status(400).send('❌ Invalid OTP');
  }
});

app.get('/api/protected', verifyToken, (req, res) => {
  res.send(`✅ Welcome ${req.user.email}, you are authorized!`);
});

app.get('/api/perfumes', async (req, res) => {
  try {
    const perfumes = await getPerfumes();
    res.json(perfumes);
  } catch (err) {
    console.error('❌ Failed to fetch perfumes:', err);
    res.status(500).send('Error fetching perfumes');
  }
});

app.get('/api/perfumes/search', async (req, res) => {
  const { q } = req.query;

  if (!q || q.trim() === '') {
    return res.status(400).send("❌ Query parameter 'q' is required");
  }

  try {
    const perfumes = await getPerfumes();
    const results = searchPerfumes(perfumes, q);
    res.json(results);
  } catch (err) {
    console.error("❌ Error in search:", err);
    res.status(500).send("Internal Server Error");
  }
});


const PORT = process.env.PORT || 5011;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
