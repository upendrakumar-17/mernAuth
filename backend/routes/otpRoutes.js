import express from "express";

const otpRouter = express.Router();

// In-memory OTP store
const otpStore = {};

otpRouter.post('/generate-otp', (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  const otp = Math.floor(100000 + Math.random() * 900000); //6 digit OTP
  otpStore[email] = {
    otp,
    expires: Date.now() + 5 * 60 * 1000
  };

  console.log(`OTP for ${email}: ${otp}`);

  res.json({ message: 'OTP generated! Check server console.' });
});

otpRouter.post('/verify-otp', (req, res) => {
  const { email, enteredOTP } = req.body;

  if (!email || !enteredOTP) {
    return res.status(400).json({ error: 'Email and OTP are required' });
  }

  const record = otpStore[email];

  if (!record) {
    return res.status(400).json({ error: 'No OTP found for this user' });
  }

  if (record.expires < Date.now()) {
    delete otpStore[email];
    return res.status(400).json({ error: 'OTP expired' });
  }

  if (record.otp != enteredOTP) {
    return res.status(400).json({ error: 'Incorrect OTP' });
  }

  delete otpStore[email];
  res.json({ message: 'OTP verified successfully!' });
});

export default otpRouter;
