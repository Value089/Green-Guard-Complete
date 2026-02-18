const crypto = require('crypto');

// Generate OTP
const generateOTP = (length = 6) => {
  return crypto.randomInt(10 ** (length - 1), 10 ** length).toString();
};

// Stub email sender – actual email is sent from frontend via EmailJS
const sendEmailOTP = async (email, payload, type = 'verification') => {
  try {
    console.log(`[OTP] sendEmailOTP stub called for ${email} (type=${type}). Email is sent from frontend via EmailJS.`);
    return true;
  } catch (error) {
    console.error('❌ Email sending stub error:', error.message);
    return false;
  }
};

// Send OTP via SMS (placeholder - you'll need to integrate with SMS service)
const sendSMSOTP = async (phone, otp) => {
  try {
    // This is a placeholder - you'll need to integrate with services like:
    // - Twilio
    // - AWS SNS
    // - Vonage
    // - Your preferred SMS provider
    
    console.log(`SMS OTP ${otp} sent to ${phone}`);
    return true;
  } catch (error) {
    console.error('SMS sending error:', error);
    return false;
  }
};

// Verify OTP
const verifyOTP = (storedOTP, storedExpiry, providedOTP) => {
  if (!storedOTP || !storedExpiry || !providedOTP) {
    return false;
  }

  // Check if OTP is expired
  if (new Date() > new Date(storedExpiry)) {
    return false;
  }

  // Check if OTP matches
  return storedOTP === providedOTP;
};

module.exports = {
  generateOTP,
  sendEmailOTP,
  sendSMSOTP,
  verifyOTP
}; 